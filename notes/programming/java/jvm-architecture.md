# JVM Architecture & Class Loading

> **Level:** Advanced · The JVM loads .class bytecode, verifies it, keeps it in memory areas, and executes it with an interpreter plus a JIT compiler, while the garbage collector manages the heap.

## In one line

The JVM loads .class bytecode, verifies it, keeps it in memory areas, and executes it with an interpreter plus a JIT compiler, while the garbage collector manages the heap.

## Real-life analogy

The JVM is like a restaurant. The ClassLoader brings recipes into the kitchen, the Heap is the big shared fridge, the Stack is each chef's small counter, and the GC is the helper clearing empty plates.

## Why it exists

- **Without it:** Without **JVM Architecture & Class Loading**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The JVM loads .class bytecode, verifies it, keeps it in memory areas, and executes it with an interpreter plus a JIT compiler, while the garbage collector manages the heap.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Load a class**

1. **app.jar** → **Application** (`need OrderService`): The first time code uses OrderService, the Application class loader is asked to load it.
2. **Application** → **Platform** (`delegate to parent`): Parent delegation: before looking itself, it asks its parent…
3. **Platform** → **Bootstrap** (`delegate to parent`): …which asks Bootstrap, the root loader for core JDK classes.
4. **Bootstrap** → **Platform** (`not mine`): Bootstrap doesn't have com.shop.OrderService.
5. **Platform** → **Application** (`not mine`): Neither does Platform.
6. **Application** (`found in app.jar`): Now the Application loader loads it itself.
7. **Application** → **Link** (`bytecode`): Linking: the verifier checks the bytecode is safe, static fields get default values, references get resolved.
8. **Link** → **Initialise** (`<clinit>`): Initialisation: static initialisers run, once.
9. **Initialise** → **Metaspace** (`store metadata`): Class structure and method bytecode live in Metaspace (native memory).
10. **Metaspace** → **Execution engine** (`run methods`): The interpreter starts executing immediately; hot methods get JIT-compiled to native code by C1 then C2.

**Core class**

11. **app.jar** → **Application** (`need java.lang.String`): Your code uses String.
12. **Application** → **Platform** (`delegate`): Delegated upward…
13. **Platform** → **Bootstrap** (`delegate`): …to Bootstrap.
14. **Bootstrap** (`loaded by Bootstrap`): Bootstrap owns java.lang, so the trusted JDK version is always used, even if someone ships a fake java/lang/String.class in a jar.

## Small example

```bash
java -verbose:class -jar app.jar        # see classes as they load
java -Xss512k                           # thread stack size
java -XX:MaxMetaspaceSize=256m
jcmd <pid> VM.flags / GC.heap_info / Thread.print
javap -c Main.class                     # disassemble bytecode
java -XX:+PrintCompilation               # watch JIT compile methods
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Big picture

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

### see the JVM at work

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

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- **Interpreter:** executes bytecode one instruction at a time. Starts immediately, slow for hot code.
- Skipping the basics of **JVM Architecture & Class Loading** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **JVM Architecture & Class Loading** locally.

## Interview corner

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

## Quick revision

- **What it is:** The JVM loads .class bytecode, verifies it, keeps it in memory areas, and executes it with an interpreter plus a JIT compiler, while the garbage collector manages the heap.
- **Interpreter:** executes bytecode one instruction at a time. Starts immediately, slow for hot code.
- **JIT compiler:** profiles running code; hot methods are compiled to native machine code.
- This is why Java services need **warm-up** and why micro-benchmarks need JMH.
- Alternatives: **GraalVM native image** (AOT, fast start, lower memory), **CDS/AppCDS** and **CRaC** for faster startup.

<details><summary>Quick comparison table (extra reference)</summary>

| Loader | Loads |
|---|---|
| **Bootstrap** (native) | Core JDK modules (`java.lang`, `java.util`) |
| **Platform** (was Extension) | Other JDK modules (`java.sql`, …) |
| **Application / System** | Your classpath / module path (your code, libraries) |
| Custom | Frameworks, app servers, plugin systems (Tomcat per-webapp loaders, Spring Boot's `LaunchedClassLoader`) |

</details>
