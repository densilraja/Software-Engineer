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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Main.java** → **javac** (`javac Main.java`): The compiler checks syntax and types and turns source into platform-independent bytecode.
2. **javac** → **Main.class** (`bytecode`): Output is a .class file.
3. **Main.class** → **ClassLoader** (`java Main`): The JVM starts and the ClassLoader subsystem loads the class (Bootstrap → Platform → Application loaders, parent-first delegation).
4. **ClassLoader** (`verify · prepare · resolve`): Linking: the verifier checks the bytecode is safe, static fields get default values, symbolic references are resolved.
5. **ClassLoader** → **Metaspace** (`class metadata`): Class structure, method bytecode and the runtime constant pool are stored in Metaspace (native memory since Java 8).
6. **Execution Engine** → **Thread Stack** (`push main() frame`): Every thread has its own stack.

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
