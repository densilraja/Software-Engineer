# CPU Scheduling

> **Level:** Beginner · The scheduler picks which ready process/thread runs next on each CPU.

## In one line

The scheduler picks which ready process/thread runs next on each CPU.

## Real-life analogy

CPU scheduling is like a doctor's clinic receptionist. Round Robin gives every patient 5 minutes; priority scheduling lets the emergency case go first.

## Why it exists

- **Without it:** Without **CPU Scheduling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The scheduler picks which ready process/thread runs next on each CPU.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Round Robin**

1. **P1** → **Ready queue** (`arrive t=0`): All three arrive at time 0 in order P1, P2, P3.
2. **Ready queue** → **Scheduler** (`pick head: P1`): The scheduler takes the head of the queue.
3. **Scheduler** → **CPU** (`P1 runs 0–4`): A timer interrupt fires after the 4 ms quantum.
4. **CPU** → **Ready queue** (`P1 preempted (6 left)`): P1 goes to the back of the queue.
5. **Scheduler** → **CPU** (`P2 runs 4–8`): P2 needs exactly 4 ms.
6. **CPU** → **Finished** (`P2 done at 8`): P2 finishes within its first quantum.
7. **Scheduler** → **CPU** (`P3 8–12, P1 12–16`): Each takes turns.
8. **CPU** → **Finished** (`P3 at 18, P1 at 20`): Average waiting = (10+4+12)/3 ≈ 8.67 ms.

**FCFS convoy**

9. **Ready queue** → **CPU** (`P1 runs 0–10`): Non-preemptive FCFS: the long job runs to completion.
10. **Ready queue** (`P2, P3 wait 10 ms`): Short jobs are stuck behind the long one: the convoy effect.
11. **CPU** → **Finished** (`P1 10, P2 14, P3 20`): Average waiting = (0+10+14)/3 = 8 ms, but P2's response time is 10 ms instead of 4.

## Small example

```text
| P1 0-4 | P2 4-8 | P3 8-12 | P1 12-16 | P3 16-18 | P1 18-20 |
Completion: P1=20, P2=8, P3=18
Waiting:    P1=10, P2=4, P3=12   → average 8.67
```

**Expected output:** Runs cleanly and confirms the expected behaviour for CPU Scheduling.

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- MLFQ approximates SJF without knowing burst times.
- Skipping the basics of **CPU Scheduling** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **CPU Scheduling** locally.

## Interview corner

<details><summary>Why can SJF starve processes?</summary>
Long jobs may wait forever if short jobs keep arriving. Aging raises priority over time.
</details>

<details><summary>How do you choose a Round Robin quantum?</summary>
Large enough that most interactive bursts finish within one quantum and switching overhead is small (typically 10–100 ms), small enough for good response.
</details>

<details><summary>Preemptive vs non-preemptive?</summary>
Preemptive schedulers can interrupt a running task (timer interrupt); non-preemptive ones wait until it blocks or finishes.
</details>

## Quick revision

- **What it is:** The scheduler picks which ready process/thread runs next on each CPU.
- FCFS simple, SJF optimal waiting, RR fair, priority needs aging.
- MLFQ approximates SJF without knowing burst times.
- Linux uses fair-share virtual-runtime scheduling.
- **Linux CFS** (until 6.6) kept a red-black tree ordered by *virtual runtime*: the task that has run least runs next. Linux 6.6+ uses **EEVDF**, a refinement with latency awareness.

<details><summary>Quick comparison table (extra reference)</summary>

| Metric | Definition |
|---|---|
| Turnaround time | Completion − arrival |
| Waiting time | Turnaround − burst time |
| Response time | First run − arrival |
| Throughput | Jobs finished per unit time |
| CPU utilisation | % time CPU busy |

</details>
