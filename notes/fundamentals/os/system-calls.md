# System Calls & Kernel Mode

> **Level:** Intermediate · User programs run in user mode with restricted privileges.

## In one line

User programs run in user mode with restricted privileges.

## Real-life analogy

Think of the OS like a station master at a busy railway junction, keeping every train (process) on its track without collisions.

## Why it exists

- **Without it:** Without **System Calls & Kernel Mode**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** User programs run in user mode with restricted privileges.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**read()**

1. **Java app** → **libc / JVM** (`read(fd, buf, 4096)`): Application code calls the wrapper.
2. **libc / JVM** → **Kernel entry** (`rax=0 (read); syscall`): The syscall instruction switches to ring 0 and jumps to the kernel entry point.
3. **Kernel entry** → **VFS / sys_read** (`table[0] → sys_read`): The kernel validates the fd and the user buffer address.
4. **VFS / sys_read** → **Page cache** (`page cached?`): File data is usually served from the page cache.
5. **Page cache** → **Disk driver** (`miss → read block`): On a miss the thread blocks while the disk does DMA.
6. **Disk driver** → **Page cache** (`block loaded`): An interrupt signals completion.
7. **VFS / sys_read** → **libc / JVM** (`copy to buf; return 4096`): Data is copied to user memory; sysret returns to user mode.
8. **libc / JVM** → **Java app** (`bytes`): Unbuffered tiny reads would repeat this whole trip each time.

**Blocked by permissions**

9. **Java app** → **libc / JVM** (`open("/etc/shadow")`): A normal user tries to read a protected file.
10. **libc / JVM** → **Kernel entry** (`syscall openat`): Enter the kernel.
11. **Kernel entry** → **VFS / sys_read** (`check permissions`): The kernel compares the process's uid with the file mode.
12. **VFS / sys_read** → **Java app** (`-1, errno=EACCES`): Java throws AccessDeniedException.

## Small example

```bash
strace -c java -version          # count syscalls by type
strace -e trace=network -p 1234  # live network syscalls of a process
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Path of a system call

```text
app: fd = open("/etc/hosts", O_RDONLY)
 → libc wrapper puts syscall number (open = 2 / openat = 257 on x86-64) in rax, args in rdi, rsi, …
 → `syscall` instruction → CPU switches to ring 0, jumps to kernel entry
 → kernel looks up handler in syscall table → sys_openat() checks permissions, does work
 → result in rax → `sysret` back to user mode → libc returns fd (or -1 and sets errno)
```

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- **vDSO** serves `gettimeofday`/`clock_gettime` without entering the kernel.
- Syscall = controlled trap into the kernel via a numbered table.
- Skipping the basics of **System Calls & Kernel Mode** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why can't applications access hardware directly?</summary>
For protection and isolation: the kernel enforces permissions and arbitrates shared devices; privileged instructions fault in user mode.
</details>

<details><summary>Why use buffered I/O?</summary>
It reduces the number of system calls (and mode switches) by grouping small writes.
</details>

<details><summary>Is printf a system call?</summary>
No, it's a library function that formats into a buffer and eventually calls write().
</details>

## Quick revision

- **What it is:** User programs run in user mode with restricted privileges.
- User mode is restricted; kernel mode is privileged.
- Syscall = controlled trap into the kernel via a numbered table.
- Minimise syscalls with buffering, batching and zero-copy.
- A syscall costs ~100 ns–1 µs (mode switch, mitigations like KPTI). Doing millions adds up.

<details><summary>Quick comparison table (extra reference)</summary>

| | User mode (ring 3) | Kernel mode (ring 0) |
|---|---|---|
| Can access | Own memory only | All memory, devices, privileged instructions |
| Runs | Applications, libraries | Kernel, drivers |
| Bug impact | Process crashes | Whole system may crash |

</details>
