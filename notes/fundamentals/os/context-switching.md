# Context Switching

> A **context switch** is when the CPU stops running one thread and starts another: the kernel **saves** the current thread's CPU state and **restores** the next one's. It enables multitasking but costs time and cache warmth.

## What triggers a switch
- **Timer interrupt**: time slice used up (preemption).
- **Blocking**: thread waits for I/O, a lock, `sleep`.
- **Higher-priority** thread becomes ready.
- Voluntary yield.

## What gets saved and restored
```text
CPU registers, program counter, stack pointer, flags
(for a different process also) page table base register (CR3) → TLB entries invalid
FPU/SIMD state (lazily)
```
Saved into the thread's kernel structure (part of the PCB/TCB).

## Steps
```text
1. Interrupt or syscall enters kernel mode
2. Save registers of thread A into its TCB
3. Scheduler chooses thread B
4. If B is in another process: switch address space (load page table)
5. Restore B's registers, return to user mode at B's PC
```

## Cost
| Direct | Indirect |
|---|---|
| Saving/restoring registers (~1–5 µs total with kernel entry) | **Cache and TLB misses** after switching |
| Scheduler code | Pipeline flushes, branch predictor state lost |

Thread switch within the same process is cheaper than a process switch (no address space change).

## Seeing it
```bash
vmstat 1          # "cs" column = context switches per second
pidstat -w 1      # voluntary (cswch/s) vs involuntary (nvcswch/s) per process
```
Many **voluntary** switches → lots of blocking (I/O, locks). Many **involuntary** → CPU contention.

## Reducing switches
- Fewer threads than thousands of busy ones; size thread pools to cores for CPU-bound work.
- Non-blocking I/O / event loops, or **virtual threads** (switches happen in user space on carrier threads).
- Avoid lock contention; CPU pinning for latency-critical threads.

## Real-world view
A service with 2,000 platform threads on 8 cores spends noticeable CPU on switching and cache misses. Moving I/O-bound work to virtual threads or async clients reduces kernel switches dramatically.

## Interview questions
<details><summary>Why is a process switch more expensive than a thread switch?</summary>It also changes the address space, invalidating TLB entries and hurting caches.</details>
<details><summary>Mode switch vs context switch?</summary>A mode switch moves between user and kernel mode in the same thread (e.g. a syscall); a context switch changes which thread runs.</details>
<details><summary>How do virtual threads help?</summary>Blocking a virtual thread unmounts it from its carrier in user space; the OS thread keeps running other virtual threads, avoiding kernel context switches.</details>

## Quick recap
- Save state of A, pick B, restore B.
- Costs: direct CPU work + cache/TLB pollution.
- Measure with vmstat/pidstat; reduce threads and blocking.
