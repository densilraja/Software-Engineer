# Java

> **Goal:** understand how Java code runs (JVM), write idiomatic OOP and functional code, use the right collection, and reason about concurrency and memory. These are the areas interviewers dig into.

## 1. JDK, JRE and JVM

| Term | What it is |
|---|---|
| **JVM** | Runs bytecode: class loading, bytecode verification, interpreter + JIT, garbage collection. |
| **JRE** | JVM + core libraries (`java.lang`, `java.util`…). Enough to *run* apps. |
| **JDK** | JRE + tools: `javac`, `jar`, `jshell`, `jdb`, `jcmd`, `jfr`. Needed to *build* apps. |

**Write once, run anywhere:** `javac` produces platform-independent bytecode; each OS has its own JVM.

### Class loading
1. **Loading** by the ClassLoader hierarchy: Bootstrap → Platform → Application. *Parent-delegation*: a loader first asks its parent, which stops apps replacing `java.lang.String`.
2. **Linking**: verify bytecode, prepare (static fields get default values), resolve symbolic references.
3. **Initialization**: static initializers and static field assignments run, once, on first active use.

### JVM memory areas
| Area | Per thread? | Holds |
|---|---|---|
| Heap (Young: Eden + S0/S1, Old) | Shared | All objects and arrays |
| Metaspace | Shared | Class metadata (native memory since Java 8, replaced PermGen) |
| Stack | Per thread | Frames: local variables, operand stack. `StackOverflowError` on deep recursion |
| PC register | Per thread | Current instruction |
| Native method stack | Per thread | JNI calls |

### Garbage collection
- An object is garbage when it is **unreachable from GC roots** (stack locals, static fields, active threads, JNI refs). Reference cycles are not a problem.
- **Generational hypothesis:** most objects die young, so Minor GCs on Eden are cheap; survivors age and get promoted to Old Gen.
- Collectors: **Serial**, **Parallel** (throughput), **G1** (default since 9, region-based, pause-time goal), **ZGC / Shenandoah** (concurrent, sub-ms pauses, huge heaps).
- Useful flags: `-Xms -Xmx` (heap), `-XX:+UseG1GC`, `-XX:MaxGCPauseMillis=200`, `-Xlog:gc*`, `-XX:+HeapDumpOnOutOfMemoryError`.
- Reference types: strong, `SoftReference` (cleared under memory pressure, caches), `WeakReference` (cleared at next GC, `WeakHashMap`), `PhantomReference` (cleanup hooks).

## 2. OOP in Java

| Pillar | Meaning | Java tool |
|---|---|---|
| Encapsulation | Hide state, expose behaviour | `private` fields + methods, immutability |
| Abstraction | Expose *what*, hide *how* | interfaces, abstract classes |
| Inheritance | Reuse and specialise | `extends` (single class), `implements` (many interfaces) |
| Polymorphism | One interface, many forms | overloading (compile time), overriding (runtime, dynamic dispatch) |

**Interface vs abstract class:** interfaces define capabilities (default/static/private methods allowed since 8/9, no instance state); abstract classes share state and code among closely related classes. Prefer **composition over inheritance**.

### `equals` and `hashCode` contract
- Equal objects **must** have equal hash codes. Override both or neither, otherwise `HashMap`/`HashSet` break.
- Use `record` for value objects: equals, hashCode, toString and immutability for free.

```java
public record Money(String currency, long amountMinor) {
    public Money {                       // compact constructor = validation
        if (amountMinor < 0) throw new IllegalArgumentException("negative");
    }
    public Money plus(Money o) {
        if (!currency.equals(o.currency)) throw new IllegalArgumentException("currency");
        return new Money(currency, amountMinor + o.amountMinor);
    }
}
```

### Immutability checklist
`final` class, `private final` fields, no setters, defensive copies of mutable inputs/outputs (`List.copyOf`). Immutable objects are thread-safe for free.

### String facts
- `String` is immutable and interned in the **string pool**; `"a" == "a"` is true, `new String("a") == "a"` is false. Always compare with `.equals`.
- Concatenation in loops: use `StringBuilder` (not synchronized) rather than `StringBuffer`.

## 3. Collections Framework

