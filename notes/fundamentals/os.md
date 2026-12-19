# Operating Systems

> **Level:** Beginner · explain how the OS shares the CPU, memory and devices among programs, and answer the classic questions on processes vs threads, scheduling, synchronization, deadlock and…

## In one line

explain how the OS shares the CPU, memory and devices among programs, and answer the classic questions on processes vs threads, scheduling, synchronization, deadlock and…

## Real-life analogy

An Operating System is like the traffic police and manager of a busy mall. It decides which app gets CPU time, which gets RAM, and stops one bad app from crashing the others.

## Why it exists

- **Without it:** Without **Operating Systems**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** explain how the OS shares the CPU, memory and devices among programs, and answer the classic questions on processes vs threads, scheduling, synchronization, deadlock and…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Process states**

1. **New** → **Ready queue** (`admitted`): The OS creates a PCB (PID, registers, memory map, open files) and puts the process in the ready queue.
2. **Ready queue** → **Scheduler** (`pick next`): The short-term scheduler chooses which ready process gets the CPU.
3. **Scheduler** → **CPU** (`dispatch`): Context switch: save the old PCB's registers, load the new one, switch the address space.
4. **CPU** (`time slice expires`): A timer interrupt fires after the quantum, which makes the scheduling preemptive.
5. **CPU** → **Ready queue** (`preempted`): Running → Ready.
6. **Ready queue** → **CPU** (`dispatched again`): Later it gets the CPU back.
7. **CPU** → **Waiting** (`read(fd)`): The process issues a blocking system call.
8. **Waiting** → **Disk / device** (`DMA request`): The driver programs the device.
9. **Disk / device** → **Ready queue** (`I/O interrupt`): Completion raises an interrupt and the process moves Waiting → Ready (not straight to Running).
10. **Ready queue** → **CPU** (`run`): Scheduled again.
11. **CPU** → **Terminated** (`exit(0)`): The process exits and stays a zombie until the parent calls wait() to read its exit status.

**Page fault**

12. **CPU** → **MMU + TLB** (`load 0x7ff3a010`): The CPU only sees virtual addresses.
13. **MMU + TLB** (`TLB miss`): The TLB is a small cache of recent translations.
14. **MMU + TLB** → **Page table** (`lookup page 0x7ff3a`): Page table entry has valid bit = 0: the page is not in RAM.
15. **Page table** → **CPU** (`page fault trap`): The hardware raises a page fault and the kernel's handler takes over; the process is blocked.
16. **Swap** → **RAM** (`read page in`): The kernel finds a free frame (evicting a victim with LRU-like replacement if needed) and reads the page from disk.
17. **RAM** → **Page table** (`frame 0x1A3, valid=1`): The page table is updated with the frame number.
18. **Page table** → **MMU + TLB** (`update TLB`): The instruction is restarted and the translation is now cached.
19. **MMU + TLB** → **CPU** (`data`): The load completes.

## Small example

```c
pid_t pid = fork();          // child gets a copy (copy-on-write) of the parent
if (pid == 0) {
    execlp("ls", "ls", "-l", NULL);   // replace child image with a new program
} else {
    waitpid(pid, &status, 0); // parent reaps the child, no zombie
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Operating Systems.

## Hands-on: more code and commands

### 4. Synchronization

**Race condition:** the result depends on the interleaving of threads touching shared data. The code that touches it is the **critical section**, which needs:
1. **Mutual exclusion**, 2. **Progress**, 3. **Bounded waiting**.

| Primitive | What it is |
|---|---|
| Mutex | Lock with ownership; only the holder can unlock |
| Semaphore | Integer counter with `wait()`/P and `signal()`/V. Binary (0/1) or counting (N resources) |
| Spinlock | Busy-waits; fine for very short sections on multi-core |
| Monitor / condition variable | Lock + `wait`/`notify` (Java `synchronized` + `wait/notify`) |
| Atomic ops | Hardware CAS / test-and-set, basis of lock-free structures |

#### Producer–consumer with semaphores
```text
empty = N, full = 0, mutex = 1
producer:  wait(empty); wait(mutex); put(item); signal(mutex); signal(full)
consumer:  wait(full);  wait(mutex); take();    signal(mutex); signal(empty)
```
Classic problems: producer–consumer (bounded buffer), readers–writers, dining philosophers.

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- I/O methods: polling, **interrupts**, **DMA** (device copies to memory without CPU).
- Skipping the basics of **Operating Systems** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Operating Systems** locally.

## Interview corner

<details><summary>Process vs thread?</summary>
Processes have separate address spaces (isolation, heavier); threads share their process's memory (cheap, but need synchronization).
</details>

<details><summary>Mutex vs semaphore?</summary>
A mutex is a lock owned by one thread. A counting semaphore lets up to N threads in and has no ownership; a binary semaphore is similar to a mutex but can be signalled by another thread.
</details>

<details><summary>What is a page fault, and is it an error?</summary>
A trap when a referenced page isn't in RAM. Usually normal (demand paging). It's an error only if the address is invalid (segmentation fault).
</details>

<details><summary>How do you prevent deadlock in practice?</summary>
Acquire locks in a consistent global order, use timeouts (tryLock), keep critical sections small and avoid holding locks while calling external code.
</details>

<details><summary>What is thrashing?</summary>
Excessive paging because the active working sets exceed physical memory, so CPU utilisation collapses.
</details>

## Quick revision

- **What it is:** explain how the OS shares the CPU, memory and devices among programs, and answer the classic questions on processes vs threads, scheduling, synchronization, deadlock and…
- **Process management:** create, schedule, terminate; inter-process communication.
- **Memory management:** allocation, virtual memory, protection.
- **Storage / file systems**, **device I/O** via drivers and interrupts.
- **Security and isolation** between users and processes.

<details><summary>Quick comparison table (extra reference)</summary>

| | Process | Thread |
|---|---|---|
| Memory | Own address space | Shares process memory (heap, globals, files) |
| Has its own | PCB, page table, file descriptors | Stack, registers, program counter |
| Creation cost | High (`fork`) | Low |
| Context switch | Expensive (switch address space, TLB flush) | Cheaper |
| Crash impact | Isolated | Can take down the whole process |
| Communication | IPC: pipes, sockets, shared memory, message queues | Shared variables (needs synchronization) |

</details>
