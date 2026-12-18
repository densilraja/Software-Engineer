# Virtual Threads (Java 21)

> A normal (**platform**) Java thread is a wrapper around an OS thread. Each one reserves about 1 MB of stack and is costly to create, so servers cap them at a few hundred. **Virtual threads** (Project Loom, final in Java 21) are cheap JVM-managed threads. You can run **millions** of them, and they make simple blocking code scale like async code.

## How they work
- Virtual threads run on a small pool of **carrier** platform threads (a ForkJoinPool, about one per CPU core).
- When a virtual thread hits blocking I/O (socket read, JDBC, `sleep`, `BlockingQueue.take`), the JVM **unmounts** it. Its stack is saved on the heap and the carrier picks up another virtual thread.
- When the I/O completes, the virtual thread is **mounted** again on any free carrier and continues.
- The result is thread-per-request code without thread-pool limits.

## Using them
```java
try (ExecutorService exec = Executors.newVirtualThreadPerTaskExecutor()) {
    List<Future<Price>> prices = suppliers.stream()
        .map(s -> exec.submit(() -> s.fetchPrice(sku)))     // 1 virtual thread per call
        .toList();
    for (Future<Price> f : prices) best = min(best, f.get());
}

Thread.ofVirtual().name("worker-", 0).start(() -> handle(request));
```
Spring Boot 3.2+:
```yaml
spring.threads.virtual.enabled: true    # Tomcat, @Async, schedulers use virtual threads
```

## When they help, and when they don't
| ✅ Great for | ❌ Not for |
|---|---|
| I/O-bound work: REST calls, DB queries, messaging | CPU-bound work (still limited by cores) |
| Thread-per-request servers | Replacing a bounded resource (the DB pool is still 10 connections) |
| Simple sequential code instead of reactive chains | Code that relies on pooling threads for caching via ThreadLocal |

## Pitfalls
- **Pinning**: a virtual thread can't unmount while inside a `synchronized` block that performs blocking I/O, or inside native code, so it blocks the carrier. Java 24 (JEP 491) removes most synchronized pinning. On 21, prefer `ReentrantLock` around blocking calls. Detect pinning with `-Djdk.tracePinnedThreads=full` or JFR.
- Don't **pool** virtual threads. Create one per task.
- Limit access to scarce resources with a `Semaphore`, not with a thread-pool size.
- ThreadLocals work but cost memory multiplied by millions of threads. `ScopedValue` is the modern alternative.

## Interview questions
<details><summary>Platform vs virtual thread?</summary>A platform thread maps 1:1 to an OS thread and is expensive. A virtual thread is scheduled by the JVM onto carrier threads, uses a small heap-allocated stack, and unmounts on blocking I/O so carriers are never idle.</details>
<details><summary>Do virtual threads make code faster?</summary>Not per request. They increase throughput for I/O-bound workloads by allowing many more concurrent blocking tasks. CPU-bound work gains nothing.</details>
<details><summary>What is pinning?</summary>When a virtual thread blocks while holding a monitor (synchronized) or in native code, it can't unmount, so the carrier thread is blocked too. That reduces scalability.</details>

## Quick recap
Cheap JVM threads that unmount on blocking I/O. Use one per task for I/O-heavy servers (spring.threads.virtual.enabled). Watch for pinning, and keep using semaphores for scarce resources.
