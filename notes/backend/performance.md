# Performance & Profiling

> **Level:** Beginner · Never guess why a backend is slow — load-test it with k6, then measure the exact bottleneck with thread dumps, heap dumps, flamegraphs, and GC logs.

## In one line

Never guess why a backend is slow — load-test it with k6, then measure the exact bottleneck with thread dumps, heap dumps, flamegraphs, and GC logs.

## Real-life analogy

A good doctor never prescribes surgery by guessing. They run a stress test (`k6`), check your pulse (`thread dump`), take an X-ray (`flamegraph`), and fix the exact blockage.

## Why it exists

- **Without it:** Engineers waste two weeks optimizing a random loop that takes 0.5% of CPU while a missing SQL index or tiny HikariCP pool causes 90% of latency.
- **With it:** You locate the exact hot line of code or blocked lock in minutes and verify the speedup with repeatable load tests.

## How it works

Each numbered step below matches one move in the animation above.

1. **k6 Load Test** → **order-api** (`ramp 500 VUs`): Load test reveals latency knee at 350 req/s.
2. **order-api** → **Profiler / Dump** (`jstack dump`): 80 threads parked waiting for HikariCP connection.
3. **Profiler / Dump** → **Fix & Retest** (`add index + retest`): SQL query drops 200ms -> 2ms; p95 falls to 42ms.

## Small example

```text
Symptom -> First tool to reach for:
High latency + LOW CPU    -> Thread dump (jstack): threads waiting on DB/HTTP/locks
High latency + HIGH CPU   -> CPU Flamegraph (async-profiler / JFR)
Growing RAM / OOMKilled   -> Heap dump (jmap + Eclipse MAT)
Periodic 1-2s freezes     -> GC logs (-Xlog:gc*)
```

**Expected output:** Picks the right diagnostic tool in 10 seconds instead of guessing blindly.

## Real project use

Before our Diwali sale, a 15-minute k6 test + JFR flamegraph revealed that JSON schema validation was recompiling a regex on every request — fixing 3 lines tripled throughput.

## Common mistakes

- Optimizing code without measuring first (premature optimization).
- Looking only at **average** latency instead of **p95 / p99** (averages hide painful slowdowns for 1 in 20 users).
- Load testing from the same laptop/machine running the server, skewing CPU measurements.

## Interview corner

<details><summary>Your Spring Boot service has 3-second latency, but CPU is only 10%. What is happening?</summary>
Threads are **blocked waiting on I/O or locks** (exhausted HikariCP DB pool, slow downstream API without timeout, or a `synchronized` lock). Take a thread dump (`jstack`) immediately.
</details>

<details><summary>Why measure p95 and p99 instead of average latency?</summary>
If 99 requests take 10 ms and 1 takes 10,000 ms, the average looks fine (~110 ms), while p99 exposes the 10-second stall.
</details>

<details><summary>What is the Golden Rule of performance engineering?</summary>
Measure → Find the #1 bottleneck → Fix one thing → Re-measure with the exact same load test.
</details>

## Quick revision

- **Low CPU + slow:** Threads are blocked on I/O, DB pool, or locks — take a `jstack` thread dump.
- **High CPU + slow:** Capture a CPU flamegraph with `async-profiler` or JFR.
- **Growing RAM / OOM:** Capture a heap dump (`jmap` / `-XX:+HeapDumpOnOutOfMemoryError`) and open in MAT.
- **Periodic freezes:** Check GC logs (`-Xlog:gc*`) for long stop-the-world pauses.
- **Tail latency:** Always track p95 and p99, never just average latency.
