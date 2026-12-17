# Page Replacement

> When a page fault occurs and RAM is full, the OS must **evict** a page. A good policy evicts the page least likely to be needed soon, minimising page faults.

## Algorithms
| Algorithm | Evicts | Notes |
|---|---|---|
| **FIFO** | Oldest loaded page | Simple; suffers **Belady's anomaly** (more frames can mean more faults) |
| **Optimal (OPT)** | Page used farthest in the future | Theoretical best; needs the future, used as a benchmark |
| **LRU** | Least recently used | Good approximation of OPT; expensive to track exactly |
| **Clock (second chance)** | Circle pages; skip ones with reference bit 1 (clear it) | Cheap LRU approximation used by real OSes |
| LFU | Least frequently used | Keeps old popular pages too long |

Dirty pages must be **written back** before eviction; clean pages can just be dropped.

## Worked example: reference string `7 0 1 2 0 3 0 4`, 3 frames
```text
FIFO:  7  0  1  2  0  3  0  4
       F  F  F  F  -  F  F  F     → 7 faults
       [7][7,0][7,0,1][2,0,1] hit [2,3,1][2,3,0][4,3,0]

LRU:   7  0  1  2  0  3  0  4
       F  F  F  F  -  F  -  F     → 6 faults
       [7,0,1] → 2 evicts 7 → [2,0,1] → 0 hit → 3 evicts 1 → [2,0,3] → 0 hit → 4 evicts 2 → [4,0,3]

OPT:   evicts the page used farthest ahead → 6 faults here too (lowest possible)
```

## Thrashing
When processes' **working sets** don't fit in RAM, the system spends its time paging instead of computing: CPU utilisation drops, the scheduler admits even more processes, and it gets worse.

Fixes: working-set model, page-fault-frequency control, reduce multiprogramming, add RAM, kill/limit processes.

## Linux in practice
- Active/inactive LRU lists (and multi-gen LRU in newer kernels) for anonymous and file pages.
- The **page cache** is also reclaimed with the same machinery.
- `vm.swappiness` tunes preference for swapping anonymous memory vs dropping cache.

## Same ideas in caches
LRU, LFU and Clock are also used by Redis eviction, CPU caches, CDN caches and Guava/Caffeine (W-TinyLFU).

## Interview questions
<details><summary>What is Belady's anomaly?</summary>With FIFO, increasing the number of frames can increase page faults for some reference strings. Stack algorithms like LRU and OPT don't suffer from it.</details>
<details><summary>Why don't OSes implement exact LRU?</summary>Updating ordering on every memory access is too expensive; hardware reference bits plus Clock approximates it cheaply.</details>
<details><summary>What is thrashing?</summary>Excessive paging because active working sets exceed RAM, so little useful work gets done.</details>

## Quick recap
- FIFO simple, OPT ideal, LRU practical, Clock implementable.
- Dirty pages need write-back.
- Thrashing = working sets don't fit.
