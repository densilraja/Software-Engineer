# GC Logs & Tuning (G1GC vs ZGC)

> **Level:** Advanced · Enable lightweight GC logging in production, size your container heap with `MaxRAMPercentage`, and pick G1GC (default) or Generational ZGC (sub-ms pauses).

## In one line

Enable lightweight GC logging in production, size your container heap with `MaxRAMPercentage`, and pick G1GC (default) or Generational ZGC (sub-ms pauses).

## Real-life analogy

G1GC is like a cleaning crew that pauses the café for 20 ms every few minutes to sweep the busiest section. ZGC cleans silently *while* customers keep drinking chai (<1 ms pause).

## Why it exists

- **Without it:** Default `-Xmx` miscalculates container RAM or a mis-tuned heap triggers 2-second stop-the-world GC pauses right during checkout.
- **With it:** Clean GC flags keep p99 pauses under 20 ms on G1GC (or <1 ms on ZGC) and prevent container OOMKills.

## How it works

Each numbered step below matches one move in the animation above.

1. **Live Requests** → **G1GC** (`default GC`): G1GC collects young regions with brief ~15ms pauses.
2. **Live Requests** → **Gen ZGC** (`-XX:+UseZGC`): ZGC compacts concurrently while app threads keep running.
3. **Gen ZGC** → **p99 Latency** (`smooth p99`): Zero checkout spikes even on large heaps.

## Small example

```bash
# Recommended Java 21 container flags (G1GC default + lightweight GC logs)
java -XX:MaxRAMPercentage=75.0 \
     -XX:+UseG1GC -XX:MaxGCPauseMillis=100 \
     -Xlog:gc*:stdout:time,uptime,level,tags \
     -jar order-api.jar

# For ultra-low p99 latency (<1ms pauses) on Java 21+:
# Java 21: add -XX:+ZGenerational. From Java 23 ZGC is generational by default and the flag is obsolete.
java -XX:MaxRAMPercentage=75.0 -XX:+UseZGC -jar order-api.jar
```

**Expected output:** Logs concise lines like `Pause Young (Normal) 142M->28M(512M) 6.4ms` so you can verify pause duration and allocation rate.

## Real project use

Switching our high-throughput bidding gateway on Java 21 from G1GC to Generational ZGC dropped p99.9 latency spikes from 180 ms down to 4 ms.

## Common mistakes

- Setting `-XX:MaxRAMPercentage=95` in a container — remember the JVM also needs **non-heap** RAM (Metaspace, thread stacks, direct buffers, code cache)! Stick to 70–75%.
- Copying 15 cryptic Java 8 GC flags onto Java 21 — modern G1GC and ZGC self-tune far better with just 2–3 flags.
- Tuning GC flags before fixing obvious object-allocation leaks in application code.

## Interview corner

<details><summary>Why use `-XX:MaxRAMPercentage=75.0` instead of hardcoded `-Xmx` in Docker/Kubernetes?</summary>
It automatically scales the heap when you change the container's `limits.memory` in K8s YAML, while reserving 25% for Metaspace, thread stacks, and OS buffers.
</details>

<details><summary>When should you pick G1GC vs Generational ZGC?</summary>
G1GC is the best default (great balance of throughput, RAM, and ~10–50ms pauses). Pick Generational ZGC (Java 21+) when strict p99 latency (<1ms pauses) matters more than slightly higher CPU/RAM overhead.
</details>

<details><summary>What is a Stop-The-World (STW) pause?</summary>
A brief moment when the JVM pauses all application threads so the collector can safely mark or move objects.
</details>

## Quick revision

- **MaxRAMPercentage=75:** Reserves 25% of container RAM for Metaspace, stacks, and native buffers.
- **G1GC:** Default collector — best balanced choice for most Spring Boot microservices.
- **Generational ZGC (Java 21+):** Sub-millisecond pauses even on multi-gigabyte heaps.
- **GC logging:** `-Xlog:gc*:stdout:time,uptime` has negligible overhead and exposes pause spikes.
- **Fix allocations first:** Lowering garbage creation beats tweaking 10 GC flags.
