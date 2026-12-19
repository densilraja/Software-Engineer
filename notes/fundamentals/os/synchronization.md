# Synchronization

> **Level:** Intermediate · When threads share data, operations can interleave in harmful ways (race conditions).

## In one line

When threads share data, operations can interleave in harmful ways (race conditions).

## Real-life analogy

Think of a lock like the latch on a train washroom door. Only one person enters at a time; the next waits until it clicks open.

## Why it exists

- **Without it:** Without **Synchronization**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** When threads share data, operations can interleave in harmful ways (race conditions).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Race**

1. **Thread 1** → **counter** (`load 5`): Thread 1 reads the value into a register.
2. **Thread 2** → **counter** (`load 5`): Thread 2 is scheduled before Thread 1 stores.
3. **Thread 1** → **counter** (`store 6`): Thread 1 writes 5 + 1.
4. **Thread 2** → **counter** (`store 6`): Thread 2 also writes 6.

**Mutex**

5. **Thread 1** → **Mutex** (`lock() → acquired`): Thread 1 becomes the owner (an atomic CAS under the hood).
6. **Thread 2** → **Mutex** (`lock() → blocked`): Thread 2 sleeps on the mutex's wait queue.
7. **Thread 1** → **counter** (`5 → 6`): Critical section runs alone.
8. **Thread 1** → **Mutex** (`unlock() → wake T2`): Ownership passes on.
9. **Thread 2** → **counter** (`6 → 7`): Correct result.

**Semaphore**

10. **Thread 1** → **Semaphore(2)** (`acquire (2→1)`): Up to two threads may use a DB connection.
11. **Thread 2** → **Semaphore(2)** (`acquire (1→0)`): The second permit is taken.
12. **Thread 3** → **Semaphore(2)** (`acquire → waits`): No permits left; Thread 3 blocks.
13. **Thread 1** → **Semaphore(2)** (`release (0→1)`): Thread 1 finishes.
14. **Semaphore(2)** → **Thread 3** (`permit granted`): Thread 3 proceeds.

## Small example

```text
counter = 5
T1: load 5        T2: load 5
T1: add → 6       T2: add → 6
T1: store 6       T2: store 6     → expected 7, got 6
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Synchronization.

## Hands-on: more code and commands

### Producer–consumer with semaphores

```text
empty = N, full = 0, mutex = 1
producer: wait(empty); wait(mutex); put(item); signal(mutex); signal(full)
consumer: wait(full);  wait(mutex); take();    signal(mutex); signal(empty)
```

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- Skipping the basics of **Synchronization** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Synchronization** locally.
- Copying a snippet from the internet without checking how **Synchronization** behaves under real production load.

## Interview corner

<details><summary>Mutex vs semaphore?</summary>
A mutex is owned by the thread that locked it and allows one holder. A counting semaphore allows up to N and has no owner; any thread can signal.
</details>

<details><summary>When is a spinlock better than a blocking mutex?</summary>
When the critical section is shorter than the cost of sleeping and waking a thread, on multi-core machines.
</details>

<details><summary>What is a race condition?</summary>
A bug where the result depends on the timing/interleaving of threads accessing shared data without proper synchronization.
</details>

## Quick revision

- **What it is:** When threads share data, operations can interleave in harmful ways (race conditions).
- Shared mutable data + concurrency = races.
- Protect critical sections with locks, semaphores or atomics.
- Know producer–consumer, readers–writers, dining philosophers.
- **Producer–consumer** (bounded buffer)

<details><summary>Quick comparison table (extra reference)</summary>

| Primitive | Idea | Example |
|---|---|---|
| **Mutex / lock** | Binary ownership: lock → critical section → unlock | `pthread_mutex`, `ReentrantLock`, `synchronized` |
| **Semaphore** | Counter; `wait/P` decrements (blocks at 0), `signal/V` increments | Limit to N DB connections |
| **Condition variable** | Wait until a condition holds, releasing the lock | `wait/notify`, `Condition.await` |
| **Monitor** | Lock + condition variables bound to an object | Java objects |
| **Spinlock** | Busy-wait; good for very short sections on multi-core | Kernel code |
| **Atomic ops** | CPU instructions (CAS, fetch-and-add) | `AtomicInteger`, lock-free queues |
| Read-write lock | Many readers or one writer | Caches |

</details>