| Need | Use | Notes |
|---|---|---|
| Ordered list, random access | `ArrayList` | O(1) get, amortised O(1) add, O(n) insert in middle |
| Queue / stack | `ArrayDeque` | Faster than `Stack` and `LinkedList` |
| Unique items | `HashSet` | Backed by `HashMap` |
| Sorted unique items | `TreeSet` | Red-black tree, O(log n) |
| Key → value | `HashMap` | O(1) average |
| Insertion / access order | `LinkedHashMap` | LRU cache via `removeEldestEntry` |
| Sorted keys, range queries | `TreeMap` | `floorKey`, `ceilingKey`, `subMap` |
| Priority | `PriorityQueue` | Binary heap, O(log n) offer/poll |
| Thread-safe map | `ConcurrentHashMap` | Never `Hashtable` |

### How `HashMap` works
1. `hash = key.hashCode() ^ (h >>> 16)`; bucket index = `hash & (n - 1)` (capacity is a power of 2).
2. Collisions are chained in a linked list; once a bucket has **> 8** entries (and capacity ≥ 64) it becomes a **red-black tree** (O(log n) worst case).
3. When size > capacity × **load factor 0.75**, the table **doubles** and entries are redistributed.
4. One `null` key allowed. Not thread-safe: concurrent puts can lose data.

**Fail-fast iterators** throw `ConcurrentModificationException` if a collection is structurally modified during iteration (use `iterator.remove()` or `removeIf`). Concurrent collections have *weakly consistent* iterators.

## 4. Java 8+ features you must know

```java
// Streams: declarative, lazy, single-use pipelines
Map<String, Long> countByCity = users.stream()
    .filter(u -> u.age() >= 18)
    .collect(Collectors.groupingBy(User::city, Collectors.counting()));

List<String> topNames = orders.stream()
    .sorted(Comparator.comparing(Order::total).reversed())
    .limit(3)
    .map(Order::customerName)
    .toList();                          // Java 16+

Optional<User> u = repo.findById(id);
String name = u.map(User::name).orElse("guest");   // never call get() blindly
```

- **Functional interfaces:** `Function<T,R>`, `Predicate<T>`, `Consumer<T>`, `Supplier<T>`, `BiFunction`, `UnaryOperator`.
- **Intermediate** ops (`map`, `filter`, `sorted`) are lazy; **terminal** ops (`collect`, `forEach`, `reduce`) trigger execution.
- `map` vs `flatMap`: `flatMap` flattens `Stream<List<T>>` into `Stream<T>`.
- Newer: `var` (10), text blocks (15), records (16), pattern matching for `instanceof` (16), sealed classes (17), switch pattern matching and **virtual threads** (21), sequenced collections (21).

```java
sealed interface Shape permits Circle, Square {}
record Circle(double r) implements Shape {}
record Square(double s) implements Shape {}

double area(Shape s) {
    return switch (s) {                 // exhaustive, no default needed
        case Circle c -> Math.PI * c.r() * c.r();
        case Square q -> q.s() * q.s();
    };
}
```

## 5. Exceptions
- **Checked** (`IOException`, `SQLException`): compiler forces handling. **Unchecked** (`RuntimeException` subclasses): programming errors. **Errors** (`OutOfMemoryError`): don't catch.
- Use **try-with-resources** for anything `AutoCloseable`.
- `finally` always runs (except `System.exit`/JVM crash). Don't `return` from `finally`.
- Throw specific exceptions, keep the cause: `throw new OrderException("…", e)`.

## 6. Concurrency

### Threads and executors
```java
ExecutorService pool = Executors.newFixedThreadPool(8);
Future<Integer> f = pool.submit(() -> compute());

// Java 21: virtual threads, millions of cheap threads for blocking I/O
try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
    urls.forEach(url -> exec.submit(() -> fetch(url)));
}

// Async composition
CompletableFuture<Order> order = CompletableFuture
    .supplyAsync(() -> userService.get(id))
    .thenCompose(user -> orderService.latest(user))
    .exceptionally(ex -> Order.EMPTY);
```

### Thread states
`NEW → RUNNABLE → (BLOCKED | WAITING | TIMED_WAITING) → TERMINATED`.

### Memory model essentials
- **Visibility:** without synchronization one thread may never see another's write. `volatile` guarantees visibility and ordering, **not atomicity** (`count++` is still a race).
- **Atomicity:** `synchronized`, `ReentrantLock`, or `AtomicInteger` / `LongAdder` (CAS).
- **Happens-before:** unlock → lock on the same monitor, volatile write → read, `Thread.start()`, `join()`.

