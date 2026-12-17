# System Calls & Kernel Mode

> User programs run in **user mode** with restricted privileges. To do anything privileged (read a file, open a socket, allocate memory pages, create a process) they make a **system call**, which switches the CPU into **kernel mode** in a controlled way.

## Two modes
| | User mode (ring 3) | Kernel mode (ring 0) |
|---|---|---|
| Can access | Own memory only | All memory, devices, privileged instructions |
| Runs | Applications, libraries | Kernel, drivers |
| Bug impact | Process crashes | Whole system may crash |

## Path of a system call
```text
app: fd = open("/etc/hosts", O_RDONLY)
 → libc wrapper puts syscall number (open = 2 / openat = 257 on x86-64) in rax, args in rdi, rsi, …
 → `syscall` instruction → CPU switches to ring 0, jumps to kernel entry
 → kernel looks up handler in syscall table → sys_openat() checks permissions, does work
 → result in rax → `sysret` back to user mode → libc returns fd (or -1 and sets errno)
```

## Common system calls
| Category | Examples |
|---|---|
| Process | `fork`, `execve`, `exit`, `wait4`, `kill` |
| File | `open`, `read`, `write`, `close`, `lseek`, `stat` |
| Memory | `mmap`, `munmap`, `brk` |
| Network | `socket`, `bind`, `listen`, `accept`, `connect`, `sendto` |
| I/O multiplexing | `select`, `poll`, `epoll_wait`, `io_uring_enter` |

## Watching syscalls
```bash
strace -c java -version          # count syscalls by type
strace -e trace=network -p 1234  # live network syscalls of a process
```

## Cost and tricks
- A syscall costs ~100 ns–1 µs (mode switch, mitigations like KPTI). Doing millions adds up.
- **Buffering** (BufferedWriter, stdio) batches many writes into one `write`.
- **vDSO** serves `gettimeofday`/`clock_gettime` without entering the kernel.
- **io_uring** batches I/O via shared ring buffers; **sendfile/splice** give zero-copy file → socket.

## Interrupts vs exceptions vs syscalls
| | Source | Example |
|---|---|---|
| Interrupt | Hardware, asynchronous | Network card has a packet |
| Exception/trap | CPU, synchronous fault | Page fault, divide by zero |
| System call | Deliberate trap by program | `read()` |

## Real-world view
Containers share the host kernel, so a container's syscalls hit the same kernel; seccomp profiles restrict which syscalls a container may make. Kafka's speed comes partly from `sendfile` zero-copy.

## Interview questions
<details><summary>Why can't applications access hardware directly?</summary>For protection and isolation: the kernel enforces permissions and arbitrates shared devices; privileged instructions fault in user mode.</details>
<details><summary>Why use buffered I/O?</summary>It reduces the number of system calls (and mode switches) by grouping small writes.</details>
<details><summary>Is printf a system call?</summary>No, it's a library function that formats into a buffer and eventually calls write().</details>

## Quick recap
- User mode is restricted; kernel mode is privileged.
- Syscall = controlled trap into the kernel via a numbered table.
- Minimise syscalls with buffering, batching and zero-copy.
