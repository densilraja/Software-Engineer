# Operating Systems

> **Goal:** explain how the OS shares the CPU, memory and devices among programs, and answer the classic questions on processes vs threads, scheduling, synchronization, deadlock and virtual memory.

## 1. What an OS does
- **Process management:** create, schedule, terminate; inter-process communication.
- **Memory management:** allocation, virtual memory, protection.
- **Storage / file systems**, **device I/O** via drivers and interrupts.
- **Security and isolation** between users and processes.

**Kernel mode vs user mode:** user programs can't touch hardware directly. They make **system calls** (`read`, `write`, `fork`, `mmap`), which trap into the kernel. Kernel types: monolithic (Linux), microkernel (QNX, seL4), hybrid (Windows, macOS).

## 2. Processes and threads
| | Process | Thread |
|---|---|---|
| Memory | Own address space | Shares process memory (heap, globals, files) |
| Has its own | PCB, page table, file descriptors | Stack, registers, program counter |
| Creation cost | High (`fork`) | Low |
| Context switch | Expensive (switch address space, TLB flush) | Cheaper |
| Crash impact | Isolated | Can take down the whole process |
| Communication | IPC: pipes, sockets, shared memory, message queues | Shared variables (needs synchronization) |

**PCB (Process Control Block):** PID, state, registers, program counter, memory maps, open files, scheduling info.

### Process states
`New → Ready → Running → (Waiting ↔ Ready) → Terminated`. Running → Ready happens on **preemption** (time slice ends); Running → Waiting on blocking I/O; Waiting → Ready when the I/O interrupt arrives.

- **Zombie:** exited, but parent hasn't called `wait()` to read the exit status.
- **Orphan:** parent died first; adopted by `init`/`systemd`.

### `fork` and `exec`
```c
pid_t pid = fork();          // child gets a copy (copy-on-write) of the parent
if (pid == 0) {
    execlp("ls", "ls", "-l", NULL);   // replace child image with a new program
} else {
    waitpid(pid, &status, 0); // parent reaps the child, no zombie
}
```

### Context switch
Save registers/PC of the current process into its PCB, pick the next one, restore its state, switch page tables. It's pure overhead, so schedulers try to balance responsiveness and switch cost.

## 3. CPU scheduling
**Metrics:** CPU utilisation, throughput, turnaround time (completion − arrival), waiting time (turnaround − burst), response time.

| Algorithm | Preemptive? | Notes |
|---|---|---|
| FCFS | No | Simple; **convoy effect** (short jobs wait behind long ones) |
| SJF / SRTF | No / Yes | Optimal average waiting time; needs burst prediction; starvation |
| Priority | Either | Starvation → fix with **aging** |
| Round Robin | Yes | Time quantum q; good response; q too small = too many switches |
| Multilevel (feedback) queue | Yes | Separate queues (interactive vs batch); jobs move between queues |
| CFS (Linux) | Yes | Red-black tree ordered by virtual runtime; picks the task that has run least |

### Worked example: Round Robin, q = 2
| Process | Arrival | Burst |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |

Gantt: `P1(0-2) P2(2-4) P3(4-5) P1(5-7) P2(7-8) P1(8-9)`.
Completion: P1=9, P2=8, P3=5 → Turnaround: 9, 7, 3 → Waiting: 4, 4, 2 → avg waiting = 3.33.

## 4. Synchronization
**Race condition:** the result depends on the interleaving of threads touching shared data. The code that touches it is the **critical section**, which needs:
1. **Mutual exclusion**, 2. **Progress**, 3. **Bounded waiting**.

| Primitive | What it is |
|---|---|
| Mutex | Lock with ownership; only the holder can unlock |
| Semaphore | Integer counter with `wait()`/P and `signal()`/V. Binary (0/1) or counting (N resources) |
| Spinlock | Busy-waits; fine for very short sections on multi-core |
| Monitor / condition variable | Lock + `wait`/`notify` (Java `synchronized` + `wait/notify`) |
| Atomic ops | Hardware CAS / test-and-set, basis of lock-free structures |

