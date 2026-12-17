# Synchronization, volatile & Locks

> When threads share **mutable** data you need two guarantees: **atomicity** (a compound action happens as one step) and **visibility** (other threads see the latest value). Java provides `synchronized`, `volatile`, atomic classes and explicit locks.

## The problem
```java
class Counter {
    private int count = 0;
    void increment() { count++; }   // read → add → write: three steps, not atomic
}
// 2 threads × 10,000 increments → result often < 20,000
```

## synchronized (intrinsic lock / monitor)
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

## volatile
```java
private volatile boolean running = true;
void stop() { running = false; }                 // seen immediately by the worker
void work() { while (running) { … } }
```
- Guarantees **visibility and ordering** (no caching in registers, no reordering across it).
- Does **not** make compound actions atomic: `volatile int count; count++` is still a race.
- Use for flags and for safe publication (e.g. double-checked locking needs `volatile`).

## Atomic classes (lock-free, CAS)
```java
AtomicInteger hits = new AtomicInteger();
hits.incrementAndGet();
hits.updateAndGet(x -> Math.min(x + 1, 100));

LongAdder requests = new LongAdder();   // better under heavy contention (striped counters)
requests.increment();
```
Compare-And-Swap: "set to new value only if it's still the expected value", retried in a loop by hardware instructions.

## Explicit locks (java.util.concurrent.locks)
```java
private final ReentrantLock lock = new ReentrantLock();
void transfer(Account a, Account b, double amt) throws InterruptedException {
    if (lock.tryLock(1, TimeUnit.SECONDS)) {        // timeout instead of blocking forever
        try { a.debit(amt); b.credit(amt); }
        finally { lock.unlock(); }                  // ALWAYS in finally
    } else throw new IllegalStateException("could not get the lock in 1 s");
}
```
| | synchronized | ReentrantLock |
|---|---|---|
| Syntax | Block/method, auto release | Manual `lock()`/`unlock()` |
| tryLock / timeout | ✗ | ✓ |
| Interruptible wait | ✗ | `lockInterruptibly()` |
| Fairness option | ✗ | ✓ |
| Multiple conditions | One (wait/notify) | Many `Condition`s |

`ReadWriteLock` (many readers or one writer) and `StampedLock` (optimistic reads) help read-heavy data.

## Deadlock
```java
// Thread 1: lock(A) then lock(B)      Thread 2: lock(B) then lock(A)  → both wait forever
```
Conditions: mutual exclusion, hold-and-wait, no preemption, circular wait. **Prevent:** always acquire locks in the **same global order** (e.g. by account id), use `tryLock` with timeouts, keep lock scope small. Detect with `jstack` (it reports "Found one Java-level deadlock").

Other liveness issues: **livelock** (threads keep reacting to each other, no progress), **starvation** (a thread never gets the lock; fair locks help).

## Higher-level tools
`ConcurrentHashMap` (atomic `compute`, `merge`), `CopyOnWriteArrayList`, `BlockingQueue`, `CountDownLatch`, `CyclicBarrier`, `Semaphore`, `ThreadLocal` (per-thread state; clean it up in pools), immutable objects (no synchronization needed at all).

## Happens-before (Java Memory Model) essentials
Unlock → subsequent lock of the same monitor · write to `volatile` → subsequent read · `Thread.start()` → actions in the thread · actions in a thread → `join()` returning · `final` field writes in a constructor → readers after construction.

## Real-world view
- Singleton Spring beans are shared by all request threads: keep them **stateless**, or use concurrent structures.
- In-memory rate limiters, caches and counters use `ConcurrentHashMap` + atomics.
- Across multiple app instances, JVM locks don't help: use DB row locks, optimistic locking (`@Version`) or a distributed lock (Redis).

## Interview questions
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

## Quick recap
Shared mutable state needs atomicity + visibility · `synchronized` for both · `volatile` for visibility only · atomics/LongAdder for counters · ReentrantLock for tryLock/fairness · consistent lock order prevents deadlock · prefer immutability and concurrent collections.
