# Threads & Multithreading

> **Level:** Intermediate · A thread is an independent path of execution inside a process.

## In one line

A thread is an independent path of execution inside a process.

## Real-life analogy

A single thread is one cook making dosa, chutney, and sambar one after another. Multithreading is three cooks working in the same kitchen at the same time.

## Why it exists

- **Without it:** Without **Threads & Multithreading**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A thread is an independent path of execution inside a process.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Life cycle**

1. **NEW** (`Thread t = new Thread(task)`): The Thread object exists but no OS thread has been created yet.
2. **NEW** → **RUNNABLE** (`t.start()`): Start() creates the real thread; it becomes RUNNABLE.
3. **RUNNABLE** → **CPU core** (`scheduled`): The OS scheduler gives it a CPU core.
4. **CPU core** → **TIMED_WAITING** (`Thread.sleep(500)`): Sleep pauses the thread for a time (it keeps any locks it holds).
5. **TIMED_WAITING** → **RUNNABLE** (`time elapsed`): Back to RUNNABLE, waiting for a core again.
6. **RUNNABLE** → **BLOCKED** (`synchronized (lock) busy`): It tries to enter a synchronized block another thread owns → BLOCKED until the lock is free.
7. **BLOCKED** → **RUNNABLE** (`lock acquired`): The other thread exits the block; this one gets the lock.
8. **main thread** → **WAITING** (`main calls t.join()`): Meanwhile the main thread waits for t to finish: main is WAITING.
9. **RUNNABLE** → **TERMINATED** (`run() returns`): The task completes; t is TERMINATED and can't be restarted.
10. **TERMINATED** → **main thread** (`join() returns`): The waiting main thread wakes up and continues.

**Race condition**

11. **RUNNABLE** → **CPU core** (`T1: read count = 5`): Two threads run count++ on a shared field.
12. **BLOCKED** → **CPU core** (`T2: read count = 5`): Before T1 writes, T2 reads the same old value.
13. **CPU core** (`T1 writes 6, T2 writes 6`): Both write 6.

## Small example

```java
t.join();                  // wait for t to finish
Thread.sleep(500);         // pause current thread (keeps locks!)
t.interrupt();             // politely ask t to stop
Thread.currentThread().isInterrupted();
t.setDaemon(true);         // JVM exits without waiting for daemon threads
t.setPriority(Thread.MAX_PRIORITY);   // hint only
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Creating threads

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

### Useful methods

#### Stopping a thread correctly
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

### wait / notify (low level)

```java
synchronized (lock) {
    while (!condition) lock.wait();   // always in a loop (spurious wakeups)
    // … proceed
}
synchronized (lock) { condition = true; lock.notifyAll(); }
```
Must be called while holding the monitor. In modern code prefer `BlockingQueue`, `CountDownLatch`, `CompletableFuture`.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Threads & Multithreading** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Threads & Multithreading** locally.
- Copying a snippet from the internet without checking how **Threads & Multithreading** behaves under real production load.

## Interview corner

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

## Quick revision

- **What it is:** A thread is an independent path of execution inside a process.
- **Concurrency:** dealing with many tasks at once (interleaving, even on one core).
- **Parallelism:** literally executing at the same time on multiple cores.
- **Race conditions:** `count++` is read-modify-write; two threads can both read 5 and both write 6.
- **Visibility:** one thread's write may not be seen by another (CPU caches, reordering).

<details><summary>Quick comparison table (extra reference)</summary>

| State | When |
|---|---|
| `NEW` | Created, `start()` not called yet |
| `RUNNABLE` | Running or ready to run (waiting for CPU) |
| `BLOCKED` | Waiting to enter a `synchronized` block held by another thread |
| `WAITING` | `wait()`, `join()`, `LockSupport.park()` with no timeout |
| `TIMED_WAITING` | `sleep(ms)`, `wait(ms)`, `join(ms)` |
| `TERMINATED` | `run()` finished or threw |

</details>