### Producer–consumer with semaphores
```text
empty = N, full = 0, mutex = 1
producer:  wait(empty); wait(mutex); put(item); signal(mutex); signal(full)
consumer:  wait(full);  wait(mutex); take();    signal(mutex); signal(empty)
```
Classic problems: producer–consumer (bounded buffer), readers–writers, dining philosophers.

## 5. Deadlock
**Four necessary conditions (Coffman):** mutual exclusion, hold and wait, no preemption, circular wait. Break any one to prevent deadlock.

| Strategy | How |
|---|---|
| Prevention | Break a condition, e.g. **order all locks globally** (no circular wait) or request everything at once |
| Avoidance | **Banker's algorithm**: only grant a request if the system stays in a safe state |
| Detection + recovery | Build a wait-for graph, find cycles, kill/rollback a victim |
| Ignore | Ostrich algorithm (most general-purpose OSes) |

**Starvation** ≠ deadlock: a process waits indefinitely while others progress (fix with aging). **Livelock:** processes keep changing state in response to each other without progress.

## 6. Memory management
- **Logical (virtual) vs physical addresses.** The **MMU** translates on every access.
- Contiguous allocation → **external fragmentation**; fixed partitions → **internal fragmentation**.

### Paging
Virtual memory is split into fixed **pages** (usually 4 KB), physical memory into **frames**. A per-process **page table** maps page → frame.
- Address = page number + offset. With 4 KB pages, the low 12 bits are the offset.
- **TLB:** a small, fast cache of recent translations. Hit ratio matters a lot.
- Multi-level page tables (4–5 levels on x86-64) save memory for sparse address spaces.
- **Segmentation:** variable-size logical segments (code, stack, heap); modern x86-64 mostly uses paging.

### Virtual memory and demand paging
Pages are loaded only when touched. Accessing a page not in RAM causes a **page fault**: the kernel loads it from disk (or zero-fills it), possibly evicting another page.

| Replacement | Idea |
|---|---|
| FIFO | Evict oldest; suffers **Belady's anomaly** (more frames can mean more faults) |
| Optimal | Evict the page used furthest in the future; theoretical benchmark |
| LRU | Evict least recently used; good in practice, costly to implement exactly |
| Clock (second chance) | Approximates LRU with a reference bit |

**Thrashing:** the working sets of running processes don't fit in RAM, so the system spends its time paging. Fix: reduce multiprogramming, add RAM, working-set model.

**Copy-on-write:** after `fork`, parent and child share pages read-only; a page is copied only when someone writes.

## 7. File systems and I/O
- **inode** stores metadata and block pointers; a directory maps names → inode numbers. Hard link = another name for the same inode; symlink = a file containing a path.
- Allocation: contiguous, linked, indexed. Journaling (ext4, NTFS) writes intent to a log first for crash consistency.
- I/O methods: polling, **interrupts**, **DMA** (device copies to memory without CPU).
- Disk scheduling: FCFS, SSTF, SCAN (elevator), C-SCAN, LOOK. SSDs make seek-based scheduling mostly irrelevant.

## 8. Real-world workflow (matches the animation)
Your Java server calls `read()` on a socket → the thread moves Running → Waiting → the scheduler runs another thread → the NIC raises an interrupt when data arrives → the thread becomes Ready → later Running again. Meanwhile every memory access goes through the MMU/TLB; a cold page triggers a page fault that the kernel resolves before resuming the instruction.

## 9. Interview questions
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
<details><summary>Why are threads cheaper to switch than processes?</summary>
Same address space, so no page table switch and fewer TLB/cache flushes.
</details>
<details><summary>What happens on a system call?</summary>
User code puts arguments in registers and executes a trap instruction (syscall). The CPU switches to kernel mode, jumps to the handler, does the work, then returns to user mode.
</details>

## Resources
- *Operating System Concepts* (Silberschatz), *OSTEP* (free online: ostep.org)
