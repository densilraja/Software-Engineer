# Minimum Interval to Include Each Query

> **Level:** Advanced · For each query point, find the size of the smallest interval containing it.

## In one line

For each query point, find the size of the smallest interval containing it.

## Real-life analogy

For each address on a street, find the smallest delivery zone that covers it. Walk down the street in order, adding zones as they start and dropping zones that have ended.

## Why it exists

- **Without it:** the brute force way is to for each query scan all intervals. That takes O(n · q) time and O(1) extra space.
- **With it:** Sort intervals by start and queries by value (keep original indices). For each query: push intervals with l <= q as (size, r); pop while top.r < q; answer is top.size. That takes O((n + q) log n) time and O(n + q) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next query (sorted)** → **push started intervals** (`q 2`): Push [1,4] (4) and [2,4] (3). _(q = 2, heap = {3,4}, ans = 3)_
2. **next query (sorted)** → **push started intervals** (`q 3`): Push [3,6] (4). Top is still size 3. _(q = 3, heap = {3,4,4}, ans = 3)_
3. **next query (sorted)** → **push started intervals** (`q 4`): Push [4,4] (1). _(q = 4, heap = {1,3,4,4}, ans = 1)_
4. **next query (sorted)** → **pop ended ones** (`q 5`): Pop [4,4], [2,4], [1,4] (they end before 5). _(q = 5, heap = {4}, ans = 4)_
5. **pop ended ones** → **top size** (`[3,3,1,4]`): Answers back in query order.

## Small example

**Problem** (Hard · LeetCode 1851): Given `intervals[i] = [l, r]` (size r - l + 1) and `queries`, return for each query the smallest size of an interval with l <= q <= r, or -1.

**Examples:**

- `intervals [[1,4],[2,4],[3,6],[4,4]], queries [2,3,4,5]  →  [3,3,1,4]`
- `intervals [[2,3],[2,5],[1,8],[20,25]], queries [2,19,5,22]  →  [2,-1,4,6]`

```java
public class Main {
    static int[] minInterval(int[][] iv, int[] queries) {
        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));
        Integer[] order = new Integer[queries.length];
        for (int i = 0; i < order.length; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(queries[a], queries[b]));
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);  // [size, end]
        int[] ans = new int[queries.length];
        int i = 0;
        for (int qi : order) {
            int q = queries[qi];
            while (i < iv.length && iv[i][0] <= q) { pq.add(new int[]{iv[i][1] - iv[i][0] + 1, iv[i][1]}); i++; }
            while (!pq.isEmpty() && pq.peek()[1] < q) pq.poll();
            ans[qi] = pq.isEmpty() ? -1 : pq.peek()[0];
        }
        return ans;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(minInterval(new int[][]{{1, 4}, {2, 4}, {3, 6}, {4, 4}}, new int[]{2, 3, 4, 5})));
        System.out.println(Arrays.toString(minInterval(new int[][]{{2, 3}, {2, 5}, {1, 8}, {20, 25}}, new int[]{2, 19, 5, 22})));
    }
}
```

**Expected output:**

```text
[3, 3, 1, 4]
[2, -1, 4, 6]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each query scan all intervals. | O(n · q) | O(1) |
| Optimal | Sort intervals by start and queries by value (keep original indices). For each query: push intervals with l <= q as (size, r); pop while top.r < q; answer is top.size. | O((n + q) log n) | O(n + q) |

### Key trick

Offline processing: answer queries in sorted order, then put answers back in original order.

### Follow-ups interviewers ask

- Online queries? Segment tree over coordinates.
- Count intervals covering each point? Sweep line with a difference array.

## Real project use

Calendar apps merge busy slots and find free time, meeting-room booking systems count overlapping bookings, databases merge overlapping index ranges, and video players merge downloaded byte ranges.

## Common mistakes

- Losing the original query order.
- Popping intervals by size instead of by end.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O((n + q) log n) time and O(n + q) extra space.
</details>

<details><summary>Why is lazy removal OK?</summary>
An interval that ended stays useless for all later (bigger) queries, so it can be popped whenever it reaches the top.
</details>

## Quick revision

- **Problem:** For each query point, find the size of the smallest interval containing it.
- **Brute force:** for each query scan all intervals. O(n · q).
- **Optimal:** Sort intervals by start and queries by value (keep original indices). For each query: push intervals with l <= q as (size, r); pop while top.r < q; answer is top.size. O((n + q) log n) time, O(n + q) space.
- **Key trick:** Offline processing: answer queries in sorted order, then put answers back in original order.
