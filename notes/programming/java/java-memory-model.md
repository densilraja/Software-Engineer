# Java Memory Model, volatile & happens-before

> **Level:** Advanced · The rules that decide when a write in one thread becomes visible in another.

## In one line

Each thread may work with cached and reordered values; the Java Memory Model (JMM) only guarantees visibility across threads when there is a happens-before edge, created by `volatile`, `synchronized`/locks, `Thread.start/join`, `final` fields and the concurrency utilities.

## Real-life analogy

Two cooks with their own notepads. One writes "Biryani sold out" on his pad; the other never looks at it. Only when the first cook pins the note on the shared board (a happens-before action) is the other cook guaranteed to see it.

## Why it exists

CPUs have caches and store buffers; the JIT and CPU reorder instructions for speed. Without rules, multi-threaded code would behave differently on every machine. The JMM gives a contract: follow it and your code is correct everywhere.

## How it works

Three problems:

- **Visibility:** a write may sit in a core's cache; another thread keeps reading an old value.
- **Reordering:** `a = 1; ready = true;` can be seen by another thread as `ready = true` first.
- **Atomicity:** `count++` is read, add, write; two threads can lose an update.

happens-before (HB) rules, the important ones:

| Rule | Meaning |
|---|---|
| Program order | Inside one thread, earlier actions HB later ones |
| Monitor lock | Unlock of a lock HB every later lock of the same lock |
| volatile | A write to a volatile field HB every later read of that field |
| Thread start | `t.start()` HB everything in t |
| Thread join | Everything in t HB the return of `t.join()` |
| final fields | Values set in the constructor are visible after construction, if `this` didn't escape |
| Transitivity | A HB B and B HB C means A HB C |

`volatile` gives visibility and ordering (no reordering across it) but not atomicity for compound actions. `synchronized` gives all three for the block.

Safe publication: an object is safely shared if its reference is written to a volatile field, a final field, a concurrent collection, or under a lock.

## Small example

```java
public class StopFlag {
    private static volatile boolean running = true;   // remove volatile and the loop may never stop

    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> {
            long orders = 0;
            while (running) orders++;
            System.out.println("worker stopped");
        });
        worker.start();
        Thread.sleep(100);
        running = false;                               // volatile write HB the worker's next read
        worker.join();
        System.out.println("done");
    }
}
```

Expected output:

```text
worker stopped
done
```

## Hands-on: more code and commands

```java
// Piggybacking: data written before a volatile write is visible after a volatile read
class MenuHolder {
    private Menu menu;                  // plain field
    private volatile boolean ready;     // the "publish" flag

    void load() { menu = loadFromDb(); ready = true; }        // writer
    Menu get() { return ready ? menu : null; }                 // reader sees the full menu
}

// Double-checked locking needs volatile, or a half-built object can leak
class Config {
    private static volatile Config instance;
    static Config get() {
        Config c = instance;
        if (c == null) {
            synchronized (Config.class) {
                c = instance;
                if (c == null) instance = c = new Config();
            }
        }
        return c;
    }
}
```

## Real project use

- Shutdown flags for workers and consumers.
- Publishing a reloaded config or price list to request threads.
- Understanding why a "works on my laptop" race fails on a 32-core server.

## Common mistakes

- Using volatile for counters (`count++` is still a race).
- Double-checked locking without volatile.
- Letting `this` escape from a constructor (registering a listener inside it).
- Assuming `Thread.sleep` makes writes visible (it doesn't).

## Interview corner

<details><summary>What does volatile guarantee?</summary>

Visibility (every read sees the latest write) and ordering (no reordering of reads and writes across the volatile access). It does not make compound actions like count++ atomic.
</details>

<details><summary>What is happens-before?</summary>

A rule in the JMM: if action A happens-before B, then A's effects are visible to B and A is ordered before B. Locks, volatile, start and join, final fields and concurrency utilities create these edges.
</details>

## Quick revision

- Visibility, reordering, atomicity.
- HB: program order, unlock to lock, volatile write to read, start, join, final, transitivity.
- volatile = visibility + ordering; synchronized = + atomicity.
- Safe publication; DCL needs volatile.
