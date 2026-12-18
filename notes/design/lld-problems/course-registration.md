# Design a Course Registration System

> **Level:** Advanced · Design university course registration: courses and sections, prerequisites, timetable clashes, credit limits, seat capacity under concurrency, waitlists and drops.

## In one line

Course registration enrols a student in a section only if they meet prerequisites, have no time clash, stay within credit limits and a seat is available, otherwise it waitlists them.

## Real-life analogy

Registration day at college. The office checks your marksheet for the prerequisite, your timetable for clashes, counts your credits, and if the section is full writes your name on the waiting list pinned to the door.

## Why it exists

- **Without it:** students land in two classes at the same time, sections go over capacity when many register at once, and waitlists are handled on paper.
- **With it:** each check is a rule, seat taking is atomic, and drops automatically promote the next eligible waitlisted student.

## How it works

Each numbered step below matches one move in the animation above.

1. **Student** → **RegistrationService** (`register CS301-A`): A student picks a section.
2. **RegistrationService** → **Prerequisites** (`completed CS201?`): Prerequisites must be passed.
3. **RegistrationService** → **Timetable** (`time clash?`): The section's slots must not overlap the student's other sections.
4. **RegistrationService** → **Section A** (`take seat`): Seats are taken atomically. This section is full.
5. **Section A** → **Waitlist** (`add to waitlist #4`): Full sections put the student on a FIFO waitlist.
6. **Waitlist** → **Student** (`seat freed → enrolled`): When someone drops, the first waitlisted student is enrolled automatically (if still eligible).

## Small example

```java
import java.util.*;

record Slot(String day, int start, int end) {
    boolean overlaps(Slot o) { return day.equals(o.day) && start < o.end && o.start < end; }
}

class Section {
    final String id, course; final int capacity, credits; final List<Slot> slots;
    final Set<String> enrolled = new LinkedHashSet<>(); final Deque<String> waitlist = new ArrayDeque<>();
    Section(String id, String course, int capacity, int credits, List<Slot> slots) {
        this.id = id; this.course = course; this.capacity = capacity; this.credits = credits; this.slots = slots;
    }
}

class Registrar {
    final Map<String, Set<String>> passed = new HashMap<>();
    final Map<String, List<String>> prereq = new HashMap<>();
    final Map<String, List<Section>> schedule = new HashMap<>();
    static final int MAX_CREDITS = 8;

    synchronized String register(String student, Section s) {
        for (String p : prereq.getOrDefault(s.course, List.of()))
            if (!passed.getOrDefault(student, Set.of()).contains(p)) return "missing prerequisite " + p;
        List<Section> mine = schedule.computeIfAbsent(student, k -> new ArrayList<>());
        for (Section m : mine) for (Slot a : m.slots) for (Slot b : s.slots) if (a.overlaps(b)) return "clash with " + m.id;
        if (mine.stream().mapToInt(x -> x.credits).sum() + s.credits > MAX_CREDITS) return "credit limit";
        if (s.enrolled.size() >= s.capacity) { s.waitlist.add(student); return "waitlisted #" + s.waitlist.size(); }
        s.enrolled.add(student); mine.add(s);
        return "enrolled in " + s.id;
    }

    synchronized void drop(String student, Section s) {
        if (s.enrolled.remove(student)) {
            schedule.get(student).remove(s);
            String next = s.waitlist.poll();
            if (next != null) System.out.println("promoted " + next + ": " + register(next, s));
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Registrar r = new Registrar();
        r.prereq.put("CS301", List.of("CS201"));
        r.passed.put("asha", Set.of("CS201")); r.passed.put("ravi", Set.of("CS201"));
        Section dbms = new Section("CS301-A", "CS301", 1, 4, List.of(new Slot("MON", 9, 11)));
        Section os = new Section("CS302-A", "CS302", 30, 4, List.of(new Slot("MON", 10, 12)));
        System.out.println(r.register("meena", dbms));
        System.out.println(r.register("asha", dbms));
        System.out.println(r.register("ravi", dbms));
        System.out.println(r.register("asha", os));
        r.drop("asha", dbms);
    }
}
```

**Expected output:**

```text
missing prerequisite CS201
enrolled in CS301-A
waitlisted #1
clash with CS301-A
promoted ravi: enrolled in CS301-A
```

## Hands-on: more code and commands

### 1. Requirements

- Courses with credits and prerequisites; each course has sections with instructor, room, time slots and capacity.
- Registration window per semester (and per year group).
- Checks: prerequisites passed, no timetable clash, min and max credits, not already enrolled in the course.
- Waitlist when full; auto-promote on drop; add/drop deadline.
- Admin overrides (instructor permission) and reports.

### 2. Classes

```text
Course (code, title, credits, prerequisites)     Section (id, course, instructor, room, slots, capacity, enrolled, waitlist)
Student (id, name, year, transcript)             Transcript (completed courses with grades)
Slot (day, start, end)                           Enrollment (student, section, status ENROLLED/WAITLISTED/DROPPED)
RegistrationRule ← PrerequisiteRule, ClashRule, CreditLimitRule, WindowOpenRule (Chain of Responsibility)
RegistrationService (register, drop, swap)       NotificationService
```

### 3. Rules as a chain

```java
interface RegistrationRule { Optional<String> violation(Student s, Section sec); }

List<RegistrationRule> rules = List.of(new WindowOpenRule(), new PrerequisiteRule(), new ClashRule(), new CreditLimitRule());

Optional<String> firstViolation(Student s, Section sec) {
    return rules.stream().map(r -> r.violation(s, sec)).flatMap(Optional::stream).findFirst();
}
```

New rules (e.g. "only final-year students") are new classes added to the list.

### 4. Concurrency at scale

The example locks the whole registrar, which is fine for a demo. In practice lock per section, or use the database:

```sql
UPDATE sections SET enrolled_count = enrolled_count + 1
WHERE id = 'CS301-A' AND enrolled_count < capacity;   -- 0 rows updated → full → waitlist
```

### 5. Patterns used

- **Chain of Responsibility / Specification:** registration rules.
- **Observer:** notify on waitlist promotion.
- **State-like enum:** enrollment status.
- **Strategy:** waitlist priority (FIFO, seniority).

## Real project use

University ERPs (SAP Student Lifecycle, in-house college portals), training-session sign-ups and gym class booking use the same capacity + rules + waitlist design.

## Common mistakes

- Checking capacity and then enrolling in two separate steps without a lock.
- Ignoring time clashes across different days or partial overlaps.
- Promoting a waitlisted student without re-checking their eligibility.
- Rules hard-coded in one long method.

## Interview corner

<details><summary>How do you prevent a section from going over capacity?</summary>
Make the capacity check and enrolment atomic: a lock per section, or a conditional UPDATE that increments only while enrolled &lt; capacity, falling back to the waitlist if no row was updated.
</details>

<details><summary>How do you detect timetable clashes?</summary>
For every slot of the new section and every slot of the student's current sections, check same day and overlapping times (a.start &lt; b.end and b.start &lt; a.end).
</details>

<details><summary>How do you make the checks extensible?</summary>
Model each check as a RegistrationRule and run them as a chain; adding or removing a rule doesn't change the service.
</details>

## Quick revision

- **Entities:** Course, Section, Student, Slot, Enrollment.
- **Checks:** window, prerequisites, clashes, credits (rule chain).
- **Capacity:** atomic check-and-enrol; waitlist when full.
- **Drop:** promote next waitlisted student after re-checking rules.
- **Patterns:** Chain of Responsibility, Observer, Strategy.
