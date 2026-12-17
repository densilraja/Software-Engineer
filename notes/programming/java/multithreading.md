# Threads & Multithreading

> A **thread** is an independent path of execution inside a process. Threads of the same process **share the heap** but each has its **own stack**. Multithreading lets a program do several things at once: serve many requests, keep a UI responsive, use all CPU cores.

## Concurrency vs parallelism
- **Concurrency:** dealing with many tasks at once (interleaving, even on one core).
- **Parallelism:** literally executing at the same time on multiple cores.

## Creating threads
```java
// 1. Runnable (preferred: separates the task from the thread)
Runnable task = () -> System.out.println("Running in " + Thread.currentThread().getName());
Thread t1 = new Thread(task, "worker-1");
t1.start();                     // start() creates a new thread; run() would just call the method

// 2. Extending Thread (less flexible: uses up your single inheritance)
class Worker extends Thread { @Override public void run() { … } }

// 3. Callable + ExecutorService (returns a result, can throw) → see Executors page
Future<Integer> f = executor.submit(() -> 42);

// 4. Virtual threads (Java 21)
Thread.ofVirtual().start(task);
Thread.startVirtualThread(task);
```
**`start()` vs `run()`:** `start()` asks the JVM to create a new thread which then calls `run()`. Calling `run()` directly runs it on the *current* thread. Calling `start()` twice throws `IllegalThreadStateException`.

## Thread life cycle
| State | When |
|---|---|
| `NEW` | Created, `start()` not called yet |
| `RUNNABLE` | Running or ready to run (waiting for CPU) |
| `BLOCKED` | Waiting to enter a `synchronized` block held by another thread |
| `WAITING` | `wait()`, `join()`, `LockSupport.park()` with no timeout |
| `TIMED_WAITING` | `sleep(ms)`, `wait(ms)`, `join(ms)` |
| `TERMINATED` | `run()` finished or threw |

## Useful methods
```java
t.join();                  // wait for t to finish
Thread.sleep(500);         // pause current thread (keeps locks!)
t.interrupt();             // politely ask t to stop
Thread.currentThread().isInterrupted();
t.setDaemon(true);         // JVM exits without waiting for daemon threads
t.setPriority(Thread.MAX_PRIORITY);   // hint only
```

### Stopping a thread correctly
`Thread.stop()` is deprecated/removed. Use **interruption** (or a `volatile` flag):
```java
while (!Thread.currentThread().isInterrupted()) {
    try {
        process(queue.take());
    } catch (InterruptedException e) {
        Thread.currentThread().interrupt();   // restore the flag and exit
        break;
    }
}
```

## Shared memory problems
Threads share objects on the heap, which causes:
- **Race conditions:** `count++` is read-modify-write; two threads can both read 5 and both write 6.
- **Visibility:** one thread's write may not be seen by another (CPU caches, reordering).
- **Deadlocks:** threads wait on each other's locks forever.
Fixes are on the Synchronization page: `synchronized`, `volatile`, atomics, locks, immutable objects, thread confinement.

## wait / notify (low level)
```java
synchronized (lock) {
    while (!condition) lock.wait();   // always in a loop (spurious wakeups)
    // … proceed
}
synchronized (lock) { condition = true; lock.notifyAll(); }
```
Must be called while holding the monitor. In modern code prefer `BlockingQueue`, `CountDownLatch`, `CompletableFuture`.

## Platform vs virtual threads
| Platform thread | Virtual thread (Java 21) |
|---|---|
| 1:1 with an OS thread, ~1 MB stack | Managed by the JVM, mounted on a few carrier threads |
| Thousands max | Millions possible |
| Pool them | Don't pool; create one per task |
| Good for CPU-bound work | Great for blocking I/O (HTTP calls, DB queries) |

## Real-world view
Tomcat handles each request on a thread from its pool (200 by default). `@Async`, scheduled jobs, Kafka listeners and parallel calls to other services all run on other threads, so any shared mutable state in a singleton bean must be thread-safe.

## Interview questions
<details><summary>Process vs thread?</summary>
A process has its own memory space; threads within a process share heap memory but have separate stacks and program counters.
</details>
<details><summary>start() vs run()?</summary>
start() creates a new thread that executes run(); calling run() directly executes it synchronously on the current thread.
</details>
<details><summary>sleep() vs wait()?</summary>
sleep is a static Thread method that pauses without releasing locks. wait is an Object method, must hold the monitor, releases it and waits for notify.
</details>
<details><summary>What is a daemon thread?</summary>
A background thread (like GC) that doesn't keep the JVM alive; the JVM exits when only daemon threads remain.
</details>
<details><summary>How do you stop a thread?</summary>
Cooperatively: interrupt() it and have it check isInterrupted()/handle InterruptedException, or use a volatile flag.
</details>

## Quick recap
Runnable/Callable for tasks · `start()` not `run()` · states NEW → RUNNABLE → BLOCKED/WAITING → TERMINATED · join, sleep, interrupt · shared heap → races and visibility issues · virtual threads for I/O-heavy work.
