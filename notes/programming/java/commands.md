# Java Commands & JDK Tools

> The JDK ships with tools to compile, run, package, explore and troubleshoot Java programs. You'll use the first group daily and the second group when production misbehaves.

## Compile & run
```bash
java -version && javac -version
javac -d out src/com/acme/App.java                 # compile into out/
javac -d out $(find src -name "*.java")            # compile a whole tree
java -cp out com.acme.App arg1 arg2                # run (classpath + main class)
java App.java                                      # Java 11+: run a single source file directly
java --enable-preview --source 21 App.java         # preview features
```

## JARs
```bash
jar cfe app.jar com.acme.App -C out .              # create with Main-Class
jar tf app.jar                                     # list contents
jar xf app.jar META-INF/MANIFEST.MF                # extract one file
java -jar app.jar                                  # run executable jar
java -cp "app.jar:libs/*" com.acme.App             # with dependencies (; on Windows)
```

## Explore
```bash
jshell                                             # REPL
  jshell> var list = List.of(3, 1, 2)
  jshell> list.stream().sorted().toList()
  jshell> /exit
javap -c -p out/com/acme/App.class                 # bytecode
javadoc -d docs src/com/acme/*.java                # API docs
jdeps --summary app.jar                            # module/package dependencies
```

## Common JVM options
```bash
java -Xms512m -Xmx512m -jar app.jar                # fixed heap
java -XX:MaxRAMPercentage=75 -jar app.jar          # containers: % of memory limit
java -XX:+UseG1GC | -XX:+UseZGC                    # choose GC
java -Xlog:gc*:file=gc.log:time -jar app.jar       # GC logging
java -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp -jar app.jar
java -Dspring.profiles.active=prod -Duser.timezone=Asia/Kolkata -jar app.jar   # system properties
java -agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:5005 -jar app.jar   # remote debug
```

## Troubleshooting a running JVM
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

## Java Flight Recorder (low-overhead profiling)
```bash
java -XX:StartFlightRecording=duration=60s,filename=rec.jfr -jar app.jar
jcmd <pid> JFR.start name=prof duration=2m filename=/tmp/prof.jfr
jcmd <pid> JFR.dump name=prof filename=/tmp/prof.jfr
jfr print --events jdk.CPULoad /tmp/prof.jfr | head
jfr summary /tmp/prof.jfr                # open in JDK Mission Control for flame graphs
```

## Diagnosing typical problems
| Symptom | Commands |
|---|---|
| High CPU | `top -H -p <pid>` → hot thread id → hex → find it in `jcmd <pid> Thread.print`; JFR |
| App hangs | 2–3 thread dumps 5s apart; look for BLOCKED threads and "Found one Java-level deadlock" |
| Memory grows / OOM | `GC.class_histogram`, heap dump + MAT "Leak Suspects", GC log |
| Slow startup | `-Xlog:class+load`, JFR, Spring Boot startup actuator |

## Interview questions
<details><summary>How do you take a thread dump and what do you look for?</summary>jcmd &lt;pid&gt; Thread.print (or jstack). Look for many threads BLOCKED on the same lock, deadlock reports, threads stuck in I/O, and thread pool exhaustion.</details>
<details><summary>How do you investigate a memory leak?</summary>Watch GC logs or metrics for old-gen growth after full GCs, take a heap dump (jcmd GC.heap_dump or HeapDumpOnOutOfMemoryError), and analyse dominator trees / leak suspects in Eclipse MAT.</details>

## Quick recap
javac/java/jar/jshell to build and run; -Xmx/-XX flags to tune; jps → jcmd (Thread.print, GC.heap_dump, GC.class_histogram, JFR) to troubleshoot.
