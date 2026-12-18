# Insert Interval

> **Level:** Intermediate · Insert a new interval into a sorted, non-overlapping list and merge if needed.

## In one line

Insert a new interval into a sorted, non-overlapping list and merge if needed.

## Real-life analogy

Adding a new meeting to a tidy calendar. Meetings fully before it stay, ones that clash get combined with it, and ones after it stay.

## Why it exists

- **Without it:** the brute force way is to append, sort, then merge. That takes O(n log n) time and O(n) extra space.
- **With it:** Three phases: add intervals ending before new.start; merge those with start <= new.end into new; add the rest. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **ends before new** → **result** (`[1,2]`): New [4,8]: 2 < 4, copy. _(res = [1,2])_
2. **overlaps** → **overlaps** (`[3,5]`): Overlaps: new becomes [3,8]. _(cur = [3,8])_
3. **overlaps** → **overlaps** (`[6,7], [8,10]`): Both start <= 8: new becomes [3,10]. _(cur = [3,10])_
4. **starts after new** → **result** (`[12,16]`): Starts after 10, copy. _(res = [1,2] [3,10] [12,16])_

## Small example

**Problem** (Medium · LeetCode 57 · Blind 75): Given sorted non-overlapping `intervals` and `newInterval`, insert it and return the merged sorted list.

**Examples:**

- `[[1,3],[6,9]], [2,5]                   →  [[1,5],[6,9]]`
- `[[1,2],[3,5],[6,7],[8,10],[12,16]], [4,8] →  [[1,2],[3,10],[12,16]]`

```java
public class Main {
    static int[][] insert(int[][] iv, int[] nw) {
        List<int[]> res = new ArrayList<>();
        int i = 0, n = iv.length;
        while (i < n && iv[i][1] < nw[0]) res.add(iv[i++]);
        int s = nw[0], e = nw[1];
        while (i < n && iv[i][0] <= e) { s = Math.min(s, iv[i][0]); e = Math.max(e, iv[i][1]); i++; }
        res.add(new int[]{s, e});
        while (i < n) res.add(iv[i++]);
        return res.toArray(new int[0][]);
    }

    public static void main(String[] args) {
        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 3}, {6, 9}}, new int[]{2, 5})));
        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 2}, {3, 5}, {6, 7}, {8, 10}, {12, 16}}, new int[]{4, 8})));
    }
}
```

**Expected output:**

```text
[[1, 5], [6, 9]]
[[1, 2], [3, 10], [12, 16]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | append, sort, then merge. | O(n log n) | O(n) |
| Optimal | Three phases: add intervals ending before new.start; merge those with start <= new.end into new; add the rest. | O(n) | O(n) |

### Key trick

The input is already sorted, so no sort is needed.

### Follow-ups interviewers ask

- Many inserts? Use a TreeMap keyed by start.
- Remove Interval (LeetCode 1272): split overlapping intervals.

## Real project use

Calendar apps merge busy slots and find free time, meeting-room booking systems count overlapping bookings, databases merge overlapping index ranges, and video players merge downloaded byte ranges.

## Common mistakes

- Using < vs <= wrongly for touching intervals.
- Forgetting to add the merged new interval.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>Why O(n) and not O(log n)?</summary>
Binary search finds the spot in O(log n), but building the output list is still O(n).
</details>

## Quick revision

- **Problem:** Insert a new interval into a sorted, non-overlapping list and merge if needed.
- **Brute force:** append, sort, then merge. O(n log n).
- **Optimal:** Three phases: add intervals ending before new.start; merge those with start <= new.end into new; add the rest. O(n) time, O(n) space.
- **Key trick:** The input is already sorted, so no sort is needed.
