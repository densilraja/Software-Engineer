# JVM Architecture & Class Loading

> The **JVM** loads `.class` bytecode, verifies it, keeps it in memory areas, and executes it with an **interpreter** plus a **JIT compiler**, while the **garbage collector** manages the heap.

## Big picture
```text
Main.java --javac--> Main.class (bytecode)
                          │
                ┌─────────▼──────────┐
                │  Class Loader       │  load → link (verify, prepare, resolve) → initialise
                └─────────┬──────────┘
      ┌───────────────────▼────────────────────────┐
      │ Runtime data areas                          │
      │  Metaspace (class metadata)   Heap (objects) │  ← shared by all threads
      │  Stack · PC register · Native stack          │  ← one per thread
      └───────────────────┬────────────────────────┘
                ┌─────────▼──────────┐
                │ Execution engine    │  Interpreter · JIT (C1, C2) · Garbage Collector
                └─────────┬──────────┘
                     JNI → native libraries
```

## 1. Class loading
### Loaders (Java 9+)
| Loader | Loads |
|---|---|
| **Bootstrap** (native) | Core JDK modules (`java.lang`, `java.util`) |
| **Platform** (was Extension) | Other JDK modules (`java.sql`, …) |
| **Application / System** | Your classpath / module path (your code, libraries) |
| Custom | Frameworks, app servers, plugin systems (Tomcat per-webapp loaders, Spring Boot's `LaunchedClassLoader`) |

**Parent delegation:** a loader first asks its parent; only if the parent can't find the class does it load it itself. This stops your code from replacing `java.lang.String` and avoids loading the same class twice.

A class is identified by **(fully qualified name + class loader)**: the same class loaded by two loaders is two different types (classic `ClassCastException: X cannot be cast to X`).

### Phases
1. **Loading:** read bytecode (from jar, directory, network) and create the `Class` object.
2. **Linking:**
   - **Verification:** bytecode is structurally valid and type-safe (no stack overflow tricks, valid jumps).
   - **Preparation:** allocate static fields with default values.
   - **Resolution:** symbolic references → direct references (often lazily).
3. **Initialisation:** run static initialisers and static field assignments (`<clinit>`), once, on first **active use** (`new`, static method call, static non-constant field access, reflection, subclass init).

Errors: `ClassNotFoundException` (dynamic loading like `Class.forName` failed) vs `NoClassDefFoundError` (class existed at compile time but is missing/failed init at runtime).

## 2. Runtime data areas
| Area | Shared? | Contents | Error when full |
|---|---|---|---|
| **Heap** | All threads | Objects, arrays (Young: Eden + Survivors, Old) | `OutOfMemoryError: Java heap space` |
| **Metaspace** | All threads | Class metadata, method bytecode, constant pools (native memory) | `OutOfMemoryError: Metaspace` |
| **JVM stack** | Per thread | Frames: local variables, operand stack, return address | `StackOverflowError` |
| **PC register** | Per thread | Address of current bytecode instruction | |
| **Native method stack** | Per thread | Native (C) calls via JNI | |
| Code cache | Shared | JIT-compiled machine code | |

Each method call pushes a **frame**; return pops it. Local primitives live in the frame; objects live on the heap (unless escape analysis eliminates the allocation).

## 3. Execution engine
- **Interpreter:** executes bytecode one instruction at a time. Starts immediately, slow for hot code.
- **JIT compiler:** profiles running code; hot methods are compiled to native machine code.
  - **C1** (client): quick compile, light optimisation.
  - **C2** (server): heavy optimisation: inlining, escape analysis, loop unrolling, lock elision, dead code removal.
  - **Tiered compilation** (default): interpreter → C1 with profiling → C2.
  - **Deoptimisation:** if an assumption breaks (e.g. a new subclass loaded), the JVM falls back to the interpreter.
- This is why Java services need **warm-up** and why micro-benchmarks need JMH.
- Alternatives: **GraalVM native image** (AOT, fast start, lower memory), **CDS/AppCDS** and **CRaC** for faster startup.

## 4. Garbage collector
Frees unreachable heap objects automatically. See the *Memory & Garbage Collection* page.

## Useful tools
```bash
java -verbose:class -jar app.jar        # see classes as they load
java -Xss512k                           # thread stack size
java -XX:MaxMetaspaceSize=256m
jcmd <pid> VM.flags / GC.heap_info / Thread.print
javap -c Main.class                     # disassemble bytecode
java -XX:+PrintCompilation               # watch JIT compile methods
```

## Hands-on: see the JVM at work
```java
// Hello.java
public class Hello {
    static int counter;                         // in the class's static storage (metaspace refers to it)
    public static void main(String[] args) {
        int local = 42;                         // on main thread's stack
        Person p = new Person("Asha");          // object on the heap, reference on the stack
        System.out.println(p.greet() + " " + local + " " + (++counter));
    }
}
record Person(String name) { String greet() { return "Hi " + name; } }
```
```bash
javac Hello.java                 # → Hello.class, Person.class (bytecode)
javap -c Hello                   # disassemble bytecode (getstatic, invokevirtual…)
java Hello                       # class loading → verification → interpretation/JIT
java -verbose:class Hello | head # see classes being loaded
java -Xint Hello                 # interpreter only (no JIT): compare speed
java -XX:+PrintCompilation -cp . Hello | head    # methods compiled by JIT
java -XshowSettings:vm -version  # default heap sizes
jps -l                           # running JVMs
jcmd <pid> VM.flags              # effective JVM flags
jcmd <pid> Thread.print          # thread dump (also: jstack <pid>)
jcmd <pid> VM.native_memory summary   # needs -XX:NativeMemoryTracking=summary
```

## Interview questions
<details><summary>JDK vs JRE vs JVM?</summary>
JVM executes bytecode; JRE = JVM + standard libraries to run apps; JDK = JRE + development tools (javac, jar, jdb…).
</details>
<details><summary>Explain parent delegation.</summary>
A class loader delegates a load request to its parent first, up to Bootstrap, and only loads the class itself if no parent can. It protects core classes and avoids duplicates.
</details>
<details><summary>ClassNotFoundException vs NoClassDefFoundError?</summary>
CNFE: a class requested by name at runtime (Class.forName, loadClass) can't be found. NCDFE: a class present at compile time is missing or failed to initialise when the JVM needs it.
</details>
<details><summary>What is the JIT and why does Java "warm up"?</summary>
The JIT compiles frequently executed bytecode into optimised machine code at runtime. Until code is hot and compiled, it runs in the slower interpreter.
</details>
<details><summary>Where are static variables stored?</summary>
Since Java 8, static fields live in the heap (with the Class object); class metadata lives in Metaspace.
</details>

## Quick recap
Bytecode → class loaders (bootstrap/platform/app, parent-first) → load/link/init → heap & metaspace shared, stack per thread → interpreter + tiered JIT → GC cleans the heap.
