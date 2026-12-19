# Virtual Threads (Java 21)

> **Level:** Advanced · A normal (platform) Java thread is a wrapper around an OS thread.

## In one line

A normal (platform) Java thread is a wrapper around an OS thread.

## Real-life analogy

Platform threads are like reserving one full waiter per table, even while the family reads the menu. Virtual threads are like a smart waiter who walks away while you read and comes back the second you raise your hand.

## Why it exists

- **Without it:** Without **Virtual Threads (Java 21)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A normal (platform) Java thread is a wrapper around an OS thread.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Mount / unmount**

1. **VT #1** → **carrier-1** (`mount`): A virtual thread runs on a carrier platform thread.
2. **carrier-1** → **DB / HTTP** (`JDBC query (blocking)`): Code looks blocking and sequential…
3. **carrier-1** → **Heap** (`unmount VT #1, save stack`): …but the JVM parks the virtual thread on the heap and frees the carrier.
4. **VT #3…#10000** → **carrier-1** (`mount VT #3`): The carrier immediately runs another virtual thread.
5. **DB / HTTP** → **Heap** (`result ready`): When I/O completes, VT #1 becomes runnable.
6. **Heap** → **carrier-2** (`resume VT #1 on any carrier`): It continues where it left off, possibly on a different carrier.

**Pinning**

7. **VT #2** → **carrier-2** (`enters synchronized block`): On Java 21, holding a monitor prevents unmounting.
8. **carrier-2** → **synchronized + I/O** (`blocking I/O while pinned`): The carrier is stuck for the whole I/O.
9. **synchronized + I/O** (`use ReentrantLock (or Java 24+)`): ReentrantLock lets the VT unmount.

## Small example

```java
try (ExecutorService exec = Executors.newVirtualThreadPerTaskExecutor()) {
    List<Future<Price>> prices = suppliers.stream()
        .map(s -> exec.submit(() -> s.fetchPrice(sku)))     // 1 virtual thread per call
        .toList();
    for (Future<Price> f : prices) best = min(best, f.get());
}

Thread.ofVirtual().name("worker-", 0).start(() -> handle(request));
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Using them

Spring Boot 3.2+:
```yaml
spring.threads.virtual.enabled: true    # Tomcat, @Async, schedulers use virtual threads
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- The result is thread-per-request code without thread-pool limits.
- Don't **pool** virtual threads. Create one per task.
- Skipping the basics of **Virtual Threads (Java 21)** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Platform vs virtual thread?</summary>
A platform thread maps 1:1 to an OS thread and is expensive. A virtual thread is scheduled by the JVM onto carrier threads, uses a small heap-allocated stack, and unmounts on blocking I/O so carriers are never idle.
</details>

<details><summary>Do virtual threads make code faster?</summary>
Not per request. They increase throughput for I/O-bound workloads by allowing many more concurrent blocking tasks. CPU-bound work gains nothing.
</details>

<details><summary>What is pinning?</summary>
When a virtual thread blocks while holding a monitor (synchronized) or in native code, it can't unmount, so the carrier thread is blocked too. That reduces scalability.
</details>

## Quick revision

- **What it is:** A normal (platform) Java thread is a wrapper around an OS thread.
- Virtual threads run on a small pool of **carrier** platform threads (a ForkJoinPool, about one per CPU core).
- When a virtual thread hits blocking I/O (socket read, JDBC, `sleep`, `BlockingQueue.take`), the JVM **unmounts** it. Its stack is saved on the heap and the carrier picks up another virtual thread.
- When the I/O completes, the virtual thread is **mounted** again on any free carrier and continues.
- The result is thread-per-request code without thread-pool limits.

<details><summary>Quick comparison table (extra reference)</summary>

| ✅ Great for | ❌ Not for |
|---|---|
| I/O-bound work: REST calls, DB queries, messaging | CPU-bound work (still limited by cores) |
| Thread-per-request servers | Replacing a bounded resource (the DB pool is still 10 connections) |
| Simple sequential code instead of reactive chains | Code that relies on pooling threads for caching via ThreadLocal |

</details>
