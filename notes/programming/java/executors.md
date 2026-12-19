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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Task flow in a pool**

1. **submit(task)** → **core-1** (`task 1`): Fewer than corePoolSize threads are busy, so the task runs on a core thread.
2. **submit(task)** → **core-2** (`task 2`): Second core thread takes task 2.
3. **submit(task)** → **Queue** (`task 3, task 4`): All core threads busy → new tasks wait in the queue.
4. **submit(task)** → **extra-1** (`task 5`): Queue full → the pool creates an extra thread, up to maximumPoolSize.
5. **submit(task)** → **Rejection policy** (`task 6`): Max threads busy AND queue full → rejection.
6. **Queue** → **core-1** (`next task`): When a worker finishes it pulls the next task from the queue.

**CompletableFuture**

7. **submit(task)** → **userClient.get()**, **orderClient.list()** (`supplyAsync(…, io)`): Two independent remote calls start in parallel on an I/O executor.
8. **userClient.get()** → **thenCombine** (`User (120 ms)`): The user call finishes first.
9. **orderClient.list()** → **thenCombine** (`Orders (180 ms)`): Total time ≈ the slower call (180 ms), not the sum (300 ms).
10. **thenCombine** (`new Dashboard(user, orders)`): ThenCombine runs once both are done.
11. **thenCombine** → **join()** (`Dashboard`): If either call failed or exceeded 2 s, exceptionally would supply a fallback instead.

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

## Hands-on: more code and commands

### ExecutorService basics

```java
ExecutorService pool = Executors.newFixedThreadPool(4);

pool.execute(() -> sendEmail(order));                 // fire-and-forget Runnable
Future<Invoice> f = pool.submit(() -> buildInvoice(order));   // Callable with result
Invoice inv = f.get(2, TimeUnit.SECONDS);             // blocks; throws on timeout/failure

List<Future<Price>> all = pool.invokeAll(List.of(task1, task2, task3));

pool.shutdown();                                      // stop accepting, finish queued work
if (!pool.awaitTermination(30, TimeUnit.SECONDS)) pool.shutdownNow();
```
Or with try-with-resources (Java 19+): `try (var exec = Executors.newFixedThreadPool(4)) { … }` closes and waits.

### Future vs CompletableFuture

`Future.get()` blocks and you can't chain. `CompletableFuture` is a composable promise:
```java
CompletableFuture<User>    user    = CompletableFuture.supplyAsync(() -> userClient.get(id), io);
CompletableFuture<List<Order>> orders = CompletableFuture.supplyAsync(() -> orderClient.forUser(id), io);

CompletableFuture<Dashboard> dash = user
    .thenCombine(orders, Dashboard::new)                 // run both in parallel, combine
    .thenApply(d -> d.withRecommendations(recs.top(d)))  // transform
    .orTimeout(2, TimeUnit.SECONDS)                      // Java 9
    .exceptionally(ex -> Dashboard.fallback(id));        // recover

Dashboard result = dash.join();
```
| Method | Does |
|---|---|
| `supplyAsync` / `runAsync` | Start async work (pass your own executor for I/O!) |
| `thenApply` | Transform the result (like `map`) |
| `thenCompose` | Chain another async call (like `flatMap`) |
| `thenCombine` | Combine two independent futures |
| `allOf` / `anyOf` | Wait for all / first |
| `thenAccept` / `thenRun` | Consume / side effect |
| `exceptionally` / `handle` / `whenComplete` | Error handling |
| `orTimeout` / `completeOnTimeout` | Timeouts |

Without an executor argument, async methods use the **common ForkJoinPool**, which is small (cores − 1) and shared: don't block it with I/O.

### Spring

```java
@EnableAsync
@Configuration class AsyncConfig {
    @Bean Executor taskExecutor() { /* ThreadPoolTaskExecutor with bounded queue */ }
}
@Async public CompletableFuture<Report> build() { … }
@Scheduled(fixedRate = 60_000) void cleanup() { … }
```
Spring Boot 3.2+: `spring.threads.virtual.enabled=true` runs request handling and `@Async` on virtual threads.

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
