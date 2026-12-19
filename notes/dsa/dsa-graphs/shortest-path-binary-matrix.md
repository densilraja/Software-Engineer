# Shortest Path in Binary Matrix

> **Level:** Intermediate · Find the shortest clear path from the top-left to the bottom-right of a 0/1 grid, moving in 8 directions.

## In one line

Find the shortest clear path from the top-left to the bottom-right of a 0/1 grid, moving in 8 directions.

## Real-life analogy

A delivery rider in a crowded market where some lanes are blocked. BFS is like spreading out one step at a time in every direction at once; the first rider to reach the exit took the fewest steps.

## Why it exists

- **Without it:** the brute force way is to DFS every possible path and keep the shortest. That takes exponential time and O(n²) extra space.
- **With it:** BFS from (0,0), marking cells visited when they are enqueued; each BFS level is one more step. Return the level when (n-1, n-1) is dequeued. That takes O(n²) time and O(n²) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **(0,0)** → **BFS queue** (`level 1: (0,0)`): [[0,0,0],[1,1,0],[1,1,0]]: start counts as 1 cell. _(steps = 1, queue = (0,0))_
2. **BFS queue** (`level 2: (0,1)`): Only (0,1) is open around the start. _(steps = 2, queue = (0,1))_
3. **BFS queue** (`level 3: (0,2), (1,2)`): Both reached diagonally or sideways from (0,1). _(steps = 3, queue = (0,2) (1,2))_
4. **BFS queue** → **(2,2)** (`level 4: (2,2)`): (1,2) steps down to the exit. _(steps = 4)_
5. **(2,2)** → **Answer** (`4`): The first time BFS reaches the exit is the shortest path.

## Small example

**Problem** (Medium · LeetCode 1091): Given an n x n grid of 0 (open) and 1 (blocked), return the length (number of cells) of the shortest path from (0,0) to (n-1,n-1) moving in any of 8 directions through 0 cells, or -1.

**Examples:**

- `[[0,1],[1,0]]                 →  2`
- `[[0,0,0],[1,1,0],[1,1,0]]     →  4`
- `[[1,0,0],[1,1,0],[1,1,0]]     →  -1`

```java
public class Main {
    static int shortestPathBinaryMatrix(int[][] grid) {
        int n = grid.length;
        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;
        int[][] dirs = {{-1,-1},{-1,0},{-1,1},{0,-1},{0,1},{1,-1},{1,0},{1,1}};
        Deque<int[]> q = new ArrayDeque<>();
        q.offer(new int[]{0, 0});
        grid[0][0] = 1;                                   // mark visited
        int steps = 1;
        while (!q.isEmpty()) {
            for (int size = q.size(); size > 0; size--) {
                int[] cell = q.poll();
                if (cell[0] == n - 1 && cell[1] == n - 1) return steps;
                for (int[] d : dirs) {
                    int r = cell[0] + d[0], c = cell[1] + d[1];
                    if (r >= 0 && c >= 0 && r < n && c < n && grid[r][c] == 0) {
                        grid[r][c] = 1;
                        q.offer(new int[]{r, c});
                    }
                }
            }
            steps++;
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 1}, {1, 0}}));
        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 0, 0}, {1, 1, 0}, {1, 1, 0}}));
        System.out.println(shortestPathBinaryMatrix(new int[][]{{1, 0, 0}, {1, 1, 0}, {1, 1, 0}}));
    }
}
```

**Expected output:**

```text
2
4
-1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DFS every possible path and keep the shortest. | exponential | O(n²) |
| Optimal | BFS from (0,0), marking cells visited when they are enqueued; each BFS level is one more step. Return the level when (n-1, n-1) is dequeued. | O(n²) | O(n²) |

### Key trick

On an unweighted grid, BFS reaches every cell first by a shortest path.

### Follow-ups interviewers ask

- Weighted cells? Use Dijkstra.
- Faster in practice? A* with the Chebyshev distance as the heuristic, or bidirectional BFS.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Not checking that the start or end cell is blocked.
- Marking visited when dequeuing instead of enqueuing, which adds the same cell many times.
- Counting edges instead of cells (the answer counts cells, so the start is 1).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n²) time and O(n²) extra space.
</details>

<details><summary>Why not DFS?</summary>
DFS finds a path, not the shortest one, unless it explores every path, which is exponential.
</details>

## Quick revision

- **Problem:** Find the shortest clear path from the top-left to the bottom-right of a 0/1 grid, moving in 8 directions.
- **Brute force:** DFS every possible path and keep the shortest. exponential.
- **Optimal:** BFS from (0,0), marking cells visited when they are enqueued; each BFS level is one more step. Return the level when (n-1, n-1) is dequeued. O(n²) time, O(n²) space.
- **Key trick:** On an unweighted grid, BFS reaches every cell first by a shortest path.
