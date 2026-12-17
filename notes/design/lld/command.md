# Command

> **Command** turns a request into an **object** containing everything needed to execute it. Commands can be queued, logged, retried, scheduled, and **undone**, and the invoker doesn't need to know what they do.

## Roles
| Role | Example |
|---|---|
| Command | `AddTextCommand` with `execute()` / `undo()` |
| Receiver | `Document` that does the real work |
| Invoker | `Editor` toolbar/keyboard handler, job queue |
| Client | Creates commands and gives them to the invoker |

## Example: editor with undo/redo
```java
interface Command { void execute(); void undo(); }

class InsertText implements Command {
  private final Document doc; private final int pos; private final String text;
  InsertText(Document doc, int pos, String text) { this.doc = doc; this.pos = pos; this.text = text; }
  public void execute() { doc.insert(pos, text); }
  public void undo()    { doc.delete(pos, text.length()); }
}

class Editor {
  private final Deque<Command> undo = new ArrayDeque<>(), redo = new ArrayDeque<>();
  void run(Command c) { c.execute(); undo.push(c); redo.clear(); }
  void undo() { if (!undo.isEmpty()) { Command c = undo.pop(); c.undo(); redo.push(c); } }
  void redo() { if (!redo.isEmpty()) { Command c = redo.pop(); c.execute(); undo.push(c); } }
}
```

## Uses beyond undo
- **Job queues**: `Runnable`/`Callable` submitted to an `ExecutorService` are commands.
- **Message-driven systems**: `PlaceOrderCommand` sent over Kafka/SQS; CQRS command handlers.
- **Audit/replay**: persist commands, replay them to rebuild state.
- **Macros / transactions**: composite command executing several, undoing all on failure.
- GUI buttons and menu items bound to commands.

## Command vs Strategy
Both wrap behaviour in objects. Strategy varies **how** one operation is done; Command packages **a request** (what + parameters) to run later, maybe elsewhere.

## Interview questions
<details><summary>How would you implement undo?</summary>Each command stores what it needs to reverse itself; executed commands go on an undo stack; undo pops and calls undo(), pushing to a redo stack.</details>
<details><summary>How is Runnable an example of Command?</summary>It encapsulates an action as an object that an executor (invoker) can run later on any thread without knowing its contents.</details>

## Quick recap
- Request as an object: execute (and undo).
- Enables queues, logs, retries, macros, undo/redo.
- Invoker is decoupled from receiver.