| Tool | Use for |
|---|---|
| `synchronized` | Simple mutual exclusion, intrinsic lock |
| `ReentrantLock` | tryLock with timeout, fairness, multiple conditions |
| `ReadWriteLock` / `StampedLock` | Many readers, few writers |
| `CountDownLatch` | Wait until N tasks finish (one-shot) |
| `CyclicBarrier` | N threads wait for each other, reusable |
| `Semaphore` | Limit concurrent access to N permits |
| `ConcurrentHashMap` | Thread-safe map, lock striping/CAS per bin |
| `BlockingQueue` | Producer–consumer |

### Deadlock
Needs all four Coffman conditions: mutual exclusion, hold-and-wait, no preemption, circular wait. Prevent by **acquiring locks in a global order**, using `tryLock` with timeout, or keeping critical sections small. Detect with `jstack` / thread dumps.

### Singleton done right
```java
public enum Config { INSTANCE; /* fields, methods */ }   // serialization- and reflection-safe

// or lazy holder idiom
public final class Registry {
    private Registry() {}
    private static class Holder { static final Registry I = new Registry(); }
    public static Registry get() { return Holder.I; }
}
```

## 7. Real-world workflow: a request through a Java service
1. JVM starts, loads classes lazily, interpreter runs; JIT compiles hot paths after warm-up (why first requests are slower).
2. A Tomcat/Netty thread (or virtual thread) handles the request; objects for it are allocated in Eden.
3. After the response, those objects are unreachable; the next minor GC frees them almost for free.
4. Long-lived caches and connection pools are promoted to Old Gen. Leaks (static maps that grow, unclosed resources, ThreadLocals in pools) fill Old Gen until `OutOfMemoryError`.
5. Diagnose with `jcmd <pid> GC.heap_info`, `jstack`, Java Flight Recorder + JDK Mission Control, heap dumps in Eclipse MAT.

## 8. Interview questions

<details><summary>Why is String immutable?</summary>
Security (class names, URLs, file paths can't change after checks), thread safety, safe use as HashMap keys (cached hash), and string pool sharing.
</details>

<details><summary>Difference between <code>==</code> and <code>equals()</code>?</summary>
<code>==</code> compares references (or primitive values); <code>equals()</code> compares logical content when overridden.
</details>

<details><summary>What happens if you override equals but not hashCode?</summary>
Two equal objects land in different buckets, so <code>HashSet</code> stores duplicates and <code>map.get()</code> fails to find a key you just put.
</details>

<details><summary>ArrayList vs LinkedList?</summary>
ArrayList: contiguous array, O(1) random access, cache-friendly; nearly always faster. LinkedList: O(1) insert/remove at a known node but O(n) to find it and much more memory per element.
</details>

<details><summary>How does ConcurrentHashMap achieve thread safety?</summary>
Java 8+: CAS for inserting into empty bins, <code>synchronized</code> on the bin's first node for others, volatile reads for get (no locking). Null keys/values are not allowed to avoid ambiguity.
</details>

<details><summary>volatile vs synchronized?</summary>
volatile: visibility + ordering of a single variable, no mutual exclusion. synchronized: mutual exclusion + visibility for a block.
</details>

<details><summary>What are virtual threads and when do they help?</summary>
Lightweight threads scheduled by the JVM on a few carrier threads (Java 21). Great for many blocking I/O tasks (thread-per-request). They don't speed up CPU-bound work. Avoid pinning (long <code>synchronized</code> blocks around I/O in older JDKs) and don't pool them.
</details>

<details><summary>Explain fail-fast vs fail-safe iterators.</summary>
Fail-fast (ArrayList, HashMap) check a modCount and throw ConcurrentModificationException. Fail-safe/weakly consistent (CopyOnWriteArrayList, ConcurrentHashMap) iterate over a snapshot or tolerate concurrent changes.
</details>

<details><summary>What causes a memory leak in Java if there's a GC?</summary>
Objects that are still reachable but no longer needed: growing static collections, listeners never removed, caches without eviction, ThreadLocal values in thread pools, unclosed resources.
</details>

## 9. Cheat sheet
- Default to `List.of`, `Map.of` (immutable) and `record` for data.
- `Comparator.comparing(User::age).thenComparing(User::name)`.
- Prefer `ExecutorService` over `new Thread`; always shut it down.
- Profile before optimising: JFR, async-profiler.

## Resources
- *Effective Java* (Joshua Bloch), *Java Concurrency in Practice* (Goetz)
- dev.java tutorials, JEP index at openjdk.org
