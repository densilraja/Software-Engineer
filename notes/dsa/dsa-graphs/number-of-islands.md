# Number of Islands

> **Level:** Intermediate · Count groups of connected '1' cells in a grid.

## In one line

Count groups of connected '1' cells in a grid.

## Real-life analogy

Looking at a map from above and painting each island a colour. Each time you find unpainted land, you paint the whole island and add one to the count.

## Why it exists

- **Without it:** the brute force way is to for each land cell, BFS without marking and compare sets. That takes O((m·n)²) time and O(m·n) extra space.
- **With it:** Scan cells; on '1', count++ and DFS/BFS turning connected land to '0'. That takes O(m · n) time and O(m · n) worst-case stack extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **scan cells** → **found '1'** (`(0,0)`): New island. _(islands = 1)_
2. **found '1'** → **flood fill to '0'** (`sink 4 cells`): (0,0) (0,1) (1,0) (1,1). _(sunk = 4)_
3. **scan cells** → **found '1'** (`(2,2)`): Second island, one cell. _(islands = 2, sunk = 5)_
4. **scan cells** → **found '1'** (`(3,3)`): Third island: (3,3) and (3,4). _(islands = 3, sunk = 7)_
5. **flood fill to '0'** → **islands** (`3`): Every cell checked once.

## Small example

**Problem** (Medium · LeetCode 200 · Blind 75): Given a grid of '1' (land) and '0' (water), return the number of islands (land connected horizontally or vertically).

**Examples:**

- `[[1,1,0,0,0],[1,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1]]  →  3`

```java
public class Main {
    static int numIslands(char[][] g) {
        int count = 0;
        for (int r = 0; r < g.length; r++)
            for (int c = 0; c < g[0].length; c++)
                if (g[r][c] == '1') { count++; sink(g, r, c); }
        return count;
    }
    static void sink(char[][] g, int r, int c) {
        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
        g[r][c] = '0';
        sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);
    }

    public static void main(String[] args) {
        char[][] g = {"11000".toCharArray(), "11000".toCharArray(), "00100".toCharArray(), "00011".toCharArray()};
        System.out.println(numIslands(g));
    }
}
```

**Expected output:**

```text
3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each land cell, BFS without marking and compare sets. | O((m·n)²) | O(m·n) |
| Optimal | Scan cells; on '1', count++ and DFS/BFS turning connected land to '0'. | O(m · n) | O(m · n) worst-case stack |

### Key trick

Sinking visited land avoids a separate visited array.

### Follow-ups interviewers ask

- Count distinct island shapes (LeetCode 694)? Record the DFS path.
- Islands added one by one (LeetCode 305)? Union-Find.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Counting diagonal neighbours.
- Modifying the grid when the interviewer says not to (use visited[][]).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(m · n) worst-case stack extra space.
</details>

<details><summary>Why is it O(m · n)?</summary>
Each cell is sunk once and checks 4 neighbours.
</details>

## Quick revision

- **Problem:** Count groups of connected '1' cells in a grid.
- **Brute force:** for each land cell, BFS without marking and compare sets. O((m·n)²).
- **Optimal:** Scan cells; on '1', count++ and DFS/BFS turning connected land to '0'. O(m · n) time, O(m · n) worst-case stack space.
- **Key trick:** Sinking visited land avoids a separate visited array.
