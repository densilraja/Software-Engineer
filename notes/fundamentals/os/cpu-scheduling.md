# CPU Scheduling

> The **scheduler** picks which ready process/thread runs next on each CPU. Goals conflict: high **throughput**, low **waiting/response time**, **fairness**, and meeting priorities.

## Metrics
| Metric | Definition |
|---|---|
| Turnaround time | Completion − arrival |
| Waiting time | Turnaround − burst time |
| Response time | First run − arrival |
| Throughput | Jobs finished per unit time |
| CPU utilisation | % time CPU busy |

## Algorithms
| Algorithm | Preemptive? | Idea | Pros / cons |
|---|---|---|---|
| **FCFS** | No | Run in arrival order | Simple; **convoy effect** behind long jobs |
| **SJF** | No | Shortest burst first | Optimal avg waiting time; needs burst estimates; starvation |
| **SRTF** | Yes | Shortest remaining time | Better response; more switches |
| **Priority** | Either | Highest priority first | Starvation → fix with **aging** |
| **Round Robin** | Yes | Each gets a **time quantum** in turn | Fair, good response; quantum too small = overhead, too big = FCFS |
| **MLFQ** | Yes | Multiple queues; demote CPU hogs, keep interactive tasks high | Adapts without knowing burst times |

## Worked example (Round Robin, quantum 4)
| Process | Arrival | Burst |
|---|---|---|
| P1 | 0 | 10 |
| P2 | 0 | 4 |
| P3 | 0 | 6 |

```text
| P1 0-4 | P2 4-8 | P3 8-12 | P1 12-16 | P3 16-18 | P1 18-20 |
Completion: P1=20, P2=8, P3=18
Waiting:    P1=10, P2=4, P3=12   → average 8.67
```
With SJF (non-preemptive): order P2, P3, P1 → waiting 0, 4, 10 → average 4.67.

## Real schedulers
- **Linux CFS** (until 6.6) kept a red-black tree ordered by *virtual runtime*: the task that has run least runs next. Linux 6.6+ uses **EEVDF**, a refinement with latency awareness.
- Real-time classes (`SCHED_FIFO`, `SCHED_RR`) above normal tasks.
- `nice` values adjust weight; multi-core adds per-CPU run queues and load balancing.

## Real-world view
Latency-sensitive services pin threads or use priority classes; container CPU limits (cgroups CFS quota) can throttle JVMs, which shows up as latency spikes.

## Interview questions
<details><summary>Why can SJF starve processes?</summary>Long jobs may wait forever if short jobs keep arriving. Aging raises priority over time.</details>
<details><summary>How do you choose a Round Robin quantum?</summary>Large enough that most interactive bursts finish within one quantum and switching overhead is small (typically 10–100 ms), small enough for good response.</details>
<details><summary>Preemptive vs non-preemptive?</summary>Preemptive schedulers can interrupt a running task (timer interrupt); non-preemptive ones wait until it blocks or finishes.</details>

## Quick recap
- FCFS simple, SJF optimal waiting, RR fair, priority needs aging.
- MLFQ approximates SJF without knowing burst times.
- Linux uses fair-share virtual-runtime scheduling.
