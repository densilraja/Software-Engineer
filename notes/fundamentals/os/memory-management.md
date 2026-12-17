# Memory Management

> The OS gives every process the illusion of its own private memory (**address space**), decides which physical memory each one gets, protects processes from each other, and reclaims memory when they finish.

## Logical vs physical addresses
- Programs use **logical (virtual) addresses**.
- The **MMU** (Memory Management Unit) translates them to **physical addresses** at runtime.
- Simplest form: **base + limit** registers: `physical = base + logical`, trap if `logical ≥ limit`.

## Contiguous allocation
Each process gets one continuous block. Free blocks ("holes") are chosen with:
| Strategy | Picks | Note |
|---|---|---|
| First fit | First hole big enough | Fast |
| Best fit | Smallest hole that fits | Leaves tiny useless holes |
| Worst fit | Largest hole | Leaves big remaining holes |

## Fragmentation
| Type | Meaning | Fix |
|---|---|---|
| **External** | Enough total free memory but not contiguous | Compaction, or paging |
| **Internal** | Allocated block bigger than needed; waste inside it | Smaller units, slab allocators |

```text
[P1 100K][free 50K][P2 200K][free 60K]   → request 100K fails though 110K free (external)
```

## Segmentation vs paging
| | Segmentation | Paging |
|---|---|---|
| Units | Variable-size logical segments (code, stack, heap) | Fixed-size pages/frames (4 KB) |
| Fragmentation | External | Internal (last page only) |
| Modern use | Mostly legacy on x86-64 | Universal |

## Allocation inside a process
- **Stack**: automatic, LIFO, per thread, fast.
- **Heap**: `malloc/free` or GC; allocators (glibc ptmalloc, jemalloc, tcmalloc) manage free lists and arenas.
- **Memory leaks**: unreachable memory never freed (C) or references kept forever (Java caches/static maps).

## Swapping
Whole processes (or pages) can be moved to disk when RAM is short, at a big performance cost. Linux's **OOM killer** terminates a process when memory runs out completely; in containers the cgroup limit triggers `OOMKilled`.

## Real-world view
JVM heap sizing in containers (`-XX:MaxRAMPercentage=75`), leaving room for metaspace, thread stacks and direct buffers; watching RSS vs heap; Kubernetes memory limits causing OOMKilled pods.

## Interview questions
<details><summary>Internal vs external fragmentation?</summary>Internal: wasted space inside an allocated block. External: free space split into pieces too small to satisfy a request.</details>
<details><summary>How does paging remove external fragmentation?</summary>Any free frame can hold any page, so memory doesn't need to be contiguous.</details>
<details><summary>What does the MMU do?</summary>Translates virtual addresses to physical ones on every access and enforces protection.</details>

## Quick recap
- Virtual addresses translated by the MMU.
- Contiguous allocation suffers external fragmentation.
- Paging solves it at the cost of small internal fragmentation.
