# Command

> **Level:** Intermediate · Command turns a request into an object containing everything needed to execute it.

## In one line

Command turns a request into an object containing everything needed to execute it.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Command**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Command turns a request into an object containing everything needed to execute it.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Execute & undo**

1. **User** → **Editor** (`type "Hello"`): The UI creates a command object with all parameters.
2. **Editor** → **InsertText cmd** (`run(cmd)`): The invoker doesn't know what the command does.
3. **InsertText cmd** → **Document** (`doc.insert(0, "Hello")`): Execute() calls the receiver.
4. **Editor** → **Undo stack** (`push cmd`): Executed commands are remembered.
5. **User** → **Editor** (`Ctrl+Z`): Undo requested.
6. **Undo stack** → **InsertText cmd** (`pop → undo()`): The command knows how to reverse itself.
7. **InsertText cmd** → **Document** (`doc.delete(0, 5)`): Text removed.
8. **Editor** → **Redo stack** (`push cmd`): Ctrl+Y would execute it again.

**Queue**

9. **Editor** → **InsertText cmd** (`save as job`): Commands are plain objects, so they can be queued, serialized or scheduled.
10. **InsertText cmd** (`executor.submit(runnable)`): Runnable tasks in a thread pool are the same pattern: requests packaged for later execution.

## Small example

```java
// Minimal example: Command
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
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Command** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Command** locally.
- Copying a snippet from the internet without checking how **Command** behaves under real production load.

## Interview corner

<details><summary>How would you implement undo?</summary>
Each command stores what it needs to reverse itself; executed commands go on an undo stack; undo pops and calls undo(), pushing to a redo stack.
</details>

<details><summary>How is Runnable an example of Command?</summary>
It encapsulates an action as an object that an executor (invoker) can run later on any thread without knowing its contents.
</details>

<details><summary>Explain Command in simple words.</summary>
Command turns a request into an object containing everything needed to execute it. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** Command turns a request into an object containing everything needed to execute it.
- Request as an object: execute (and undo).
- Enables queues, logs, retries, macros, undo/redo.
- Invoker is decoupled from receiver.
- **Job queues**: `Runnable`/`Callable` submitted to an `ExecutorService` are commands.

<details><summary>Quick comparison table (extra reference)</summary>

| Role | Example |
|---|---|
| Command | `AddTextCommand` with `execute()` / `undo()` |
| Receiver | `Document` that does the real work |
| Invoker | `Editor` toolbar/keyboard handler, job queue |
| Client | Creates commands and gives them to the invoker |

</details>
