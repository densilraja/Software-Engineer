# Pacific Atlantic Water Flow

> **Level:** Intermediate · Find cells from which water can flow to both oceans.

## In one line

Find cells from which water can flow to both oceans.

## Real-life analogy

Instead of pouring water from every hilltop and watching where it runs, you start at each sea and walk uphill to see which land the sea can be reached from.

## Why it exists

- **Without it:** the brute force way is to DFS from every cell to check both oceans. That takes O((m·n)²) time and O(m·n) extra space.
- **With it:** DFS from all Pacific border cells moving to neighbours with height >= current; same for Atlantic. Return cells in both sets. That takes O(m · n) time and O(m · n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **Pacific border** → **climb to >= height** (`from top and left`): Mark every cell the Pacific can reach going uphill. _(pacific = marked)_
2. **Atlantic border** → **climb to >= height** (`from bottom and right`): Same for the Atlantic. _(atlantic = marked)_
3. **climb to >= height** → **in both sets** (`(2,2) height 5`): The peak reaches both. _(cell = (2,2))_
4. **climb to >= height** → **in both sets** (`(0,4), (4,0)`): Corners touch both oceans directly.
5. **in both sets** → **in both sets** (`7 cells`): Intersection of the two sets. _(cells = 7)_

## Small example

**Problem** (Medium · LeetCode 417 · Blind 75): Water flows to neighbours with height <= current. Pacific touches the top and left edges, Atlantic the bottom and right. Return cells that can reach both.

**Examples:**

- `[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]`
- `→ [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]`

```java
public class Main {
    static int R, C;
    static void dfs(int[][] h, boolean[][] seen, int r, int c, int prev) {
        if (r < 0 || c < 0 || r >= R || c >= C || seen[r][c] || h[r][c] < prev) return;
        seen[r][c] = true;
        dfs(h, seen, r + 1, c, h[r][c]); dfs(h, seen, r - 1, c, h[r][c]);
        dfs(h, seen, r, c + 1, h[r][c]); dfs(h, seen, r, c - 1, h[r][c]);
    }
    static List<List<Integer>> pacificAtlantic(int[][] h) {
        R = h.length; C = h[0].length;
        boolean[][] pac = new boolean[R][C], atl = new boolean[R][C];
        for (int r = 0; r < R; r++) { dfs(h, pac, r, 0, 0); dfs(h, atl, r, C - 1, 0); }
        for (int c = 0; c < C; c++) { dfs(h, pac, 0, c, 0); dfs(h, atl, R - 1, c, 0); }
        List<List<Integer>> res = new ArrayList<>();
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (pac[r][c] && atl[r][c]) res.add(List.of(r, c));
        return res;
    }

    public static void main(String[] args) {
        int[][] h = {{1, 2, 2, 3, 5}, {3, 2, 3, 4, 4}, {2, 4, 5, 3, 1}, {6, 7, 1, 4, 5}, {5, 1, 1, 2, 4}};
        System.out.println(pacificAtlantic(h));
    }
}
```

**Expected output:**

```text
[[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DFS from every cell to check both oceans. | O((m·n)²) | O(m·n) |
| Optimal | DFS from all Pacific border cells moving to neighbours with height >= current; same for Atlantic. Return cells in both sets. | O(m · n) | O(m · n) |

### Key trick

Reverse the direction: flow uphill from the ocean.

### Follow-ups interviewers ask

- Multi-source BFS is the same idea (Rotting Oranges, Walls and Gates).
- Trapping Rain Water II uses a heap from the border.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Using > instead of >= (equal heights let water flow).
- Running a search per cell.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(m · n) extra space.
</details>

<details><summary>Why reverse the flow?</summary>
From the ocean you do two searches total; from each cell you'd do m·n searches.
</details>

## Quick revision

- **Problem:** Find cells from which water can flow to both oceans.
- **Brute force:** DFS from every cell to check both oceans. O((m·n)²).
- **Optimal:** DFS from all Pacific border cells moving to neighbours with height >= current; same for Atlantic. Return cells in both sets. O(m · n) time, O(m · n) space.
- **Key trick:** Reverse the direction: flow uphill from the ocean.
