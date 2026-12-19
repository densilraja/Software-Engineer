# Java Commands & JDK Tools

> **Level:** Beginner · The JDK ships with tools to compile, run, package, explore and troubleshoot Java programs.

## In one line

The JDK ships with tools to compile, run, package, explore and troubleshoot Java programs.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Java Commands & JDK Tools**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The JDK ships with tools to compile, run, package, explore and troubleshoot Java programs.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Build & run**

1. **App.java** → **javac** (`javac -d out App.java`): Compile to bytecode.
2. **javac** → **App.class** (`.class files`): Inspect with javap -c.
3. **App.class** → **app.jar** (`jar cfe app.jar com.acme.App -C out .`): Package with a Main-Class.
4. **app.jar** → **JVM process** (`java -Xmx512m -jar app.jar`): A JVM process starts.

**Troubleshoot**

5. **jps / jcmd** → **JVM process** (`jps -l → pid 4242`): Find the process.
6. **jps / jcmd** → **JVM process** (`jcmd 4242 Thread.print`): Thread dump: BLOCKED threads, deadlocks.
7. **jps / jcmd** → **JVM process** (`jcmd 4242 GC.heap_dump /tmp/h.hprof`): Heap dump for memory leaks.
8. **JVM process** → **JFR / Mission Control** (`jcmd 4242 JFR.start duration=2m`): Low-overhead profiling of CPU, allocations, locks.

## Small example

```bash
jshell                                             # REPL
  jshell> var list = List.of(3, 1, 2)
  jshell> list.stream().sorted().toList()
  jshell> /exit
javap -c -p out/com/acme/App.class                 # bytecode
javadoc -d docs src/com/acme/*.java                # API docs
jdeps --summary app.jar                            # module/package dependencies
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Compile & run

```bash
java -version && javac -version
javac -d out src/com/acme/App.java                 # compile into out/
javac -d out $(find src -name "*.java")            # compile a whole tree
java -cp out com.acme.App arg1 arg2                # run (classpath + main class)
java App.java                                      # Java 11+: run a single source file directly
java --enable-preview --source 21 App.java         # preview features
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Java Commands & JDK Tools** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Java Commands & JDK Tools** locally.
- Copying a snippet from the internet without checking how **Java Commands & JDK Tools** behaves under real production load.

## Interview corner

<details><summary>How do you take a thread dump and what do you look for?</summary>
jcmd &lt;pid&gt; Thread.print (or jstack). Look for many threads BLOCKED on the same lock, deadlock reports, threads stuck in I/O, and thread pool exhaustion.
</details>

<details><summary>How do you investigate a memory leak?</summary>
Watch GC logs or metrics for old-gen growth after full GCs, take a heap dump (jcmd GC.heap_dump or HeapDumpOnOutOfMemoryError), and analyse dominator trees / leak suspects in Eclipse MAT.
</details>

<details><summary>Explain Java Commands & JDK Tools in simple words.</summary>
The JDK ships with tools to compile, run, package, explore and troubleshoot Java programs. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** The JDK ships with tools to compile, run, package, explore and troubleshoot Java programs.
- **Watch out:** Skipping the basics of Java Commands & JDK Tools and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `javac -d out App.java` and finishes at `jcmd 4242 JFR.start duration=2m`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Java Commands & JDK Tools** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
jar cfe app.jar com.acme.App -C out .              # create with Main-Class
jar tf app.jar                                     # list contents
jar xf app.jar META-INF/MANIFEST.MF                # extract one file
java -jar app.jar                                  # run executable jar
java -cp "app.jar:libs/*" com.acme.App             # with dependencies (; on Windows)
```

```bash
jshell                                             # REPL
  jshell> var list = List.of(3, 1, 2)
  jshell> list.stream().sorted().toList()
  jshell> /exit
javap -c -p out/com/acme/App.class                 # bytecode
javadoc -d docs src/com/acme/*.java                # API docs
jdeps --summary app.jar                            # module/package dependencies
```

```bash
java -Xms512m -Xmx512m -jar app.jar                # fixed heap
java -XX:MaxRAMPercentage=75 -jar app.jar          # containers: % of memory limit
java -XX:+UseG1GC | -XX:+UseZGC                    # choose GC
java -Xlog:gc*:file=gc.log:time -jar app.jar       # GC logging
java -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp -jar app.jar
java -Dspring.profiles.active=prod -Duser.timezone=Asia/Kolkata -jar app.jar   # system properties
java -agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:5005 -jar app.jar   # remote debug
```

```bash
jps -lv                                  # list Java processes with main class + flags
jcmd                                     # same, and then:
jcmd <pid> help                          # all available commands
jcmd <pid> VM.version
jcmd <pid> VM.system_properties
jcmd <pid> Thread.print > threads.txt    # thread dump (deadlocks reported at the end)
jstack -l <pid>                          # thread dump (older tool)
jcmd <pid> GC.heap_info
jcmd <pid> GC.class_histogram | head -20 # which classes use the most heap
jcmd <pid> GC.heap_dump /tmp/heap.hprof  # full heap dump → Eclipse MAT / VisualVM
jmap -histo:live <pid> | head            # histogram (older tool)
jstat -gcutil <pid> 1000 10              # GC stats every second, 10 times
```

```bash
java -XX:StartFlightRecording=duration=60s,filename=rec.jfr -jar app.jar
jcmd <pid> JFR.start name=prof duration=2m filename=/tmp/prof.jfr
jcmd <pid> JFR.dump name=prof filename=/tmp/prof.jfr
jfr print --events jdk.CPULoad /tmp/prof.jfr | head
jfr summary /tmp/prof.jfr                # open in JDK Mission Control for flame graphs
```
