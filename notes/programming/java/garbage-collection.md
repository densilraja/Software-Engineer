# Memory & Garbage Collection

> The **garbage collector (GC)** automatically frees heap objects that are no longer **reachable**. You don't call `free`, but you still shape GC cost through how many objects you create and how long you keep them.

## Reachability
An object is alive if it can be reached by following references from a **GC root**:
- Local variables and parameters on any thread's stack
- Static fields of loaded classes
- Active threads, JNI references, synchronization monitors

Everything else is garbage, **including reference cycles** (A ↔ B with nothing pointing to them).

## Generational heap
```text
Heap
├── Young generation
│   ├── Eden          ← new objects are allocated here (fast "pointer bump")
│   ├── Survivor S0   ┐ survivors of minor GCs bounce between these,
│   └── Survivor S1   ┘ gaining "age" each time
└── Old (tenured) generation   ← objects that survived enough GCs (default max age 15)
Metaspace (outside heap): class metadata
```
**Weak generational hypothesis:** most objects die young (request DTOs, temporary strings). So:
- **Minor GC** collects only the young generation: copy the few live objects to a survivor space and wipe Eden. Cheap, frequent.
- **Major / Full GC** collects the old generation: rarer and more expensive.

## GC algorithms (building blocks)
| Step | Idea |
|---|---|
| Mark | Traverse from roots, mark live objects |
| Sweep | Free unmarked memory (leaves fragmentation) |
| Compact | Move live objects together, update references |
| Copy | Copy live objects to an empty space (young gen) |

**Stop-the-world (STW) pause:** application threads stop while (parts of) GC run. Modern collectors do most work **concurrently**.

## Collectors in HotSpot
| Collector | Flag | Best for |
|---|---|---|
| Serial | `-XX:+UseSerialGC` | Tiny heaps, single core, containers with 1 CPU |
| Parallel | `-XX:+UseParallelGC` | Max throughput, batch jobs, pauses OK |
| **G1** (default since 9) | `-XX:+UseG1GC` | General purpose: heap split into regions, collects the regions with most garbage first, pause target (`-XX:MaxGCPauseMillis=200`) |
| **ZGC** | `-XX:+UseZGC` (generational by default in 23+) | Very low latency (sub-ms pauses), heaps up to TBs |
| Shenandoah | `-XX:+UseShenandoahGC` | Low latency (Red Hat builds) |

## Memory leaks in Java
The GC can't free objects you still reference:
- Static collections or caches that only grow (use bounded caches: Caffeine with size/TTL).
- Listeners/callbacks registered and never removed.
- `ThreadLocal` values in thread pools never `remove()`d.
- Unclosed resources (streams, connections) → also exhausts pools.
- Mutable keys in `HashMap`, inner classes holding outer instances.

Symptoms: old gen keeps growing after every full GC, more frequent GCs, finally `OutOfMemoryError`.

## Reference types
| Type | Cleared | Use |
|---|---|---|
| Strong | Never while reachable | Normal references |
| `SoftReference` | When memory is low | Memory-sensitive caches |
| `WeakReference` | At next GC if only weakly reachable | `WeakHashMap`, canonicalising maps |
| `PhantomReference` | After finalisation, for cleanup | `Cleaner` (replacement for `finalize`) |

## Tuning & diagnosis
```bash
java -Xms2g -Xmx2g -XX:+UseG1GC -XX:MaxGCPauseMillis=200 \
     -Xlog:gc*:file=gc.log -XX:+HeapDumpOnOutOfMemoryError -jar app.jar
# Containers: size relative to the container limit
java -XX:MaxRAMPercentage=75 -jar app.jar

jcmd <pid> GC.heap_info
jcmd <pid> GC.heap_dump /tmp/heap.hprof      # analyse with Eclipse MAT / VisualVM
jstat -gcutil <pid> 1000                      # GC stats every second
```
Watch in production (Micrometer/Prometheus): `jvm_gc_pause_seconds`, heap used after GC, allocation rate.

**First fix the code, then tune flags:** reduce allocation in hot paths, avoid huge temporary collections, stream large results instead of loading them, bound caches.

## Interview questions
<details><summary>How does the JVM decide an object is garbage?</summary>
Reachability analysis from GC roots; not reference counting, so cycles are collected too.
</details>
<details><summary>Minor vs major GC?</summary>
Minor GC collects the young generation (frequent, cheap, copying). Major/full GC collects the old generation (or whole heap), less frequent and costlier.
</details>
<details><summary>Why is the heap generational?</summary>
Because most objects die young; collecting only the young generation reclaims most garbage by copying just the few survivors.
</details>
<details><summary>Can Java have memory leaks?</summary>
Yes: objects that are no longer needed but still referenced (static maps, listeners, ThreadLocals, caches without eviction).
</details>
<details><summary>G1 vs ZGC?</summary>
G1 balances throughput and pause time with region-based incremental collection (~tens to hundreds of ms pauses). ZGC does almost everything concurrently for sub-millisecond pauses, at some throughput/CPU cost.
</details>
<details><summary>Does System.gc() force garbage collection?</summary>
It's only a hint the JVM may ignore (and can be disabled with -XX:+DisableExplicitGC). Don't rely on it.
</details>

## Quick recap
Reachable from roots = alive · Eden → Survivors → Old · minor GCs cheap, full GCs expensive · G1 default, ZGC for low latency · leaks = forgotten references · measure with GC logs and heap dumps before tuning.
