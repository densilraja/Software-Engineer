# Synchronization

> When threads share data, operations can interleave in harmful ways (**race conditions**). The **critical section** must be protected so only one thread (or a limited number) enters at a time, using **mutexes, semaphores, monitors** or atomic instructions.

## Race condition
```text
counter = 5
T1: load 5        T2: load 5
T1: add → 6       T2: add → 6
T1: store 6       T2: store 6     → expected 7, got 6
```
`counter++` is load–modify–store: three steps, not atomic.

## Requirements for a correct solution
1. **Mutual exclusion**: one thread in the critical section.
2. **Progress**: if nobody is inside, someone waiting can enter.
3. **Bounded waiting**: no thread waits forever.

## Tools
| Primitive | Idea | Example |
|---|---|---|
| **Mutex / lock** | Binary ownership: lock → critical section → unlock | `pthread_mutex`, `ReentrantLock`, `synchronized` |
| **Semaphore** | Counter; `wait/P` decrements (blocks at 0), `signal/V` increments | Limit to N DB connections |
| **Condition variable** | Wait until a condition holds, releasing the lock | `wait/notify`, `Condition.await` |
| **Monitor** | Lock + condition variables bound to an object | Java objects |
| **Spinlock** | Busy-wait; good for very short sections on multi-core | Kernel code |
| **Atomic ops** | CPU instructions (CAS, fetch-and-add) | `AtomicInteger`, lock-free queues |
| Read-write lock | Many readers or one writer | Caches |

## Producer–consumer with semaphores
```text
empty = N, full = 0, mutex = 1
producer: wait(empty); wait(mutex); put(item); signal(mutex); signal(full)
consumer: wait(full);  wait(mutex); take();    signal(mutex); signal(empty)
```

## Classic problems
- **Producer–consumer** (bounded buffer)
- **Readers–writers** (writer starvation)
- **Dining philosophers** (deadlock if everyone picks the left fork first)

## Hardware support
Test-and-set and **compare-and-swap** let a CPU update memory atomically; all higher-level locks build on them. Memory barriers ensure visibility of writes across cores.

## Real-world view
Java's `ConcurrentHashMap`, `AtomicLong`, `Semaphore` and `BlockingQueue` implement these ideas. Databases use locks/latches internally; distributed systems use leases and distributed locks (Redis, ZooKeeper).

## Interview questions
<details><summary>Mutex vs semaphore?</summary>A mutex is owned by the thread that locked it and allows one holder. A counting semaphore allows up to N and has no owner; any thread can signal.</details>
<details><summary>When is a spinlock better than a blocking mutex?</summary>When the critical section is shorter than the cost of sleeping and waking a thread, on multi-core machines.</details>
<details><summary>What is a race condition?</summary>A bug where the result depends on the timing/interleaving of threads accessing shared data without proper synchronization.</details>

## Quick recap
- Shared mutable data + concurrency = races.
- Protect critical sections with locks, semaphores or atomics.
- Know producer–consumer, readers–writers, dining philosophers.
