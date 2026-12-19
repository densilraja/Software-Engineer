# Memory & Garbage Collection

> **Level:** Advanced · The garbage collector (GC) automatically frees heap objects that are no longer reachable.

## In one line

The garbage collector (GC) automatically frees heap objects that are no longer reachable.

## Real-life analogy

Garbage collection is like a waiter at a crowded Udupi restaurant. Once nobody is sitting at a table or touching a plate, the waiter quietly clears it so new guests can sit.

## Why it exists

- **Without it:** Without **Memory & Garbage Collection**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The garbage collector (GC) automatically frees heap objects that are no longer reachable.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Minor GC & promotion**

1. **new Order()** → **Eden** (`allocate`): New objects go to Eden.
2. **Eden** (`Eden full`): Thousands of request-scoped objects later, Eden fills up and a minor GC starts.
3. **Garbage collector** → **GC roots** (`mark from roots`): The GC follows references from the roots.
4. **Eden** → **Survivor S0** (`copy survivors`): The few live objects are copied to a survivor space; Eden is wiped in one go.
5. **Survivor S0** → **Survivor S1** (`next minor GC (age++)`): Survivors bounce between S0 and S1, getting older each time.
6. **Survivor S1** → **Old gen** (`promote (age > threshold)`): Objects that keep surviving (caches, connection pools, singletons) are promoted to the old generation.
7. **Garbage collector** → **Old gen** (`mixed / major GC`): The old gen is collected less often.

**Memory leak**

8. **new Order()** → **static Map cache** (`cache.put(id, order)`): Every request adds an entry to a static map that's never cleared.
9. **GC roots** → **static Map cache** (`static field = root`): Static fields are GC roots, so everything in the map stays reachable forever.
10. **static Map cache** → **Old gen** (`promoted, never freed`): The entries survive every GC and pile up in the old generation.
11. **Old gen** (`OutOfMemoryError`): Full GCs get more frequent and free almost nothing, until the heap is exhausted.

## Small example

```bash
java -Xms2g -Xmx2g -XX:+UseG1GC -XX:MaxGCPauseMillis=200 \
     -Xlog:gc*:file=gc.log -XX:+HeapDumpOnOutOfMemoryError -jar app.jar
# Containers: size relative to the container limit
java -XX:MaxRAMPercentage=75 -jar app.jar

jcmd <pid> GC.heap_info
jcmd <pid> GC.heap_dump /tmp/heap.hprof      # analyse with Eclipse MAT / VisualVM
jstat -gcutil <pid> 1000                      # GC stats every second
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Generational heap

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

### watch the GC

```java
// GcDemo.java: java -Xmx256m -Xlog:gc GcDemo.java
import java.util.ArrayList;
import java.util.List;

public class GcDemo {
    public static void main(String[] args) throws Exception {
        List<byte[]> survivors = new ArrayList<>();
        for (int i = 0; i < 2_000; i++) {
            byte[] temp = new byte[1024 * 1024];      // 1 MB garbage each loop → young GCs
            if (i % 100 == 0) survivors.add(temp);    // a few survive → promoted to old gen
            Thread.sleep(2);
        }
        System.out.println("kept " + survivors.size() + " MB");
    }
}
```
```bash
java -Xmx256m -Xlog:gc GcDemo.java                       # one line per GC
java -Xmx256m -XX:+UseZGC -Xlog:gc GcDemo.java           # try ZGC
java -Xlog:gc*:file=gc.log:time,uptime -jar app.jar      # production GC log
jstat -gcutil <pid> 1000                                  # live: eden/old %, GC counts & time
jcmd <pid> GC.heap_info
jcmd <pid> GC.run                                         # request a full GC (debug only)
jcmd <pid> GC.heap_dump /tmp/heap.hprof                   # analyse in Eclipse MAT / VisualVM
java -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp -jar app.jar
```
Memory leak example to recognise:
```java
class Cache {
    private static final Map<String, byte[]> CACHE = new HashMap<>();   // grows forever → OOM
    static void put(String k) { CACHE.put(k, new byte[10_000]); }
}
// fix: bounded cache (Caffeine with maximumSize/expireAfterWrite) or WeakHashMap for metadata
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Listeners/callbacks registered and never removed.
- `ThreadLocal` values in thread pools never `remove()`d.
- Skipping the basics of **Memory & Garbage Collection** and jumping straight into advanced tuning before measuring.

## Interview corner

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

## Quick revision

- **What it is:** The garbage collector (GC) automatically frees heap objects that are no longer reachable.
- Local variables and parameters on any thread's stack
- Static fields of loaded classes
- Active threads, JNI references, synchronization monitors
- **Minor GC** collects only the young generation: copy the few live objects to a survivor space and wipe Eden. Cheap, frequent.

<details><summary>Quick comparison table (extra reference)</summary>

| Step | Idea |
|---|---|
| Mark | Traverse from roots, mark live objects |
| Sweep | Free unmarked memory (leaves fragmentation) |
| Compact | Move live objects together, update references |
| Copy | Copy live objects to an empty space (young gen) |

</details>
