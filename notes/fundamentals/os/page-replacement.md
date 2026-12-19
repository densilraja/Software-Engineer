# Page Replacement

> **Level:** Advanced · When a page fault occurs and RAM is full, the OS must evict a page.

## In one line

When a page fault occurs and RAM is full, the OS must evict a page.

## Real-life analogy

Think of the OS like a station master at a busy railway junction, keeping every train (process) on its track without collisions.

## Why it exists

- **Without it:** Without **Page Replacement**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** When a page fault occurs and RAM is full, the OS must evict a page.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**LRU**

1. **Reference string** → **Frame 1** (`7 → fault`): Empty frames fill first: 7.
2. **Reference string** → **Frame 2** (`0 → fault`): Frames: [7, 0, -].
3. **Reference string** → **Frame 3** (`1 → fault`): Frames: [7, 0, 1].
4. **LRU tracker** → **Frame 1** (`2: evict 7 (least recent)`): Memory is full.
5. **Frame 1** → **Disk** (`7 out, 2 in`): Frames: [2, 0, 1].
6. **Reference string** → **Frame 2** (`0 → hit`): 0 is in memory; it becomes most recent.
7. **LRU tracker** → **Frame 3** (`3: evict 1`): Order of recency: 1 (oldest), 2, 0.
8. **Reference string** → **Frame 2** (`0 → hit`): Another hit.
9. **LRU tracker** → **Frame 1** (`4: evict 2`): Frames: [4, 0, 3].

**Clock**

10. **LRU tracker** (`hand points at frame 1`): Clock keeps a reference bit per frame, set by hardware on access.
11. **LRU tracker** → **Frame 1** (`bit 1 → clear, skip`): Recently used pages get a second chance.
12. **LRU tracker** → **Frame 2** (`bit 1 → clear, skip`): Move on.
13. **LRU tracker** → **Frame 3** (`bit 0 → evict`): The first page not used since the last sweep is replaced: an approximation of LRU.

## Small example

```text
FIFO:  7  0  1  2  0  3  0  4
       F  F  F  F  -  F  F  F     → 7 faults
       [7][7,0][7,0,1][2,0,1] hit [2,3,1][2,3,0][4,3,0]

LRU:   7  0  1  2  0  3  0  4
       F  F  F  F  -  F  -  F     → 6 faults
       [7,0,1] → 2 evicts 7 → [2,0,1] → 0 hit → 3 evicts 1 → [2,0,3] → 0 hit → 4 evicts 2 → [4,0,3]

OPT:   evicts the page used farthest ahead → 6 faults here too (lowest possible)
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Page Replacement.

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- Thrashing = working sets don't fit.
- Skipping the basics of **Page Replacement** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Page Replacement** locally.

## Interview corner

<details><summary>What is Belady's anomaly?</summary>
With FIFO, increasing the number of frames can increase page faults for some reference strings. Stack algorithms like LRU and OPT don't suffer from it.
</details>

<details><summary>Why don't OSes implement exact LRU?</summary>
Updating ordering on every memory access is too expensive; hardware reference bits plus Clock approximates it cheaply.
</details>

<details><summary>What is thrashing?</summary>
Excessive paging because active working sets exceed RAM, so little useful work gets done.
</details>

## Quick revision

- **What it is:** When a page fault occurs and RAM is full, the OS must evict a page.
- FIFO simple, OPT ideal, LRU practical, Clock implementable.
- Dirty pages need write-back.
- Thrashing = working sets don't fit.
- Active/inactive LRU lists (and multi-gen LRU in newer kernels) for anonymous and file pages.

<details><summary>Quick comparison table (extra reference)</summary>

| Algorithm | Evicts | Notes |
|---|---|---|
| **FIFO** | Oldest loaded page | Simple; suffers **Belady's anomaly** (more frames can mean more faults) |
| **Optimal (OPT)** | Page used farthest in the future | Theoretical best; needs the future, used as a benchmark |
| **LRU** | Least recently used | Good approximation of OPT; expensive to track exactly |
| **Clock (second chance)** | Circle pages; skip ones with reference bit 1 (clear it) | Cheap LRU approximation used by real OSes |
| LFU | Least frequently used | Keeps old popular pages too long |

</details>
