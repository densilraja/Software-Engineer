# CountDownLatch, CyclicBarrier, Semaphore & ThreadLocal

> **Level:** Advanced · Beyond locks, java.util.concurrent has small tools for coordinating threads.

## In one line

Beyond locks, java.util.concurrent has small tools for coordinating threads.

## Real-life analogy

Think of it like organising a busy Indian kitchen: every jar, label, and tool has one clear job so nobody wastes time or ruins the dish.

## Why it exists

- **Without it:** Without **CountDownLatch, CyclicBarrier, Semaphore & ThreadLocal**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Beyond locks, java.util.concurrent has small tools for coordinating threads.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**CountDownLatch**

1. **main thread** → **CountDownLatch** (`await()`): Main blocks until the count reaches zero.
2. **db warm-up** → **CountDownLatch** (`countDown() → 2`): Each worker counts down when done.
3. **cache warm-up** → **CountDownLatch** (`countDown() → 1`): CountDown() → 1
4. **kafka warm-up** → **CountDownLatch** (`countDown() → 0`): CountDown() → 0
5. **CountDownLatch** → **main thread** (`released → start server`): One-shot: the latch can't be reset.

**Semaphore**

6. **8 request threads** → **Semaphore(5)** (`tryAcquire() × 8`): Eight threads want to call the partner.
7. **Semaphore(5)** → **Partner API** (`5 permits granted`): Only five calls run at once (bulkhead).
8. **Semaphore(5)** (`3 wait (or time out → 429)`): Others wait for a permit or give up after a timeout.
9. **Partner API** → **Semaphore(5)** (`release() in finally`): Each finished call returns its permit, admitting the next waiter.

## Small example

```java
CyclicBarrier barrier = new CyclicBarrier(4, () -> System.out.println("phase done, merge results"));
Runnable worker = () -> {
    for (int phase = 0; phase < 3; phase++) {
        computeChunk(phase);
        barrier.await();          // all 4 must arrive before any continues
    }
};
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### CountDownLatch: wait for N events (one-shot)

```java
CountDownLatch ready = new CountDownLatch(3);
for (String svc : List.of("db", "cache", "kafka")) {
    pool.submit(() -> { warmUp(svc); ready.countDown(); });
}
ready.await(10, TimeUnit.SECONDS);   // main thread continues when count hits 0
startServer();
```
It cannot be reset. Typical uses are startup checks and waiting for parallel tasks in tests.

### Semaphore: limit concurrency

```java
Semaphore permits = new Semaphore(5);      // at most 5 concurrent calls to the partner API
void callPartner() throws InterruptedException {
    if (!permits.tryAcquire(200, TimeUnit.MILLISECONDS)) throw new TooBusyException();
    try { partnerClient.call(); }
    finally { permits.release(); }       // always release
}
```
This is the bulkhead pattern (Resilience4j's `Bulkhead` is a semaphore). It's also how you cap a resource pool.

### ThreadLocal: per-thread state

```java
private static final ThreadLocal<SimpleDateFormat> FMT =
        ThreadLocal.withInitial(() -> new SimpleDateFormat("yyyy-MM-dd"));   // not thread-safe class

// request context
static final ThreadLocal<String> REQUEST_ID = new ThreadLocal<>();
try { REQUEST_ID.set(id); handle(); } finally { REQUEST_ID.remove(); }   // remove! pools reuse threads
```
Spring uses ThreadLocals for `@Transactional`, `SecurityContextHolder` and logging MDC. Forgetting `remove()` in thread pools leaks data to the next request. Java 21+ adds **ScopedValue** as a safer alternative that suits virtual threads.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **CountDownLatch, CyclicBarrier, Semaphore & ThreadLocal** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **CountDownLatch, CyclicBarrier, Semaphore & ThreadLocal** locally.
- Copying a snippet from the internet without checking how **CountDownLatch, CyclicBarrier, Semaphore & ThreadLocal** behaves under real production load.

## Interview corner

<details><summary>CountDownLatch vs CyclicBarrier?</summary>
A latch is one-shot: some threads wait until others count it down to zero. A barrier is reusable: a fixed number of threads wait for each other at the barrier point, then all proceed together.
</details>

<details><summary>How would you limit concurrent calls to a slow service?</summary>
A Semaphore with N permits (tryAcquire with a timeout, release in finally), or Resilience4j Bulkhead.
</details>

<details><summary>Why can ThreadLocal leak memory or data?</summary>
Pool threads live forever, so a value that is never removed stays referenced and visible to the next task on that thread. Always remove() in finally.
</details>

## Quick revision

- **What it is:** Beyond locks, java.util.concurrent has small tools for coordinating threads.
- **Watch out:** Skipping the basics of CountDownLatch, CyclicBarrier, Semaphore & ThreadLocal and jumping straight into advanced…
- **In the animation:** starts with `await()` and finishes at `release() in finally`.
- **Remember the analogy:** Think of it like organising a busy Indian kitchen, every jar, label, and tool has one clear job so nobody wastes…
- Practice **CountDownLatch, CyclicBarrier, Semaphore & ThreadLocal** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Tool | Who waits | Reusable | Example |
|---|---|---|---|
| CountDownLatch | Waiter(s) wait for N countDowns | No | Wait for 3 services to start |
| CyclicBarrier | N parties wait for each other | Yes | Parallel phases |
| Semaphore | Callers wait for a permit | Yes | Max 5 concurrent API calls |
| CompletableFuture.allOf | Composition | n/a | Fan-out/fan-in async calls |

</details>
