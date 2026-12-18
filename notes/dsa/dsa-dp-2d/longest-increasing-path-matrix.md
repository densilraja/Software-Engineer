# Longest Increasing Path in a Matrix

> **Level:** Advanced · Find the longest strictly increasing path moving in 4 directions in a matrix.

## In one line

Find the longest strictly increasing path moving in 4 directions in a matrix.

## Real-life analogy

Hiking uphill on a terrain map, always stepping to a higher neighbouring square. You remember the longest climb from each square so you never redo it.

## Why it exists

- **Without it:** the brute force way is to DFS from every cell without memo. That takes O(4^(m·n)) worst time and O(m · n) extra space.
- **With it:** memo[r][c] = 1 + max(memo of strictly bigger neighbours). DFS from every cell, reuse memo. That takes O(m · n) time and O(m · n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **cell** → **bigger neighbours** (`9s`): [[9,9,4],[6,6,8],[2,1,1]]: no bigger neighbour, memo 1. _(memo9 = 1)_
2. **cell** → **bigger neighbours** (`6 at (1,0)`): 9 above: memo 2. _(memo6 = 2)_
3. **cell** → **bigger neighbours** (`2 at (2,0)`): 6 above: memo 3. _(memo2 = 3)_
4. **cell** → **bigger neighbours** (`1 at (2,1)`): Neighbour 2 has memo 3: memo 4. _(memo1 = 4)_
5. **memo** → **max over cells** (`4`): 1 → 2 → 6 → 9.

## Small example

**Problem** (Hard · LeetCode 329): Given an m × n `matrix`, return the length of the longest increasing path (up/down/left/right, no wrap).

**Examples:**

- `[[9,9,4],[6,6,8],[2,1,1]]  →  4 (1, 2, 6, 9)`
- `[[3,4,5],[3,2,6],[2,2,1]]  →  4 (3, 4, 5, 6)`

```java
public class Main {
    static int[][] memo;
    static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    static int dfs(int[][] m, int r, int c) {
        if (memo[r][c] != 0) return memo[r][c];
        int best = 1;
        for (int[] d : DIRS) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nc >= 0 && nr < m.length && nc < m[0].length && m[nr][nc] > m[r][c])
                best = Math.max(best, 1 + dfs(m, nr, nc));
        }
        return memo[r][c] = best;
    }
    static int longestIncreasingPath(int[][] m) {
        memo = new int[m.length][m[0].length];
        int ans = 0;
        for (int r = 0; r < m.length; r++) for (int c = 0; c < m[0].length; c++) ans = Math.max(ans, dfs(m, r, c));
        return ans;
    }

    public static void main(String[] args) {
        System.out.println(longestIncreasingPath(new int[][]{{9, 9, 4}, {6, 6, 8}, {2, 1, 1}}));
        System.out.println(longestIncreasingPath(new int[][]{{3, 4, 5}, {3, 2, 6}, {2, 2, 1}}));
    }
}
```

**Expected output:**

```text
4
4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DFS from every cell without memo. | O(4^(m·n)) worst | O(m · n) |
| Optimal | memo[r][c] = 1 + max(memo of strictly bigger neighbours). DFS from every cell, reuse memo. | O(m · n) | O(m · n) |

### Key trick

Strictly increasing means no cycles, so the graph is a DAG and memo is safe.

### Follow-ups interviewers ask

- Topological sort by out-degree (peeling layers) is the BFS version.
- Number of increasing paths (LeetCode 2328): sum instead of max.

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Needing a visited set (not needed; increasing order prevents cycles).
- Allowing equal neighbours.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(m · n) extra space.
</details>

<details><summary>Why is it O(m · n)?</summary>
Each cell's memo is computed once and checks 4 neighbours.
</details>

## Quick revision

- **Problem:** Find the longest strictly increasing path moving in 4 directions in a matrix.
- **Brute force:** DFS from every cell without memo. O(4^(m·n)) worst.
- **Optimal:** memo[r][c] = 1 + max(memo of strictly bigger neighbours). DFS from every cell, reuse memo. O(m · n) time, O(m · n) space.
- **Key trick:** Strictly increasing means no cycles, so the graph is a DAG and memo is safe.
