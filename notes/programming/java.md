# Java

> **Level:** Beginner · understand how Java code runs (JVM), write idiomatic OOP and functional code, use the right collection, and reason about concurrency and memory.

## In one line

understand how Java code runs (JVM), write idiomatic OOP and functional code, use the right collection, and reason about concurrency and memory.

## Real-life analogy

Think of Java like a universal charger adapter (the JVM). You write code once, pack it into bytecode, and plug it into Windows, Mac, or Linux without rewriting it.

## Why it exists

- **Without it:** Without **Java**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** understand how Java code runs (JVM), write idiomatic OOP and functional code, use the right collection, and reason about concurrency and memory.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Compile & run**

1. **Main.java** → **javac** (`javac Main.java`): The compiler checks syntax and types and turns source into platform-independent bytecode.
2. **javac** → **Main.class** (`bytecode`): Output is a .class file.
3. **Main.class** → **ClassLoader** (`java Main`): The JVM starts and the ClassLoader subsystem loads the class (Bootstrap → Platform → Application loaders, parent-first delegation).
4. **ClassLoader** (`verify · prepare · resolve`): Linking: the verifier checks the bytecode is safe, static fields get default values, symbolic references are resolved.
5. **ClassLoader** → **Metaspace** (`class metadata`): Class structure, method bytecode and the runtime constant pool are stored in Metaspace (native memory since Java 8).
6. **Execution Engine** → **Thread Stack** (`push main() frame`): Every thread has its own stack.
7. **Thread Stack** → **Eden** (`new User()`): Objects are allocated on the heap, almost always in Eden.
8. **Execution Engine** (`interpret bytecode`): The interpreter starts executing bytecode immediately while counting how often each method runs.
9. **Execution Engine** → **Native code** (`JIT compile`): Hot methods are compiled to optimized machine code by C1, then C2 (inlining, escape analysis, loop unrolling).
10. **Thread Stack** (`pop frame`): When a method returns its frame is popped, so local references disappear and objects may become unreachable.

**Garbage collection**

11. **Eden** (`Eden full`): Allocation is fast (pointer bump) until Eden fills up.
12. **Garbage Collector** → **Thread Stack** (`find GC roots`): GC starts from roots: stack locals, static fields, JNI references, active threads.
13. **Eden** → **Survivor S0/S1** (`copy live objects`): Live objects are copied to a Survivor space and their age is incremented.
14. **Survivor S0/S1** (`age++`): Objects bounce between S0 and S1 on each minor GC.
15. **Survivor S0/S1** → **Old Gen** (`promote (age ≥ 15)`): Objects that survive enough collections are promoted to the Old Generation.
16. **Old Gen** (`Old Gen filling`): When the old generation fills, a Major/Mixed GC runs.
17. **Garbage Collector** → **Old Gen** (`mark · sweep · compact`): Mark reachable objects, sweep the dead ones and compact to avoid fragmentation.

## Small example

```java
public enum Config { INSTANCE; /* fields, methods */ }   // serialization- and reflection-safe

// or lazy holder idiom
public final class Registry {
    private Registry() {}
    private static class Holder { static final Registry I = new Registry(); }
    public static Registry get() { return Holder.I; }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### 2. OOP in Java

| Pillar | Meaning | Java tool |
|---|---|---|
| Encapsulation | Hide state, expose behaviour | `private` fields + methods, immutability |
| Abstraction | Expose *what*, hide *how* | interfaces, abstract classes |
| Inheritance | Reuse and specialise | `extends` (single class), `implements` (many interfaces) |
| Polymorphism | One interface, many forms | overloading (compile time), overriding (runtime, dynamic dispatch) |

**Interface vs abstract class:** interfaces define capabilities (default/static/private methods allowed since 8/9, no instance state); abstract classes share state and code among closely related classes. Prefer **composition over inheritance**.

#### `equals` and `hashCode` contract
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

#### Immutability checklist
`final` class, `private final` fields, no setters, defensive copies of mutable inputs/outputs (`List.copyOf`). Immutable objects are thread-safe for free.

#### String facts
- `String` is immutable and interned in the **string pool**; `"a" == "a"` is true, `new String("a") == "a"` is false. Always compare with `.equals`.
- Concatenation in loops: use `StringBuilder` (not synchronized) rather than `StringBuffer`.

### 4. Java 8+ features you must know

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

### 6. Concurrency

#### Threads and executors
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

#### Thread states
`NEW → RUNNABLE → (BLOCKED | WAITING | TIMED_WAITING) → TERMINATED`.

#### Memory model essentials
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

#### Deadlock
Needs all four Coffman conditions: mutual exclusion, hold-and-wait, no preemption, circular wait. Prevent by **acquiring locks in a global order**, using `tryLock` with timeout, or keeping critical sections small. Detect with `jstack` / thread dumps.

#### Singleton done right

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Equal objects **must** have equal hash codes. Override both or neither, otherwise `HashMap`/`HashSet` break.
- **Checked** (`IOException`, `SQLException`): compiler forces handling. **Unchecked** (`RuntimeException` subclasses): programming errors. **Errors** (`OutOfMemoryError`): don't catch.
- `finally` always runs (except `System.exit`/JVM crash). Don't `return` from `finally`.
- **Visibility:** without synchronization one thread may never see another's write. `volatile` guarantees visibility and ordering, **not atomicity** (`count++` is still a race).

## Interview corner

<details><summary>Why is String immutable?</summary>
Security (class names, URLs, file paths can't change after checks), thread safety, safe use as HashMap keys (cached hash), and string pool sharing.
</details>

<details><summary>Difference between == and equals()?</summary>
== compares references (or primitive values); equals() compares logical content when overridden.
</details>

<details><summary>What happens if you override equals but not hashCode?</summary>
Two equal objects land in different buckets, so HashSet stores duplicates and map.get() fails to find a key you just put.
</details>

<details><summary>ArrayList vs LinkedList?</summary>
ArrayList: contiguous array, O(1) random access, cache-friendly; nearly always faster. LinkedList: O(1) insert/remove at a known node but O(n) to find it and much more memory per element.
</details>

<details><summary>How does ConcurrentHashMap achieve thread safety?</summary>
Java 8+: CAS for inserting into empty bins, synchronized on the bin's first node for others, volatile reads for get (no locking). Null keys/values are not allowed to avoid ambiguity.
</details>

## Quick revision

- **What it is:** understand how Java code runs (JVM), write idiomatic OOP and functional code, use the right collection, and reason about concurrency and memory.
- An object is garbage when it is **unreachable from GC roots** (stack locals, static fields, active threads, JNI refs). Reference cycles are not a problem.
- **Generational hypothesis:** most objects die young, so Minor GCs on Eden are cheap; survivors age and get promoted to Old Gen.
- Collectors: **Serial**, **Parallel** (throughput), **G1** (default since 9, region-based, pause-time goal), **ZGC / Shenandoah** (concurrent, sub-ms pauses, huge heaps).
- Useful flags: `-Xms -Xmx` (heap), `-XX:+UseG1GC`, `-XX:MaxGCPauseMillis=200`, `-Xlog:gc*`, `-XX:+HeapDumpOnOutOfMemoryError`.

<details><summary>Quick comparison table (extra reference)</summary>

| Term | What it is |
|---|---|
| **JVM** | Runs bytecode: class loading, bytecode verification, interpreter + JIT, garbage collection. |
| **JRE** | JVM + core libraries (`java.lang`, `java.util`…). Enough to *run* apps. |
| **JDK** | JRE + tools: `javac`, `jar`, `jshell`, `jdb`, `jcmd`, `jfr`. Needed to *build* apps. |

</details>
