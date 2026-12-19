# Concurrent Collections

> **Level:** Advanced · HashMap and ArrayList are not thread-safe.

## In one line

HashMap and ArrayList are not thread-safe.

## Real-life analogy

Think of it like organising a busy Indian kitchen: every jar, label, and tool has one clear job so nobody wastes time or ruins the dish.

## Why it exists

- **Without it:** Without **Concurrent Collections**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** HashMap and ArrayList are not thread-safe.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Hand-off**

1. **Producer 1** → **ArrayBlockingQueue** (`put(order1)`): Producers add work without knowing who will process it.
2. **Producer 2** → **ArrayBlockingQueue** (`put(order2)`): The queue's internal lock makes concurrent puts safe.
3. **ArrayBlockingQueue** → **Consumer A** (`take() → order1`): Each item goes to exactly one consumer.
4. **ArrayBlockingQueue** → **Consumer B** (`take() → order2`): Take() → order2
5. **Consumer A** → **ConcurrentHashMap** (`merge("sku-9", 1, Integer::sum)`): Shared counters use atomic per-key operations, not get-then-put.
6. **Consumer B** → **ConcurrentHashMap** (`merge("sku-9", 1, …)`): Different bins update in parallel; the same bin is locked briefly.

**Backpressure**

7. **ArrayBlockingQueue** (`queue full (3/3)`): Consumers are slower than producers.
8. **Producer 1** → **ArrayBlockingQueue** (`put() blocks`): Bounded queue: producers wait instead of filling memory.
9. **ArrayBlockingQueue** → **Consumer A** (`take() frees a slot`): As soon as a consumer takes an item, a producer is unblocked.
10. **Producer 2** → **ArrayBlockingQueue** (`offer(x, 100ms) → false`): With a timeout you can reject (e.g.

## Small example

```java
ConcurrentHashMap<String, LongAdder> hits = new ConcurrentHashMap<>();
hits.computeIfAbsent(page, k -> new LongAdder()).increment();   // atomic per key

Map<String, Integer> stock = new ConcurrentHashMap<>();
stock.merge("sku-9", -1, Integer::sum);                          // atomic read-modify-write
stock.putIfAbsent("sku-10", 50);
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### BlockingQueue: producer-consumer

```java
BlockingQueue<Order> queue = new ArrayBlockingQueue<>(1000);   // bounded = backpressure

// producer
queue.put(order);                 // blocks when full

// consumer threads
while (!Thread.currentThread().isInterrupted()) {
    Order o = queue.take();       // blocks when empty
    process(o);
}
```
`offer(e, timeout)` and `poll(timeout)` are the versions with timeouts. A ThreadPoolExecutor uses a BlockingQueue internally for its tasks.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Iterators are **weakly consistent**: they never throw `ConcurrentModificationException`, but they may or may not see concurrent updates.
- Skipping the basics of **Concurrent Collections** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Concurrent Collections** locally.

## Interview corner

<details><summary>How is ConcurrentHashMap thread-safe yet fast?</summary>
Reads are lock-free (volatile reads). Writes use CAS for empty buckets and synchronize only on the first node of a bucket, so different buckets update in parallel. Java 7 used segment locks instead.
</details>

<details><summary>Hashtable vs synchronizedMap vs ConcurrentHashMap?</summary>
Hashtable and synchronizedMap lock the whole map for every operation. ConcurrentHashMap uses fine-grained locking and lock-free reads, and offers atomic compound operations like compute and merge.
</details>

<details><summary>Why use a bounded BlockingQueue?</summary>
It applies backpressure: producers block when consumers can't keep up, instead of the queue growing until OutOfMemoryError.
</details>

## Quick revision

- **What it is:** HashMap and ArrayList are not thread-safe.
- ❌ `if (!map.containsKey(k)) map.put(k, v);` is check-then-act. Another thread can slip in between. Use `putIfAbsent` / `computeIfAbsent`.
- Iterators are **weakly consistent**: they never throw `ConcurrentModificationException`, but they may or may not see concurrent updates.
- No `null` keys or values (null would be ambiguous with "absent").
- `size()` is an estimate under concurrent updates.

<details><summary>Quick comparison table (extra reference)</summary>

| Need | Use | How it's safe |
|---|---|---|
| Shared map | `ConcurrentHashMap` | CAS on empty bins + lock per bin (Java 8+), lock-free reads |
| Sorted concurrent map | `ConcurrentSkipListMap` | Lock-free skip list |
| Read-mostly list (listeners) | `CopyOnWriteArrayList` | Every write copies the array; reads never lock |
| Producer-consumer queue | `ArrayBlockingQueue`, `LinkedBlockingQueue` | Locks + conditions, blocking `put`/`take` |
| Non-blocking queue | `ConcurrentLinkedQueue` | Lock-free CAS |
| Delayed / priority tasks | `DelayQueue`, `PriorityBlockingQueue` | |

</details>
