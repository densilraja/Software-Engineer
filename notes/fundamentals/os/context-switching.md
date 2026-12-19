# Context Switching

> **Level:** Intermediate · A context switch is when the CPU stops running one thread and starts another: the kernel saves the current thread's CPU state and restores the next one's.

## In one line

A context switch is when the CPU stops running one thread and starts another: the kernel saves the current thread's CPU state and restores the next one's.

## Real-life analogy

Think of the OS like a station master at a busy railway junction, keeping every train (process) on its track without collisions.

## Why it exists

- **Without it:** Without **Context Switching**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A context switch is when the CPU stops running one thread and starts another: the kernel saves the current thread's CPU state and restores the next one's.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Switch**

1. **Timer** → **Kernel** (`IRQ: slice expired`): The hardware timer interrupts A; the CPU jumps into kernel mode.
2. **Thread A** → **TCB A** (`save PC, SP, registers`): A's CPU state is stored so it can resume later exactly where it stopped.
3. **Kernel** → **Scheduler** (`who runs next?`): The scheduler picks B from the ready queue.
4. **TCB B** → **Kernel** (`load B's registers`): If B belonged to another process, the page table register would also change (TLB flush).
5. **Kernel** → **Thread B** (`return to user mode at 0x90`): B continues.

**Voluntary switch**

6. **Thread B** → **Kernel** (`read(socket) → no data`): B makes a blocking system call.
7. **Thread B** (`state: waiting`): B can't continue, so it gives up the CPU voluntarily.
8. **Kernel** → **TCB B** (`save B`): Same save procedure.
9. **TCB A** → **Kernel** (`restore A`): A runs again until the data for B arrives (interrupt → B ready).

## Small example

```bash
vmstat 1          # "cs" column = context switches per second
pidstat -w 1      # voluntary (cswch/s) vs involuntary (nvcswch/s) per process
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### What gets saved and restored

```text
CPU registers, program counter, stack pointer, flags
(for a different process also) page table base register (CR3) → TLB entries invalid
FPU/SIMD state (lazily)
```
Saved into the thread's kernel structure (part of the PCB/TCB).

### Steps

```text
1. Interrupt or syscall enters kernel mode
2. Save registers of thread A into its TCB
3. Scheduler chooses thread B
4. If B is in another process: switch address space (load page table)
5. Restore B's registers, return to user mode at B's PC
```

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- Avoid lock contention; CPU pinning for latency-critical threads.
- Skipping the basics of **Context Switching** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Context Switching** locally.

## Interview corner

<details><summary>Why is a process switch more expensive than a thread switch?</summary>
It also changes the address space, invalidating TLB entries and hurting caches.
</details>

<details><summary>Mode switch vs context switch?</summary>
A mode switch moves between user and kernel mode in the same thread (e.g. a syscall); a context switch changes which thread runs.
</details>

<details><summary>How do virtual threads help?</summary>
Blocking a virtual thread unmounts it from its carrier in user space; the OS thread keeps running other virtual threads, avoiding kernel context switches.
</details>

## Quick revision

- **What it is:** A context switch is when the CPU stops running one thread and starts another: the kernel saves the current thread's CPU state and restores the next one's.
- Save state of A, pick B, restore B.
- Costs: direct CPU work + cache/TLB pollution.
- Measure with vmstat/pidstat; reduce threads and blocking.
- **Timer interrupt**: time slice used up (preemption).

<details><summary>Quick comparison table (extra reference)</summary>

| Direct | Indirect |
|---|---|
| Saving/restoring registers (~1–5 µs total with kernel entry) | **Cache and TLB misses** after switching |
| Scheduler code | Pipeline flushes, branch predictor state lost |

</details>
