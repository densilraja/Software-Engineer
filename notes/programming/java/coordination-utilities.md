# CountDownLatch, CyclicBarrier, Semaphore & ThreadLocal

> Beyond locks, `java.util.concurrent` has small tools for **coordinating** threads. Use a **CountDownLatch** to wait for N things to finish, a **CyclicBarrier** to let N threads meet before continuing, and a **Semaphore** to cap how many run at once. **ThreadLocal** gives each thread its own copy of a value.

## CountDownLatch: wait for N events (one-shot)
```java
CountDownLatch ready = new CountDownLatch(3);
for (String svc : List.of("db", "cache", "kafka")) {
    pool.submit(() -> { warmUp(svc); ready.countDown(); });
}
ready.await(10, TimeUnit.SECONDS);   // main thread continues when count hits 0
startServer();
```
It cannot be reset. Typical uses are startup checks and waiting for parallel tasks in tests.

## CyclicBarrier: N threads wait for each other (reusable)
```java
CyclicBarrier barrier = new CyclicBarrier(4, () -> System.out.println("phase done, merge results"));
Runnable worker = () -> {
    for (int phase = 0; phase < 3; phase++) {
        computeChunk(phase);
        barrier.await();          // all 4 must arrive before any continues
    }
};
```
Use it for parallel algorithms that work in phases. `Phaser` is a more flexible version.

## Semaphore: limit concurrency
```java
Semaphore permits = new Semaphore(5);      // at most 5 concurrent calls to the partner API
void callPartner() throws InterruptedException {
    if (!permits.tryAcquire(200, TimeUnit.MILLISECONDS)) throw new TooBusyException();
    try { partnerClient.call(); }
    finally { permits.release(); }       // always release
}
```
This is the bulkhead pattern (Resilience4j's `Bulkhead` is a semaphore). It's also how you cap a resource pool.

## ThreadLocal: per-thread state
```java
private static final ThreadLocal<SimpleDateFormat> FMT =
        ThreadLocal.withInitial(() -> new SimpleDateFormat("yyyy-MM-dd"));   // not thread-safe class

// request context
static final ThreadLocal<String> REQUEST_ID = new ThreadLocal<>();
try { REQUEST_ID.set(id); handle(); } finally { REQUEST_ID.remove(); }   // remove! pools reuse threads
```
Spring uses ThreadLocals for `@Transactional`, `SecurityContextHolder` and logging MDC. Forgetting `remove()` in thread pools leaks data to the next request. Java 21+ adds **ScopedValue** as a safer alternative that suits virtual threads.

## Comparison
| Tool | Who waits | Reusable | Example |
|---|---|---|---|
| CountDownLatch | Waiter(s) wait for N countDowns | No | Wait for 3 services to start |
| CyclicBarrier | N parties wait for each other | Yes | Parallel phases |
| Semaphore | Callers wait for a permit | Yes | Max 5 concurrent API calls |
| CompletableFuture.allOf | Composition | n/a | Fan-out/fan-in async calls |

## Interview questions
<details><summary>CountDownLatch vs CyclicBarrier?</summary>A latch is one-shot: some threads wait until others count it down to zero. A barrier is reusable: a fixed number of threads wait for each other at the barrier point, then all proceed together.</details>
<details><summary>How would you limit concurrent calls to a slow service?</summary>A Semaphore with N permits (tryAcquire with a timeout, release in finally), or Resilience4j Bulkhead.</details>
<details><summary>Why can ThreadLocal leak memory or data?</summary>Pool threads live forever, so a value that is never removed stays referenced and visible to the next task on that thread. Always remove() in finally.</details>

## Quick recap
A latch waits for N events. A barrier lets N threads meet. A semaphore caps concurrency. ThreadLocal gives per-thread values, and you must always remove them.
