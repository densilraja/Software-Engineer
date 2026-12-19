# Synchronization, volatile & Locks

> **Level:** Intermediate · When threads share mutable data you need two guarantees: atomicity (a compound action happens as one step) and visibility (other threads see the latest value).

## In one line

When threads share mutable data you need two guarantees: atomicity (a compound action happens as one step) and visibility (other threads see the latest value).

## Real-life analogy

Synchronization is the latch on a train washroom door. Only one person goes inside at a time. Everyone else waits until the latch opens.

## Why it exists

- **Without it:** Without **Synchronization, volatile & Locks**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** When threads share mutable data you need two guarantees: atomicity (a compound action happens as one step) and visibility (other threads see the latest value).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Mutual exclusion**

1. **Thread 1** → **Monitor lock** (`acquire`): Thread 1 enters the synchronized block and owns the monitor.
2. **Thread 2** → **Monitor lock** (`acquire`): Thread 2 arrives at the same block…
3. **Thread 2** (`BLOCKED`): …and must wait: only one thread may hold a monitor.
4. **Monitor lock** → **stock["pen"]** (`T1: 4 - 2 = 2`): Thread 1 checks and updates as one atomic unit.
5. **Monitor lock** → **Thread 1** (`release`): Leaving the block releases the lock and publishes the write (visibility guarantee).
6. **Thread 2** → **Monitor lock** (`acquire`): Thread 2 now gets the lock…
7. **Monitor lock** → **stock["pen"]** (`T2: 2 < 3 → reject`): …and sees the UPDATED value 2, so it correctly refuses.

**Deadlock**

8. **Thread 1** → **Lock A** (`lock(A)`): Thread 1 transfers #1 → #2: it locks A first…
9. **Thread 2** → **Lock B** (`lock(B)`): Thread 2 transfers #2 → #1: it locks B first.
10. **Thread 1** → **Lock B** (`wait for B`): Thread 1 now needs B, which Thread 2 holds…
11. **Thread 2** → **Lock A** (`wait for A`): …and Thread 2 needs A, which Thread 1 holds.
12. **jstack** → **Lock A** (`Found one Java-level deadlock`): A thread dump shows the cycle.
13. **Lock A** (`fix: always lock lower id first`): If every thread locks accounts in the same order (by id), the cycle can't form.

## Small example

```java
private final ReentrantLock lock = new ReentrantLock();
void transfer(Account a, Account b, double amt) throws InterruptedException {
    if (lock.tryLock(1, TimeUnit.SECONDS)) {        // timeout instead of blocking forever
        try { a.debit(amt); b.credit(amt); }
        finally { lock.unlock(); }                  // ALWAYS in finally
    } else throw new IllegalStateException("could not get the lock in 1 s");
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### The problem

```java
class Counter {
    private int count = 0;
    void increment() { count++; }   // read → add → write: three steps, not atomic
}
// 2 threads × 10,000 increments → result often < 20,000
```

### synchronized (intrinsic lock / monitor)

```java
class Counter {
    private int count = 0;
    public synchronized void increment() { count++; }        // locks 'this'
    public synchronized int get() { return count; }
}

class Inventory {
    private final Object lock = new Object();                // private lock object
    private final Map<String, Integer> stock = new HashMap<>();
    void reserve(String sku, int qty) {
        synchronized (lock) {                                 // block: smallest critical section
            int left = stock.getOrDefault(sku, 0);
            if (left < qty) throw new IllegalStateException("out of stock");
            stock.put(sku, left - qty);
        }
    }
}
```
- Only one thread at a time can hold a given monitor; others become **BLOCKED**.
- Gives **mutual exclusion and visibility** (changes made before unlock are visible to the next thread that locks).
- **Reentrant:** a thread can re-enter a lock it already holds.
- `static synchronized` locks the `Class` object.
- Keep critical sections small; never call slow I/O while holding a lock.

### volatile

```java
private volatile boolean running = true;
void stop() { running = false; }                 // seen immediately by the worker
void work() { while (running) { … } }
```
- Guarantees **visibility and ordering** (no caching in registers, no reordering across it).
- Does **not** make compound actions atomic: `volatile int count; count++` is still a race.
- Use for flags and for safe publication (e.g. double-checked locking needs `volatile`).

### Atomic classes (lock-free, CAS)

```java
AtomicInteger hits = new AtomicInteger();
hits.incrementAndGet();
hits.updateAndGet(x -> Math.min(x + 1, 100));

LongAdder requests = new LongAdder();   // better under heavy contention (striped counters)
requests.increment();
```
Compare-And-Swap: "set to new value only if it's still the expected value", retried in a loop by hardware instructions.

### Deadlock

```java
// Thread 1: lock(A) then lock(B)      Thread 2: lock(B) then lock(A)  → both wait forever
```
Conditions: mutual exclusion, hold-and-wait, no preemption, circular wait. **Prevent:** always acquire locks in the **same global order** (e.g. by account id), use `tryLock` with timeouts, keep lock scope small. Detect with `jstack` (it reports "Found one Java-level deadlock").

Other liveness issues: **livelock** (threads keep reacting to each other, no progress), **starvation** (a thread never gets the lock; fair locks help).

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Keep critical sections small; never call slow I/O while holding a lock.
- Across multiple app instances, JVM locks don't help: use DB row locks, optimistic locking (`@Version`) or a distributed lock (Redis).
- Skipping the basics of **Synchronization, volatile & Locks** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>synchronized vs volatile?</summary>
synchronized gives mutual exclusion plus visibility for a block. volatile gives visibility and ordering for a single variable but no atomicity for compound operations.
</details>

<details><summary>How does AtomicInteger work without locks?</summary>
With CPU compare-and-swap instructions in a retry loop: update only if the current value equals the expected one.
</details>

<details><summary>How do you prevent deadlock?</summary>
Consistent lock ordering, tryLock with timeouts, minimal lock scope, avoiding nested locks and calling unknown code while holding a lock.
</details>

<details><summary>What does reentrant mean?</summary>
The thread holding a lock can acquire it again (e.g. a synchronized method calling another synchronized method on the same object) without deadlocking itself.
</details>

<details><summary>Why use a private lock object instead of synchronized(this)?</summary>
Outside code can also lock on your object and interfere; a private final lock object can't be reached.
</details>

## Quick revision

- **What it is:** When threads share mutable data you need two guarantees: atomicity (a compound action happens as one step) and visibility (other threads see the latest value).
- Only one thread at a time can hold a given monitor; others become **BLOCKED**.
- Gives **mutual exclusion and visibility** (changes made before unlock are visible to the next thread that locks).
- **Reentrant:** a thread can re-enter a lock it already holds.
- `static synchronized` locks the `Class` object.

<details><summary>Quick comparison table (extra reference)</summary>

| | synchronized | ReentrantLock |
|---|---|---|
| Syntax | Block/method, auto release | Manual `lock()`/`unlock()` |
| tryLock / timeout | ✗ | ✓ |
| Interruptible wait | ✗ | `lockInterruptibly()` |
| Fairness option | ✗ | ✓ |
| Multiple conditions | One (wait/notify) | Many `Condition`s |

</details>
