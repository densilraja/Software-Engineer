# Executors & CompletableFuture

> Creating a thread per task is expensive and unbounded. An **ExecutorService** runs tasks on a managed **thread pool** with a queue. **CompletableFuture** composes asynchronous results without blocking.

## ExecutorService basics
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

## Types of pools
| Factory | Behaviour | Watch out |
|---|---|---|
| `newFixedThreadPool(n)` | n threads, **unbounded** queue | Queue can grow until OOM |
| `newCachedThreadPool()` | Creates threads as needed, reuses idle ones | Unbounded threads under load |
| `newSingleThreadExecutor()` | One thread, tasks run in order | |
| `newScheduledThreadPool(n)` | Delayed/periodic tasks | |
| `newWorkStealingPool()` / `ForkJoinPool` | Work-stealing for divide-and-conquer | Default for parallel streams & CompletableFuture |
| `newVirtualThreadPerTaskExecutor()` | A new virtual thread per task (Java 21) | Best for blocking I/O |

### Production: configure ThreadPoolExecutor explicitly
```java
ThreadPoolExecutor exec = new ThreadPoolExecutor(
    8,                                   // corePoolSize
    16,                                  // maximumPoolSize
    60, TimeUnit.SECONDS,                // keep-alive for extra threads
    new ArrayBlockingQueue<>(500),       // BOUNDED queue
    new ThreadFactoryBuilder().setNameFormat("invoice-%d").build(),   // (Guava) named threads
    new ThreadPoolExecutor.CallerRunsPolicy());                        // back-pressure when full
```
How tasks flow: **core threads** busy → task goes to the **queue** → queue full → create extra threads up to **max** → still full → **rejection policy** (`AbortPolicy` throws, `CallerRunsPolicy` runs in the caller, `DiscardPolicy`, `DiscardOldestPolicy`).

**Sizing:** CPU-bound ≈ number of cores; I/O-bound ≈ cores × (1 + wait time / compute time), or use virtual threads.

## Future vs CompletableFuture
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

## Spring
```java
@EnableAsync
@Configuration class AsyncConfig {
    @Bean Executor taskExecutor() { /* ThreadPoolTaskExecutor with bounded queue */ }
}
@Async public CompletableFuture<Report> build() { … }
@Scheduled(fixedRate = 60_000) void cleanup() { … }
```
Spring Boot 3.2+: `spring.threads.virtual.enabled=true` runs request handling and `@Async` on virtual threads.

## Interview questions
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

## Quick recap
Pools reuse threads and bound concurrency · core → queue → max → reject · bounded queues in production · `submit` returns a Future · CompletableFuture chains async work · give I/O its own executor or use virtual threads · always shut pools down.
