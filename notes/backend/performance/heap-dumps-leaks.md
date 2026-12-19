# Heap Dumps & Memory Leaks (jmap / MAT)

> **Level:** Intermediate · Capture a `.hprof` heap dump on `OutOfMemoryError` and open it in Eclipse MAT's Dominator Tree to find the exact object retaining gigabytes of RAM.

## In one line

Capture a `.hprof` heap dump on `OutOfMemoryError` and open it in Eclipse MAT's Dominator Tree to find the exact object retaining gigabytes of RAM.

## Real-life analogy

Your cupboard is overflowing, so you dump everything onto the floor and sort by biggest bag (`Retained Heap`) — instantly spotting one giant forgotten suitcase (`static HashMap`) taking up 80% of the space.

## Why it exists

- **Without it:** You keep bumping container RAM from 1 GB → 2 GB → 4 GB while a slow memory leak still crashes the pod every 18 hours.
- **With it:** MAT's Leak Suspects report points straight to the unbounded `static Map` holding 2 million old order DTOs.

## How it works

Each numbered step below matches one move in the animation above.

1. **catalog-pod** (`heap climbs`): Old Gen never drops after Full GC.
2. **catalog-pod** → **heap.hprof** (`dump heap`): Pod drained from Service and heap.hprof captured.
3. **heap.hprof** → **Eclipse MAT** (`Leak Suspects`): Dominator Tree shows MenuCache retaining 82% of heap.
4. **Eclipse MAT** → **Bound Cache** (`add Caffeine LRU`): Bounded cache with TTL restores clean sawtooth memory.

## Small example

```bash
# 1. Always set these JVM flags in prod so OOM automatically saves a dump
java -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp/heap.hprof -jar app.jar
# 2. Or capture a live heap dump on demand (live objects only)
jcmd <pid> GC.heap_dump /tmp/live.hprof
```

**Expected output:** Writes `/tmp/live.hprof`. Open in Eclipse MAT → **Leak Suspects** & **Dominator Tree** to see the #1 retainer by Retained Heap.

## Real project use

When our catalog service OOMKilled every night, Eclipse MAT revealed an unbounded Caffeine/HashMap cache without `maximumSize` holding 1.4 GB of menu images.

## Common mistakes

- Capturing a heap dump on a 16 GB heap in live production traffic — `GC.heap_dump` pauses the JVM for several seconds! Drain the pod from the Service first.
- Confusing **Shallow Heap** (size of the object itself, e.g. 32 bytes for a Map) with **Retained Heap** (all 1.2 GB freed if that Map were garbage-collected).
- Forgetting to put a `maxSize` or `TTL` on in-memory caches and `ThreadLocal.remove()` in servlet filters.

## Interview corner

<details><summary>What is the difference between Shallow Heap and Retained Heap?</summary>
Shallow Heap is the memory of the object itself (e.g. an ArrayList header = 24 bytes). Retained Heap is the total memory of everything exclusively reachable through it that would be freed if it were GC'd.
</details>

<details><summary>What are the top 3 causes of Java memory leaks?</summary>
1) Unbounded `static` collections/caches without eviction, 2) Uncleaned `ThreadLocal` values in pooled threads, 3) Unclosed streams/listeners holding references.
</details>

<details><summary>Why should you remove a pod from the Load Balancer before taking a heap dump?</summary>
Dumping a large heap triggers a stop-the-world pause that can cause live user requests to time out and readiness probes to fail.
</details>

## Quick revision

- **Auto-dump flag:** Always run with `-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp/heap.hprof`.
- **Live capture:** `jcmd <pid> GC.heap_dump /tmp/heap.hprof` (drain traffic first!).
- **Retained Heap:** Sort MAT's Dominator Tree by **Retained Heap** (not Shallow) to find the real culprit.
- **Top leak causes:** Unbounded caches/static maps, uncleaned `ThreadLocal`, unclosed resources.
- **Sawtooth vs climbing:** Healthy heap looks like a sawtooth; a leak climbs steadily after every Full GC.
