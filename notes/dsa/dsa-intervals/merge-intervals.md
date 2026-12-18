# Merge Intervals

> **Level:** Intermediate · Merge all overlapping intervals.

## In one line

Merge all overlapping intervals.

## Real-life analogy

Combining overlapping shifts on a staff roster into continuous blocks of cover.

## Why it exists

- **Without it:** the brute force way is to repeatedly merge any overlapping pair until none remain. That takes O(n²) time and O(n) extra space.
- **With it:** Sort by start. For each interval, if it starts <= last.end, set last.end = max(last.end, end); else append. That takes O(n log n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **sorted list** → **last merged** (`[1,3]`): Start the result. _(res = [1,3])_
2. **start <= last.end?** → **last merged** (`[2,6]: 2 <= 3`): Extend to [1,6]. _(res = [1,6])_
3. **start <= last.end?** → **merged** (`[8,10]: 8 > 6`): New block. _(res = [1,6] [8,10])_
4. **start <= last.end?** → **merged** (`[15,18]`): New block. _(res = [1,6] [8,10] [15,18])_

## Small example

**Problem** (Medium · LeetCode 56 · Blind 75): Given `intervals`, merge all overlapping ones and return the result.

**Examples:**

- `[[1,3],[2,6],[8,10],[15,18]]  →  [[1,6],[8,10],[15,18]]`
- `[[1,4],[4,5]]                →  [[1,5]]`

```java
public class Main {
    static int[][] merge(int[][] iv) {
        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        for (int[] x : iv) {
            if (!res.isEmpty() && x[0] <= res.get(res.size() - 1)[1])
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], x[1]);
            else res.add(new int[]{x[0], x[1]});
        }
        return res.toArray(new int[0][]);
    }

    public static void main(String[] args) {
        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 3}, {2, 6}, {8, 10}, {15, 18}})));
        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 4}, {4, 5}})) + " " + Arrays.deepToString(merge(new int[][]{{1, 10}, {2, 3}})));
    }
}
```

**Expected output:**

```text
[[1, 6], [8, 10], [15, 18]]
[[1, 5]] [[1, 10]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | repeatedly merge any overlapping pair until none remain. | O(n²) | O(n) |
| Optimal | Sort by start. For each interval, if it starts <= last.end, set last.end = max(last.end, end); else append. | O(n log n) | O(n) |

### Key trick

After sorting, an interval can only overlap the last merged one.

### Follow-ups interviewers ask

- Interval List Intersections (LeetCode 986): two pointers.
- Employee Free Time (LeetCode 759): merge all, then gaps.

## Real project use

Calendar apps merge busy slots and find free time, meeting-room booking systems count overlapping bookings, databases merge overlapping index ranges, and video players merge downloaded byte ranges.

## Common mistakes

- Setting last.end = end instead of max (fails on [1,10],[2,3]).
- Not sorting.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) time and O(n) extra space.
</details>

<details><summary>Why max for the end?</summary>
A later-starting interval can be completely inside the current one.
</details>

## Quick revision

- **Problem:** Merge all overlapping intervals.
- **Brute force:** repeatedly merge any overlapping pair until none remain. O(n²).
- **Optimal:** Sort by start. For each interval, if it starts <= last.end, set last.end = max(last.end, end); else append. O(n log n) time, O(n) space.
- **Key trick:** After sorting, an interval can only overlap the last merged one.
