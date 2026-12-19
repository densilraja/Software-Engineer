# Paging & Virtual Memory

> **Level:** Intermediate · Paging splits virtual memory into fixed-size pages and physical memory into frames of the same size.

## In one line

Paging splits virtual memory into fixed-size pages and physical memory into frames of the same size.

## Real-life analogy

Virtual memory is like studying at a tiny desk (RAM) with a big bookshelf (disk) behind you. You keep only the 2 chapters you are reading right now on the desk and swap others when needed.

## Why it exists

- **Without it:** Without **Paging & Virtual Memory**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Paging splits virtual memory into fixed-size pages and physical memory into frames of the same size.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**TLB hit**

1. **CPU** → **TLB** (`page 3?`): Split address: page 0x3, offset 0xA7C.
2. **TLB** → **RAM** (`hit → frame 0x91 + 0xA7C`): Translation in ~1 ns, then a single memory access.

**Page fault**

3. **CPU** → **Page table** (`page 9?`): TLB miss, so the table is walked.
4. **Page table** → **OS fault handler** (`present = 0 → fault`): The page isn't in RAM.
5. **OS fault handler** → **Disk / swap** (`read page 9`): A major fault: the thread blocks for disk I/O; another thread runs.
6. **Disk / swap** → **RAM** (`load into free frame`): If none is free, page replacement evicts one first.
7. **OS fault handler** → **Page table** (`update entry, present = 1`): The page table now maps page 9.
8. **OS fault handler** → **CPU** (`restart instruction`): The access is retried and succeeds.

**TLB miss**

9. **CPU** → **TLB** (`page 7?`): Not in the TLB.
10. **TLB** → **Page table** (`walk 4 levels`): The hardware walks the multi-level page table in memory.
11. **Page table** → **TLB** (`present, frame 0x2C`): The entry is cached in the TLB for next time.
12. **TLB** → **RAM** (`access`): Slower (extra memory reads) but no OS involvement.

## Small example

```text
virtual address (4 KB pages) = page number | offset (12 bits)
0x0000_3A7C → page 0x3, offset 0xA7C
page table[3] = frame 0x91 → physical 0x91A7C
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Paging & Virtual Memory.

## Hands-on: more code and commands

### TLB

Page tables live in memory, so each access would need extra memory reads. The **TLB** (Translation Lookaside Buffer) caches recent translations in the CPU.
```text
effective access time = hit × (TLB + mem) + miss × (TLB + walk + mem)
98% hit, 1 ns TLB, 100 ns mem, 4-level walk ≈ 400 ns → ≈ 109 ns
```
Context switches between processes flush (or tag with ASID/PCID) the TLB.

### Demand paging and page faults

```text
access page → present bit 0 → page fault (trap)
 → OS finds page on disk (swap or file) → picks a free frame (evicts if needed)
 → reads page → updates page table → restarts the instruction
```
| Fault | Cause | Cost |
|---|---|---|
| Minor | Page in memory but not mapped (shared lib, COW) | µs |
| Major | Must read from disk | ms (SSD ~100 µs) |
| Invalid | Bad address | Segfault |

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- Skipping the basics of **Paging & Virtual Memory** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Paging & Virtual Memory** locally.
- Copying a snippet from the internet without checking how **Paging & Virtual Memory** behaves under real production load.

## Interview corner

<details><summary>What happens on a page fault?</summary>
The CPU traps to the OS, which loads the page from disk into a free frame (evicting another if needed), updates the page table and restarts the instruction.
</details>

<details><summary>Why is the TLB necessary?</summary>
Without it every memory access would need several extra memory reads to walk the page table.
</details>

<details><summary>Why multi-level page tables?</summary>
To avoid allocating a giant table for the whole sparse address space; only used regions get tables.
</details>

## Quick revision

- **What it is:** Paging splits virtual memory into fixed-size pages and physical memory into frames of the same size.
- Pages ↔ frames via page tables; TLB caches translations.
- Demand paging loads pages on first use through page faults.
- Enables COW, mmap, shared libraries and isolation.
- **Copy-on-write** for `fork()`.

<details><summary>Quick comparison table (extra reference)</summary>

| Fault | Cause | Cost |
|---|---|---|
| Minor | Page in memory but not mapped (shared lib, COW) | µs |
| Major | Must read from disk | ms (SSD ~100 µs) |
| Invalid | Bad address | Segfault |

</details>
