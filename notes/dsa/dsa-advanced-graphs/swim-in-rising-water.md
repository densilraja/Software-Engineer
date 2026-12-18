# Swim in Rising Water

> **Level:** Advanced · Find the earliest time you can swim from the top-left to the bottom-right of a grid of heights.

## In one line

Find the earliest time you can swim from the top-left to the bottom-right of a grid of heights.

## Real-life analogy

A flooded valley where water rises 1 unit per hour. You can only cross a square once the water covers it. The best route is the one whose highest square is lowest.

## Why it exists

- **Without it:** the brute force way is to try every t from 0 up and BFS each time. That takes O(n² · n²) time and O(n²) extra space.
- **With it:** Dijkstra on cells with cost = max(cost so far, height of next cell). That takes O(n² log n) time and O(n²) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **min-heap by time** → **cell** (`(0,0) t 0`): [[0,2],[1,3]]. _(t = 0)_
2. **cell** → **max(time, height)** (`push (1,0) t 1, (0,1) t 2`): Cost is the max height on the path. _(heap = {1,2})_
3. **min-heap by time** → **cell** (`pop (1,0) t 1`): Push (1,1) with max(1, 3) = 3. _(heap = {2,3})_
4. **min-heap by time** → **cell** (`pop (0,1) t 2`): (1,1) again with 3. _(heap = {3,3})_
5. **min-heap by time** → **time at target** (`pop (1,1) t 3`): Target reached at time 3. _(t = 3)_

## Small example

**Problem** (Hard · LeetCode 778): Given n × n `grid` of distinct heights, at time t you can be in any cell with height <= t and swim instantly between such neighbours. Return the least t to reach (n-1, n-1).

**Examples:**

- `[[0,2],[1,3]]  →  3`
- `[[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]  →  16`

```java
public class Main {
    static int swimInWater(int[][] g) {
        int n = g.length;
        boolean[][] seen = new boolean[n][n];
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);   // [time, r, c]
        pq.add(new int[]{g[0][0], 0, 0});
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int t = cur[0], r = cur[1], c = cur[2];
            if (r == n - 1 && c == n - 1) return t;
            if (seen[r][c]) continue;
            seen[r][c] = true;
            for (int[] d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc]) continue;
                pq.add(new int[]{Math.max(t, g[nr][nc]), nr, nc});
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(swimInWater(new int[][]{{0, 2}, {1, 3}}));
        System.out.println(swimInWater(new int[][]{{0, 1, 2, 3, 4}, {24, 23, 22, 21, 5}, {12, 13, 14, 15, 16}, {11, 17, 18, 19, 20}, {10, 9, 8, 7, 6}}));
    }
}
```

**Expected output:**

```text
3
16
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every t from 0 up and BFS each time. | O(n² · n²) | O(n²) |
| Optimal | Dijkstra on cells with cost = max(cost so far, height of next cell). | O(n² log n) | O(n²) |

### Key trick

Replace 'sum of edges' with 'max along the path'; Dijkstra still works because the max never decreases.

### Follow-ups interviewers ask

- Path With Minimum Effort (LeetCode 1631): max of absolute differences.
- Bottleneck shortest path in networks.

## Real project use

Google Maps and ride-hailing apps run Dijkstra-style searches (A*, contraction hierarchies) for routes, internet routing protocols like OSPF use Dijkstra and RIP uses Bellman-Ford, and network or power-grid designers use minimum spanning trees to connect sites with the least cable.

## Common mistakes

- Using BFS by steps (ignores heights).
- Forgetting the start cell's own height.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n² log n) time and O(n²) extra space. Binary search on t + BFS, or Union-Find adding cells in height order, also work.
</details>

<details><summary>Why is Dijkstra still valid?</summary>
The path cost (max height) can only stay the same or grow when you extend it, which is the property Dijkstra needs.
</details>

## Quick revision

- **Problem:** Find the earliest time you can swim from the top-left to the bottom-right of a grid of heights.
- **Brute force:** try every t from 0 up and BFS each time. O(n² · n²).
- **Optimal:** Dijkstra on cells with cost = max(cost so far, height of next cell). O(n² log n) time, O(n²) space.
- **Key trick:** Replace 'sum of edges' with 'max along the path'; Dijkstra still works because the max never decreases.
