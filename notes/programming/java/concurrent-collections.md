# Concurrent Collections

> `HashMap` and `ArrayList` are not thread-safe. `Collections.synchronizedMap` puts one lock around everything, which makes it slow. `java.util.concurrent` offers collections built for many threads: **ConcurrentHashMap**, **CopyOnWriteArrayList**, **BlockingQueue** and friends.

## Overview
| Need | Use | How it's safe |
|---|---|---|
| Shared map | `ConcurrentHashMap` | CAS on empty bins + lock per bin (Java 8+), lock-free reads |
| Sorted concurrent map | `ConcurrentSkipListMap` | Lock-free skip list |
| Read-mostly list (listeners) | `CopyOnWriteArrayList` | Every write copies the array; reads never lock |
| Producer-consumer queue | `ArrayBlockingQueue`, `LinkedBlockingQueue` | Locks + conditions, blocking `put`/`take` |
| Non-blocking queue | `ConcurrentLinkedQueue` | Lock-free CAS |
| Delayed / priority tasks | `DelayQueue`, `PriorityBlockingQueue` | |

## ConcurrentHashMap
```java
ConcurrentHashMap<String, LongAdder> hits = new ConcurrentHashMap<>();
hits.computeIfAbsent(page, k -> new LongAdder()).increment();   // atomic per key

Map<String, Integer> stock = new ConcurrentHashMap<>();
stock.merge("sku-9", -1, Integer::sum);                          // atomic read-modify-write
stock.putIfAbsent("sku-10", 50);
```
- ❌ `if (!map.containsKey(k)) map.put(k, v);` is check-then-act. Another thread can slip in between. Use `putIfAbsent` / `computeIfAbsent`.
- Iterators are **weakly consistent**: they never throw `ConcurrentModificationException`, but they may or may not see concurrent updates.
- No `null` keys or values (null would be ambiguous with "absent").
- `size()` is an estimate under concurrent updates.

## BlockingQueue: producer-consumer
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

## CopyOnWriteArrayList
Good for event listeners: iterations are frequent, adds are rare. Each write is O(n) and copies the whole array, so it's a bad choice for write-heavy lists.

## Interview questions
<details><summary>How is ConcurrentHashMap thread-safe yet fast?</summary>Reads are lock-free (volatile reads). Writes use CAS for empty buckets and synchronize only on the first node of a bucket, so different buckets update in parallel. Java 7 used segment locks instead.</details>
<details><summary>Hashtable vs synchronizedMap vs ConcurrentHashMap?</summary>Hashtable and synchronizedMap lock the whole map for every operation. ConcurrentHashMap uses fine-grained locking and lock-free reads, and offers atomic compound operations like compute and merge.</details>
<details><summary>Why use a bounded BlockingQueue?</summary>It applies backpressure: producers block when consumers can't keep up, instead of the queue growing until OutOfMemoryError.</details>

## Quick recap
ConcurrentHashMap with compute/merge for shared maps. BlockingQueue for producer-consumer with backpressure. CopyOnWrite for read-mostly lists. Avoid check-then-act.
