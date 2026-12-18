# Executors & CompletableFuture

> **Level:** Intermediate · Creating a thread per task is expensive and unbounded.

## In one line

Creating a thread per task is expensive and unbounded.

## Real-life analogy

A thread pool is like a prepaid auto stand at a railway station. Instead of building a brand-new auto for every passenger, five autos take turns serving riders.

## Why it exists

- **Without it:** Without **Executors & CompletableFuture**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Creating a thread per task is expensive and unbounded.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **submit(task)** → **core-1** (`task 1`): Fewer than corePoolSize threads are busy, so the task runs on a core thread.
2. **submit(task)** → **core-2** (`task 2`): Second core thread takes task 2.
3. **submit(task)** → **Queue** (`task 3, task 4`): All core threads busy → new tasks wait in the queue.
4. **submit(task)** → **extra-1** (`task 5`): Queue full → the pool creates an extra thread, up to maximumPoolSize.
5. **submit(task)** → **Rejection policy** (`task 6`): Max threads busy AND queue full → rejection.
6. **Queue** → **core-1** (`next task`): When a worker finishes it pulls the next task from the queue.

## Small example

```java
ThreadPoolExecutor exec = new ThreadPoolExecutor(
    8,                                   // corePoolSize
    16,                                  // maximumPoolSize
    60, TimeUnit.SECONDS,                // keep-alive for extra threads
    new ArrayBlockingQueue<>(500),       // BOUNDED queue
    new ThreadFactoryBuilder().setNameFormat("invoice-%d").build(),   // (Guava) named threads
    new ThreadPoolExecutor.CallerRunsPolicy());                        // back-pressure when full
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Executors & CompletableFuture** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Executors & CompletableFuture** locally.
- Copying a snippet from the internet without checking how **Executors & CompletableFuture** behaves under real production load.

## Interview corner

<details><summary>Why use a thread pool instead of new Thread()?</summary>
Reusing threads avoids creation cost, bounds concurrency so the system isn't overwhelmed, and provides queuing, scheduling and lifecycle management.
</details>

<details><summary>What happens when a ThreadPoolExecutor's queue is full?</summary>
It grows to maximumPoolSize; if that's reached too, the RejectedExecutionHandler runs (default AbortPolicy throws RejectedExecutionException).
</details>

<details><summary>Future vs CompletableFuture?</summary>
Future only lets you block for the result. CompletableFuture supports non-blocking callbacks, chaining, combining, timeouts and error recovery.
</details>

<details><summary>thenApply vs thenCompose?</summary>
thenApply maps the value synchronously (T → U); thenCompose chains a function that returns another CompletableFuture and flattens it.
</details>

<details><summary>shutdown vs shutdownNow?</summary>
shutdown stops accepting tasks and lets queued ones finish; shutdownNow interrupts running tasks and returns the queued ones.
</details>

## Quick revision

- **What it is:** Creating a thread per task is expensive and unbounded.
- **Watch out:** Skipping the basics of Executors & CompletableFuture and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `task 1` and finishes at `Dashboard`.
- **Remember the analogy:** A thread pool is like a prepaid auto stand at a railway station.
- Practice **Executors & CompletableFuture** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Factory | Behaviour | Watch out |
|---|---|---|
| `newFixedThreadPool(n)` | n threads, **unbounded** queue | Queue can grow until OOM |
| `newCachedThreadPool()` | Creates threads as needed, reuses idle ones | Unbounded threads under load |
| `newSingleThreadExecutor()` | One thread, tasks run in order | |
| `newScheduledThreadPool(n)` | Delayed/periodic tasks | |
| `newWorkStealingPool()` / `ForkJoinPool` | Work-stealing for divide-and-conquer | Default for parallel streams & CompletableFuture |
| `newVirtualThreadPerTaskExecutor()` | A new virtual thread per task (Java 21) | Best for blocking I/O |

</details>
