# Memento

> **Level:** Intermediate · Memento saves a snapshot of an object's state so it can be restored later, without exposing the object's private fields.

## In one line

Memento is a "save point": the object packs its own state into a sealed snapshot, someone else keeps the snapshots, and the object can roll back to any of them.

## Real-life analogy

Saving a game before a boss fight. The game writes a save file. You don't read or edit the file; you just pick "load" and the game puts everything back the way it was.

## Why it exists

- **Without it:** to support undo, other classes need getters and setters for every private field of the editor, which breaks encapsulation and is easy to get wrong.
- **With it:** only the editor knows how to create and read its snapshots, and a separate history object just stores them.

## How it works

Each numbered step below matches one move in the animation above.

1. **User** → **Editor** (`type "Hello"`): The editor holds the current text and cursor.
2. **Editor** → **Snapshot #1** (`save()`): Before the next change, the editor creates a snapshot of its own state.
3. **Snapshot #1** → **History** (`push`): History stores snapshots but cannot read or change what is inside them.
4. **User** → **Editor** (`type " world"`): Another change, another snapshot.
5. **Editor** → **Snapshot #2** (`save()`): Snapshot #2 is pushed too.
6. **User** → **History** (`undo`): The user presses Ctrl+Z. History pops the latest snapshot.
7. **History** → **Editor** (`restore(#1)`): The editor restores itself from the snapshot. Its private fields were never exposed to History.

## Small example

```java
import java.util.ArrayDeque;
import java.util.Deque;

class Editor {
    private String text = "";
    private int cursor = 0;

    void type(String s) { text += s; cursor = text.length(); }
    String text() { return text; }

    // memento: immutable, only Editor reads it
    record Snapshot(String text, int cursor) {}

    Snapshot save() { return new Snapshot(text, cursor); }
    void restore(Snapshot s) { this.text = s.text(); this.cursor = s.cursor(); }
}

class History {
    private final Deque<Editor.Snapshot> stack = new ArrayDeque<>();
    void push(Editor.Snapshot s) { stack.push(s); }
    Editor.Snapshot pop() { return stack.pop(); }
}

public class Main {
    public static void main(String[] args) {
        Editor ed = new Editor();
        History history = new History();

        history.push(ed.save()); ed.type("Hello");
        history.push(ed.save()); ed.type(" world");
        System.out.println(ed.text());

        ed.restore(history.pop());
        System.out.println(ed.text());
        ed.restore(history.pop());
        System.out.println("[" + ed.text() + "]");
    }
}
```

**Expected output:**

```text
Hello world
Hello
[]
```

## Hands-on: more code and commands

### The three roles

| Role | In the example | Job |
|---|---|---|
| Originator | `Editor` | creates snapshots of itself and restores from them |
| Memento | `Snapshot` | immutable state; contents meant only for the originator |
| Caretaker | `History` | stores snapshots, never looks inside |

### Undo and redo

```java
class UndoManager {
    private final Deque<Editor.Snapshot> undo = new ArrayDeque<>();
    private final Deque<Editor.Snapshot> redo = new ArrayDeque<>();
    private final Editor editor;
    private static final int LIMIT = 100;

    UndoManager(Editor editor) { this.editor = editor; }

    void beforeChange() {
        undo.push(editor.save());
        if (undo.size() > LIMIT) undo.removeLast();   // cap memory
        redo.clear();
    }
    void undo() { if (!undo.isEmpty()) { redo.push(editor.save()); editor.restore(undo.pop()); } }
    void redo() { if (!redo.isEmpty()) { undo.push(editor.save()); editor.restore(redo.pop()); } }
}
```

### Memento vs Command for undo

- **Memento** stores the whole state before a change. Simple and reliable, but can use a lot of memory for big objects.
- **Command** stores the action and how to reverse it (`apply()` / `undo()`). Small, but each command must know how to undo itself.
- Editors often combine both: commands for small edits, snapshots at checkpoints.

### Real-world snapshot ideas

- Database **savepoints** (`SAVEPOINT sp1; ROLLBACK TO sp1;`) restore partial transaction state.
- Kafka Streams and Flink **checkpoints** snapshot operator state for recovery.
- Event sourcing systems take **snapshots** so they don't replay every event from the start.

## Real project use

Undo in editors and form builders, "discard changes" in admin screens, draft versions of documents, game save points, and checkpointing long-running jobs so they can resume after a crash.

## Common mistakes

- Making the snapshot mutable, so a stored state changes after it was saved.
- Storing full snapshots of huge objects on every keystroke without a limit.
- Letting the caretaker read or change snapshot contents, which breaks the encapsulation the pattern is for.
- Forgetting to clear the redo stack when a new change is made.

## Interview corner

<details><summary>What are the roles in Memento?</summary>
The Originator creates and restores from snapshots of its own state, the Memento is the immutable snapshot, and the Caretaker stores mementos without inspecting them.
</details>

<details><summary>How would you implement undo/redo?</summary>
Two stacks. Before each change, push a snapshot onto undo and clear redo. Undo pushes the current state onto redo and restores from undo; redo does the reverse. Cap the stack size to limit memory.
</details>

<details><summary>Memento or Command for undo?</summary>
Memento when capturing the full state is cheap and easy; Command when state is large but each action knows how to reverse itself. Many apps mix them.
</details>

## Quick revision

- **Purpose:** save and restore state without exposing internals.
- **Roles:** Originator, Memento (immutable snapshot), Caretaker (stores).
- **Undo/redo:** two stacks, clear redo on new change, cap the size.
- **vs Command:** store state vs store reversible actions.
- **Related:** DB savepoints, stream checkpoints, event-sourcing snapshots.
