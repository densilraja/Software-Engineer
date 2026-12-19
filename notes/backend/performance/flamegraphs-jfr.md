# CPU Flamegraphs (async-profiler & JFR)

> **Level:** Advanced · Record a 30-second production CPU profile at under 1% overhead using async-profiler or Java Flight Recorder (JFR) and spot hot methods instantly on a Flamegraph.

## In one line

Record a 30-second production CPU profile at under 1% overhead using async-profiler or Java Flight Recorder (JFR) and spot hot methods instantly on a Flamegraph.

## Real-life analogy

A Flamegraph is a stack of bars where **wider = more CPU time**. You don't read 10,000 lines of logs — you just look for the widest flat plateau at the top.

## Why it exists

- **Without it:** CPU sits at 95% on 8 pods and engineers argue in Slack about whether JSON parsing, encryption, or Spring AOP is to blame.
- **With it:** One 30-second Flamegraph shows `Pattern.compile()` eating 62% of CPU — fixed in 5 minutes.

## How it works

Each numbered step below matches one move in the animation above.

1. **search-pod** → **async-profiler** (`asprof -d 30`): Samples stack traces at <1% overhead without stopping traffic.
2. **async-profiler** → **flame.html** (`render HTML`): Pattern.compile() spans 62% of the Flamegraph width!
3. **flame.html** → **Precompile Regex** (`static final Pattern`): Moving regex to a static constant cuts CPU from 94% to 28%.

## Small example

```bash
# 1. Built into every modern JDK: 30s Java Flight Recorder capture (zero extra install!)
jcmd <pid> JFR.start name=cpu duration=30s filename=/tmp/cpu.jfr settings=profile
# 2. Or async-profiler directly to an interactive HTML Flamegraph
asprof -d 30 -f /tmp/flame.html <pid>
```

**Expected output:** Produces `/tmp/flame.html` (open in browser) or `/tmp/cpu.jfr` (open in JDK Mission Control) showing exact method widths.

## Real project use

We ran `asprof -d 30 -e alloc` on our search API and discovered excessive temporary `String` allocations inside a hot loop; fixing it cut GC pauses by 65%.

## Common mistakes

- Thinking higher bars mean slower code — **width** is total time/samples, **height** is just call-stack depth!
- Profiling only CPU when the bottleneck is actually wall-clock I/O (`-e wall`) or allocations (`-e alloc`).
- Running heavy instrumentation profilers in production instead of low-overhead sampling profilers (JFR / async-profiler).

## Interview corner

<details><summary>How do you read a Flamegraph?</summary>
Y-axis is stack depth (callers below, callees above). X-axis is alphabetical/grouped (NOT time). **Width** is the % of samples — look for wide plateaus near the top.
</details>

<details><summary>Why is async-profiler often preferred over traditional Java profilers?</summary>
It avoids JVM safepoint bias (using Linux `perf_events` + `AsyncGetCallTrace`), has <1–2% overhead, and profiles CPU, allocations, and locks safely in production.
</details>

<details><summary>What is Java Flight Recorder (JFR)?</summary>
A low-overhead (<1%) continuous profiler built straight into the JDK that records CPU, allocations, GC, locks, and I/O into `.jfr` files.
</details>

## Quick revision

- **Width = cost:** On a Flamegraph, wide top plateaus are the methods burning the most CPU.
- **Height = stack depth:** Tall skinny towers are normal deep call stacks, not bottlenecks.
- **JFR built-in:** `jcmd <pid> JFR.start duration=30s filename=cpu.jfr` needs zero extra agents.
- **async-profiler:** Safe in production (<1–2% overhead) for CPU, allocation (`-e alloc`), and wall-clock (`-e wall`).
- **Continuous profiling:** Tools like Pyroscope/Grafana keep always-on flamegraphs across deployments.
