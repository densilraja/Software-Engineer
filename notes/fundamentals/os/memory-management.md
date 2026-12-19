# Memory Management

> **Level:** Beginner · The OS gives every process the illusion of its own private memory (address space), decides which physical memory each one gets, protects processes from each other, and…

## In one line

The OS gives every process the illusion of its own private memory (address space), decides which physical memory each one gets, protects processes from each other, and…

## Real-life analogy

Think of a restaurant kitchen: the chefs are CPU cores, the orders are threads, and the counter space is RAM.

## Why it exists

- **Without it:** Without **Memory Management**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The OS gives every process the illusion of its own private memory (address space), decides which physical memory each one gets, protects processes from each other, and…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Translate**

1. **CPU** → **MMU** (`load [300]`): The program uses logical address 300.
2. **MMU** (`300 < limit ✓ → 10000+300`): Check the limit, then add the base register.
3. **MMU** → **P1 block** (`physical 10300`): The process never knows its real location.
4. **CPU** → **MMU** (`load [5000]`): A buggy pointer goes past the end.
5. **MMU** → **Trap** (`5000 ≥ 4000`): Protection fault: the OS kills the process (segmentation fault).

**External fragmentation**

6. **P3 request** → **Free 50K** (`fits in 50K? no`): First fit checks the first hole.
7. **P3 request** → **Free 60K** (`fits in 60K? no`): Total free = 110K but no single hole is 100K.
8. **P2 block** (`compaction: slide P2 down`): Compaction merges holes but means copying memory: expensive.
9. **P3 request** (`paging avoids this`): With paging P3's 25 pages can go in any free frames (next page).

## Small example

```text
[P1 100K][free 50K][P2 200K][free 60K]   → request 100K fails though 110K free (external)
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Memory Management.

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- Simplest form: **base + limit** registers: `physical = base + logical`, trap if `logical ≥ limit`.
- **Memory leaks**: unreachable memory never freed (C) or references kept forever (Java caches/static maps).
- Skipping the basics of **Memory Management** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Internal vs external fragmentation?</summary>
Internal: wasted space inside an allocated block. External: free space split into pieces too small to satisfy a request.
</details>

<details><summary>How does paging remove external fragmentation?</summary>
Any free frame can hold any page, so memory doesn't need to be contiguous.
</details>

<details><summary>What does the MMU do?</summary>
Translates virtual addresses to physical ones on every access and enforces protection.
</details>

## Quick revision

- **What it is:** The OS gives every process the illusion of its own private memory (address space), decides which physical memory each one gets, protects processes from each other, and…
- Virtual addresses translated by the MMU.
- Contiguous allocation suffers external fragmentation.
- Paging solves it at the cost of small internal fragmentation.
- Programs use **logical (virtual) addresses**.

<details><summary>Quick comparison table (extra reference)</summary>

| Strategy | Picks | Note |
|---|---|---|
| First fit | First hole big enough | Fast |
| Best fit | Smallest hole that fits | Leaves tiny useless holes |
| Worst fit | Largest hole | Leaves big remaining holes |

</details>
