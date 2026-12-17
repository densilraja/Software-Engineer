# Paging & Virtual Memory

> **Paging** splits virtual memory into fixed-size **pages** and physical memory into **frames** of the same size. A **page table** maps pages to frames. **Virtual memory** lets pages live on disk until needed, so programs can be bigger than RAM.

## Address translation
```text
virtual address (4 KB pages) = page number | offset (12 bits)
0x0000_3A7C → page 0x3, offset 0xA7C
page table[3] = frame 0x91 → physical 0x91A7C
```
Each entry has flags: **present**, read/write, user/kernel, dirty, accessed, no-execute.

## TLB
Page tables live in memory, so each access would need extra memory reads. The **TLB** (Translation Lookaside Buffer) caches recent translations in the CPU.
```text
effective access time = hit × (TLB + mem) + miss × (TLB + walk + mem)
98% hit, 1 ns TLB, 100 ns mem, 4-level walk ≈ 400 ns → ≈ 109 ns
```
Context switches between processes flush (or tag with ASID/PCID) the TLB.

## Multi-level page tables
A flat table for 48-bit addresses would be huge. x86-64 uses **4 levels** (PML4 → PDPT → PD → PT), allocating only the parts in use. **Huge pages** (2 MB / 1 GB) reduce TLB misses for big heaps and databases.

## Demand paging and page faults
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

## Features built on paging
- **Copy-on-write** for `fork()`.
- **Memory-mapped files** (`mmap`): file pages loaded on access; used by databases and Kafka.
- **Shared libraries**: one physical copy mapped into many processes.
- Isolation: each process has its own page table.

## Real-world view
JVMs and databases enable transparent/explicit huge pages for performance; `vmstat` `si/so` columns show swap activity; latency spikes from major faults are a classic production mystery.

## Interview questions
<details><summary>What happens on a page fault?</summary>The CPU traps to the OS, which loads the page from disk into a free frame (evicting another if needed), updates the page table and restarts the instruction.</details>
<details><summary>Why is the TLB necessary?</summary>Without it every memory access would need several extra memory reads to walk the page table.</details>
<details><summary>Why multi-level page tables?</summary>To avoid allocating a giant table for the whole sparse address space; only used regions get tables.</details>

## Quick recap
- Pages ↔ frames via page tables; TLB caches translations.
- Demand paging loads pages on first use through page faults.
- Enables COW, mmap, shared libraries and isolation.
