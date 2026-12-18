# Non-overlapping Intervals

> **Level:** Intermediate · Remove the fewest intervals so the rest don't overlap.

## In one line

Remove the fewest intervals so the rest don't overlap.

## Real-life analogy

Booking the most talks into one hall: always pick the talk that finishes earliest, so the hall frees up as soon as possible.

## Why it exists

- **Without it:** the brute force way is to try every subset. That takes O(2^n) time and O(n) extra space.
- **With it:** Sort by end. Keep count of kept intervals; keep x if x.start >= lastEnd. Answer = n - kept. That takes O(n log n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **sort by end** → **start >= lastEnd?** (`[1,2]`): Sorted: [1,2] [2,3] [1,3] [3,4]. _(kept = 1, lastEnd = 2)_
2. **sort by end** → **start >= lastEnd?** (`[2,3]: 2 >= 2`): Touching is fine. _(kept = 2, lastEnd = 3)_
3. **sort by end** → **overlap: remove** (`[1,3]: 1 < 3`): Overlaps: remove. _(removed = 1)_
4. **sort by end** → **start >= lastEnd?** (`[3,4]`): Keep. _(kept = 3, lastEnd = 4)_
5. **start >= lastEnd?** → **removed** (`1`): 4 - 3.

## Small example

**Problem** (Medium · LeetCode 435 · Blind 75): Given `intervals`, return the minimum number to remove so the rest are non-overlapping (touching ends are fine).

**Examples:**

- `[[1,2],[2,3],[3,4],[1,3]]  →  1`
- `[[1,2],[1,2],[1,2]]        →  2`
- `[[1,2],[2,3]]              →  0`

```java
public class Main {
    static int eraseOverlapIntervals(int[][] iv) {
        Arrays.sort(iv, (a, b) -> Integer.compare(a[1], b[1]));
        int kept = 0, lastEnd = Integer.MIN_VALUE;
        for (int[] x : iv) if (x[0] >= lastEnd) { kept++; lastEnd = x[1]; }
        return iv.length - kept;
    }

    public static void main(String[] args) {
        System.out.println(eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 3}}) + " "
            + eraseOverlapIntervals(new int[][]{{1, 2}, {1, 2}, {1, 2}}) + " " + eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}}));
    }
}
```

**Expected output:**

```text
1 2 0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every subset. | O(2^n) | O(n) |
| Optimal | Sort by end. Keep count of kept intervals; keep x if x.start >= lastEnd. Answer = n - kept. | O(n log n) | O(1) |

### Key trick

Activity selection: earliest end first is optimal.

### Follow-ups interviewers ask

- Minimum Arrows to Burst Balloons (LeetCode 452) is the same with touching counted as overlap.
- Weighted version (max total value)? DP + binary search.

## Real project use

Calendar apps merge busy slots and find free time, meeting-room booking systems count overlapping bookings, databases merge overlapping index ranges, and video players merge downloaded byte ranges.

## Common mistakes

- Sorting by start without the 'keep smaller end' fix.
- Treating touching intervals as overlapping.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) time and O(1) extra space.
</details>

<details><summary>Why earliest end?</summary>
Any optimal schedule can swap its first interval for the earliest-ending one without causing a clash.
</details>

## Quick revision

- **Problem:** Remove the fewest intervals so the rest don't overlap.
- **Brute force:** try every subset. O(2^n).
- **Optimal:** Sort by end. Keep count of kept intervals; keep x if x.start >= lastEnd. Answer = n - kept. O(n log n) time, O(1) space.
- **Key trick:** Activity selection: earliest end first is optimal.
