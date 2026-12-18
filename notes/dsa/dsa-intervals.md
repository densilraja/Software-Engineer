# DSA: Intervals

> **Level:** Intermediate · An interval is a [start, end] pair. Most interval problems become easy once the intervals are sorted, because then any overlap can only be with the neighbour you just saw.

## In one line

An interval is a [start, end] pair. Most interval problems become easy once the intervals are sorted, because then any overlap can only be with the neighbour you just saw.

## Real-life analogy

A day planner. Once all meetings are written in start-time order, you only need to look at the previous meeting to see if the next one clashes.

## Why it exists

- **Without it:** you compare every pair of intervals for overlap: O(n²).
- **With it:** sorting costs O(n log n), then one pass handles everything.

## How it works

Each numbered step below matches one move in the animation above.

1. **unsorted** → **sort by start** (`O(n log n)`): Sort once. _(list = [1,3] [2,6] [8,10] [15,18])_
2. **sort by start** → **compare with previous** (`[2,6] vs [1,3]`): 2 <= 3: overlap.
3. **sort by start** → **compare with previous** (`[8,10] vs [2,6]`): 8 > 6: no overlap.
4. **compare with previous** → **result** (`one pass`): Only neighbours need checking.

## Small example

Two intervals [a, b] and [c, d] overlap when a <= d and c <= b. After sorting by start, you only check c <= b.

```java
public class Main {
    static boolean overlap(int[] x, int[] y) { return x[0] <= y[1] && y[0] <= x[1]; }

    public static void main(String[] args) {
        System.out.println(overlap(new int[]{1, 5}, new int[]{4, 8}) + " " + overlap(new int[]{1, 3}, new int[]{4, 6}));
        int[][] iv = {{8, 10}, {1, 3}, {2, 6}, {15, 18}};
        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));
        System.out.println(Arrays.deepToString(iv));
    }
}
```

**Expected output:**

```text
true false
[[1, 3], [2, 6], [8, 10], [15, 18]]
```

## Hands-on: more code and commands

### How to recognise this pattern

- Input is a list of [start, end] pairs: meetings, bookings, ranges.
- Merge, insert or remove overlaps.
- "How many at the same time?" (rooms, platforms, CPUs): heap of end times or sweep line.
- "Maximum number of non-overlapping" or "minimum removals": sort by end, greedy.
- Queries asking which interval covers a point.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Insert Interval](#lesson=dsa-intervals/insert-interval) | Medium | Three phases: add intervals ending before new.start; merge those with start <= new.end into new; add the rest. |
| 2 | [Merge Intervals](#lesson=dsa-intervals/merge-intervals) | Medium | Sort by start. For each interval, if it starts <= last.end, set last.end = max(last.end, end); else append. |
| 3 | [Non-overlapping Intervals](#lesson=dsa-intervals/non-overlapping-intervals) | Medium | Sort by end. Keep count of kept intervals; keep x if x.start >= lastEnd. Answer = n - kept. |
| 4 | [Meeting Rooms](#lesson=dsa-intervals/meeting-rooms) | Easy | Sort by start; if any intervals[i].start < intervals[i-1].end, return false. |
| 5 | [Meeting Rooms II](#lesson=dsa-intervals/meeting-rooms-ii) | Medium | Sort by start. Min-heap of end times: if heap.peek() <= start, poll (room reused). Push end. Answer = max heap size. |
| 6 | [Minimum Interval to Include Each Query](#lesson=dsa-intervals/min-interval-each-query) | Hard | Sort intervals by start and queries by value (keep original indices). For each query: push intervals with l <= q as (size, r); pop while top.r < q; answer is top.size. |

## Real project use

Calendar apps merge busy slots and find free time, meeting-room booking systems count overlapping bookings, databases merge overlapping index ranges, and video players merge downloaded byte ranges.

## Common mistakes

- Forgetting to sort first.
- Touching endpoints: does [1,2] overlap [2,3]? Read the problem.
- Comparator a[0] - b[0] overflowing (use Integer.compare).
- Sorting by start when the greedy needs sort by end.

## Interview corner

<details><summary>Why sort by end for 'max non-overlapping'?</summary>
Picking the interval that finishes first leaves the most room for the rest (classic activity selection proof).
</details>

<details><summary>What is a sweep line?</summary>
Turn each interval into +1 at start and -1 at end, sort the events and keep a running count. The peak count is the maximum overlap.
</details>

## Quick revision

- **Overlap:** a.start <= b.end && b.start <= a.end.
- **Merge:** sort by start, extend the last merged end.
- **Rooms:** min-heap of end times, or sorted starts and ends with two pointers.
- **Non-overlapping:** sort by end, keep the one that ends first.
