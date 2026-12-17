# Processes & Threads

> A **process** is a running program with its own address space and resources. A **thread** is a unit of execution inside a process; threads share the process's memory but each has its own stack, registers and program counter.

## Process vs thread
| | Process | Thread |
|---|---|---|
| Memory | Own address space | Shares heap, code, globals with siblings |
| Own | PID, page table, file descriptors | Stack, registers, PC, thread id |
| Creation cost | High (`fork` copies page tables) | Low |
| Communication | IPC: pipes, sockets, shared memory | Shared variables (needs locks) |
| Crash impact | Isolated | Can take down the whole process |

## Process memory layout
```text
high  ┌──────────────┐
      │ stack ↓      │  local variables, call frames (one per thread)
      │              │
      │ heap ↑       │  malloc / new
      │ BSS, data    │  globals
low   │ text (code)  │
      └──────────────┘
```

## Process states
```text
new → ready ⇄ running → terminated
         ↑       ↓
         └─ waiting (blocked on I/O)
```
The kernel tracks each process in a **PCB** (Process Control Block): PID, state, registers, PC, memory info, open files, scheduling priority.

## Creating processes (Unix)
```c
pid_t pid = fork();            // duplicate the current process (copy-on-write)
if (pid == 0) {
    execlp("ls", "ls", "-l", NULL);   // child replaces itself with a new program
} else {
    waitpid(pid, NULL, 0);     // parent waits; otherwise child becomes a zombie
}
```
- **Zombie**: finished child whose parent hasn't called `wait`.
- **Orphan**: child whose parent died; adopted by `init`/`systemd`.

## Thread models
| Model | Description |
|---|---|
| 1:1 (kernel threads) | Each user thread = one kernel thread (Linux, Java platform threads) |
| N:1 (green threads) | Many user threads on one kernel thread |
| M:N | Many user threads multiplexed on fewer kernel threads (Go goroutines, **Java virtual threads**) |

## Real-world view
Web servers use thread pools (Tomcat) or event loops (Nginx, Node). Browsers use one process per tab for isolation. Containers are just processes with namespaces and cgroups.

## Interview questions
<details><summary>Why are threads cheaper than processes?</summary>They share the address space, so creation and switching don't need new page tables or TLB flushes.</details>
<details><summary>What does fork() return?</summary>0 in the child, the child's PID in the parent, -1 on error.</details>
<details><summary>What is a zombie process?</summary>A terminated process whose exit status hasn't been collected by its parent; it keeps a PCB entry until wait() is called.</details>

## Quick recap
- Process = isolated address space; thread = execution path sharing it.
- PCB holds process state; states: new, ready, running, waiting, terminated.
- fork + exec + wait is the Unix process pattern.
