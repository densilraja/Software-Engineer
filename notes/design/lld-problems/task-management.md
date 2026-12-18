# Design a Task Management System

> **Level:** Beginner · Design a Jira or Trello-like task manager: tasks, users, priorities, statuses, assignment, comments, reminders, search and history.

## In one line

A task manager stores tasks with an owner, priority, status and due date, enforces allowed status changes, and notifies people when something changes.

## Real-life analogy

A whiteboard with sticky notes in columns: To Do, Doing, Done. Each note has a name on it and a due date. When someone moves your note or writes on it, a colleague taps you on the shoulder.

## Why it exists

- **Without it:** status is a free text field, tasks jump from To Do to Done without review, and nobody knows who changed what.
- **With it:** statuses are an enum with allowed transitions, every change is recorded, and assignees are notified automatically.

## How it works

Each numbered step below matches one move in the animation above.

1. **Team lead** → **TaskService** (`create(title, HIGH, due)`): A task is created with priority and due date.
2. **TaskService** → **Task #57** (`status TODO`): It starts in TODO.
3. **TaskService** → **Notifier** (`assigned to dev`): Assigning notifies the assignee.
4. **Notifier** → **Developer** (`🔔 you have a task`): Email, push or in-app, chosen by the user's preferences.
5. **Developer** → **TaskService** (`move to IN_PROGRESS → DONE`): Only allowed transitions are accepted.
6. **TaskService** → **Activity log** (`record change`): Every change is logged for history and audits.

## Small example

```java
import java.util.*;
import java.util.stream.*;

enum Priority { LOW, MEDIUM, HIGH }
enum Status {
    TODO, IN_PROGRESS, DONE;
    boolean canMoveTo(Status next) {
        return (this == TODO && next == IN_PROGRESS) || (this == IN_PROGRESS && (next == DONE || next == TODO));
    }
}

class Task {
    final int id; final String title; final Priority priority; Status status = Status.TODO; String assignee;
    Task(int id, String title, Priority p) { this.id = id; this.title = title; this.priority = p; }
}

class TaskService {
    private final Map<Integer, Task> tasks = new LinkedHashMap<>();
    private final List<String> history = new ArrayList<>();
    private int seq = 0;

    Task create(String title, Priority p) { Task t = new Task(++seq, title, p); tasks.put(t.id, t); return t; }

    void assign(int id, String user) {
        tasks.get(id).assignee = user;
        System.out.println("notify " + user + ": task #" + id + " assigned");
    }

    void move(int id, Status next) {
        Task t = tasks.get(id);
        if (!t.status.canMoveTo(next)) throw new IllegalStateException(t.status + " -> " + next + " not allowed");
        history.add("#" + id + " " + t.status + " -> " + next);
        t.status = next;
    }

    List<String> openByPriority() {
        return tasks.values().stream().filter(t -> t.status != Status.DONE)
            .sorted(Comparator.comparing((Task t) -> t.priority).reversed())
            .map(t -> t.title).collect(Collectors.toList());
    }
    List<String> history() { return history; }
}

public class Main {
    public static void main(String[] args) {
        TaskService svc = new TaskService();
        Task a = svc.create("Fix login bug", Priority.HIGH);
        svc.create("Update README", Priority.LOW);
        svc.assign(a.id, "ravi");
        try { svc.move(a.id, Status.DONE); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }
        svc.move(a.id, Status.IN_PROGRESS);
        System.out.println(svc.openByPriority());
        svc.move(a.id, Status.DONE);
        System.out.println(svc.openByPriority() + " " + svc.history());
    }
}
```

**Expected output:**

```text
notify ravi: task #1 assigned
TODO -> DONE not allowed
[Fix login bug, Update README]
[Update README] [#1 TODO -> IN_PROGRESS, #1 IN_PROGRESS -> DONE]
```

## Hands-on: more code and commands

### 1. Requirements

- Create, update and delete tasks with title, description, priority, due date and labels.
- Assign to users; tasks can have sub-tasks and comments.
- Status workflow with allowed transitions.
- Search and filter by assignee, status, priority, label and due date.
- Reminders before due date; full change history.

### 2. Classes

```text
User (id, name, email)
Task (id, title, description, priority, status, dueDate, assignee, labels, subTasks, comments)
Comment (author, text, time)        Activity (taskId, user, field, old, new, time)
TaskRepository (in-memory maps + indexes by assignee and status)
TaskService (create, assign, move, search)
NotificationService ← observers: EmailNotifier, PushNotifier
ReminderScheduler (scheduled executor)
```

### 3. Search with composable filters

```java
record TaskFilter(String assignee, Status status, Priority minPriority) {
    Predicate<Task> toPredicate() {
        Predicate<Task> p = t -> true;
        if (assignee != null) p = p.and(t -> assignee.equals(t.assignee));
        if (status != null) p = p.and(t -> t.status == status);
        if (minPriority != null) p = p.and(t -> t.priority.compareTo(minPriority) >= 0);
        return p;
    }
}
List<Task> result = tasks.values().stream().filter(filter.toPredicate()).toList();
```

### 4. Reminders

```java
ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(1);
void scheduleReminder(Task t) {
    long delay = Duration.between(Instant.now(), t.dueAt().minus(Duration.ofHours(24))).toMillis();
    if (delay > 0) scheduler.schedule(() -> notifier.remind(t), delay, TimeUnit.MILLISECONDS);
}
```

### 5. Patterns used

- **Observer:** notifications on assign, comment, status change.
- **State-like enum:** allowed transitions in `Status.canMoveTo`.
- **Specification / filter objects:** composable search.
- **Composite:** tasks with sub-tasks.

## Real project use

Jira, Trello, Asana and ClickUp follow this model. Inside companies, the same design appears in ticketing, approval workflows and support case management.

## Common mistakes

- Status as a free string with no transition rules.
- Notification code inside the service method instead of observers.
- No history, so there's no way to know who closed a task.
- Search that loops over everything with many if conditions instead of composable filters.

## Interview corner

<details><summary>How do you enforce a workflow?</summary>
Model statuses as an enum (or State classes) with a canMoveTo rule, and reject any transition that isn't allowed. Make workflows configurable per project if needed.
</details>

<details><summary>How would you notify users without coupling?</summary>
Publish events like TaskAssigned and StatusChanged; email, push and Slack notifiers subscribe and decide what to send based on user preferences.
</details>

<details><summary>How do you keep an audit trail?</summary>
Record an Activity entry for each change with user, field, old value, new value and time, written in the same transaction as the change.
</details>

## Quick revision

- **Entities:** User, Task, Comment, Activity.
- **Workflow:** enum with allowed transitions.
- **Search:** composable predicates.
- **Notify:** Observer on task events; reminders via scheduler.
- **History:** activity log for every change.
