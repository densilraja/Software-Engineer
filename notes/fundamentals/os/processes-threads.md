# Processes & Threads

> **Level:** Beginner · A process is a running program with its own address space and resources.

## In one line

A process is a running program with its own address space and resources.

## Real-life analogy

A process is a separate flat with its own kitchen and fridge (memory). Threads are roommates inside the same flat: they share the fridge, which makes talking fast, but they must not fight over the milk.

## Why it exists

- **Without it:** Without **Processes & Threads**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A process is a running program with its own address space and resources.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**fork / exec / wait**

1. **bash (PID 100)** → **Kernel** (`fork()`): The shell asks the kernel to duplicate it.
2. **Kernel** → **child (PID 101)** (`new PCB, copy-on-write pages`): The child shares pages until either writes; fork returns 0 in the child.
3. **child (PID 101)** → **ls -l** (`execlp("ls")`): Exec replaces the child's memory with the ls program; the PID stays 101.
4. **bash (PID 100)** → **Kernel** (`waitpid(101)`): The parent blocks (waiting state) until the child exits.
5. **ls -l** → **Kernel** (`exit(0)`): Ls finishes.
6. **Kernel** → **bash (PID 100)** (`status 0 → reaped`): The parent collects the exit status, so no zombie is left behind.

**Threads share memory**

7. **Thread 1** → **Shared heap** (`read counter (5)`): Both threads see the same heap object.
8. **Thread 2** → **Shared heap** (`read counter (5)`): No copying: communication is cheap.
9. **Thread 1** → **Shared heap** (`write 6`): Thread 1 increments.
10. **Thread 2** → **Shared heap** (`write 6`): Thread 2 also writes 6: one update is lost.

## Small example

```c
pid_t pid = fork();            // duplicate the current process (copy-on-write)
if (pid == 0) {
    execlp("ls", "ls", "-l", NULL);   // child replaces itself with a new program
} else {
    waitpid(pid, NULL, 0);     // parent waits; otherwise child becomes a zombie
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Processes & Threads.

## Hands-on: more code and commands

### Process memory layout

```text
high  ┌──────────────┐
      │ stack ↓      │  local variables, call frames (one per thread)
      │              │
      │ heap ↑       │  malloc / new
      │ BSS, data    │  globals
low   │ text (code)  │
      └──────────────┘
```

### Process states

```text
new → ready ⇄ running → terminated
         ↑       ↓
         └─ waiting (blocked on I/O)
```
The kernel tracks each process in a **PCB** (Process Control Block): PID, state, registers, PC, memory info, open files, scheduling priority.

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- Skipping the basics of **Processes & Threads** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Processes & Threads** locally.
- Copying a snippet from the internet without checking how **Processes & Threads** behaves under real production load.

## Interview corner

<details><summary>Why are threads cheaper than processes?</summary>
They share the address space, so creation and switching don't need new page tables or TLB flushes.
</details>

<details><summary>What does fork() return?</summary>
0 in the child, the child's PID in the parent, -1 on error.
</details>

<details><summary>What is a zombie process?</summary>
A terminated process whose exit status hasn't been collected by its parent; it keeps a PCB entry until wait() is called.
</details>

## Quick revision

- **What it is:** A process is a running program with its own address space and resources.
- Process = isolated address space; thread = execution path sharing it.
- PCB holds process state; states: new, ready, running, waiting, terminated.
- fork + exec + wait is the Unix process pattern.
- **Zombie**: finished child whose parent hasn't called `wait`.

<details><summary>Quick comparison table (extra reference)</summary>

| | Process | Thread |
|---|---|---|
| Memory | Own address space | Shares heap, code, globals with siblings |
| Own | PID, page table, file descriptors | Stack, registers, PC, thread id |
| Creation cost | High (`fork` copies page tables) | Low |
| Communication | IPC: pipes, sockets, shared memory | Shared variables (needs locks) |
| Crash impact | Isolated | Can take down the whole process |

</details>
