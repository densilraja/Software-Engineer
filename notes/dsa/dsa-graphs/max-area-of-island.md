# Max Area of Island

> **Level:** Intermediate · Return the area of the largest island.

## In one line

Return the area of the largest island.

## Real-life analogy

Same as counting islands, but each time you paint an island you also count how many squares you painted.

## Why it exists

- **Without it:** the brute force way is to BFS from every land cell separately. That takes O((m·n)²) time and O(m·n) extra space.
- **With it:** DFS returns 1 + sum of DFS on 4 neighbours, sinking cells; track the max. That takes O(m · n) time and O(m · n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **scan cells** → **DFS area** (`(0,2)`): Island of (0,2), (1,2), (1,1). _(area = 3, best = 3)_
2. **DFS area** → **max area** (`best = 3`): First island sets the best.
3. **scan cells** → **DFS area** (`(3,0)`): Bottom row of four. _(area = 4)_
4. **DFS area** → **max area** (`best = 4`): Larger. _(best = 4)_
5. **max area** → **answer** (`4`): The bottom row is the largest island.

## Small example

**Problem** (Medium · LeetCode 695): Given a 0/1 grid, return the size of the largest 4-directionally connected group of 1s (0 if none).

**Examples:**

- `[[0,0,1,0],[0,1,1,0],[0,0,0,0],[1,1,1,1]]  →  4`

```java
public class Main {
    static int area(int[][] g, int r, int c) {
        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return 0;
        g[r][c] = 0;
        return 1 + area(g, r + 1, c) + area(g, r - 1, c) + area(g, r, c + 1) + area(g, r, c - 1);
    }
    static int maxAreaOfIsland(int[][] g) {
        int best = 0;
        for (int r = 0; r < g.length; r++)
            for (int c = 0; c < g[0].length; c++) best = Math.max(best, area(g, r, c));
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxAreaOfIsland(new int[][]{{0, 0, 1, 0}, {0, 1, 1, 0}, {0, 0, 0, 0}, {1, 1, 1, 1}}));
        System.out.println(maxAreaOfIsland(new int[][]{{0, 0}}));
    }
}
```

**Expected output:**

```text
4
0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | BFS from every land cell separately. | O((m·n)²) | O(m·n) |
| Optimal | DFS returns 1 + sum of DFS on 4 neighbours, sinking cells; track the max. | O(m · n) | O(m · n) |

### Key trick

Have the flood fill return a count instead of void.

### Follow-ups interviewers ask

- Making One Large Island (LeetCode 827)? Label islands with ids and sizes, then try flipping each 0.
- Perimeter of island (LeetCode 463)?

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Counting the same cell twice (sink it first).
- Using a global counter without resetting.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(m · n) extra space.
</details>

<details><summary>DFS or BFS?</summary>
Either. BFS avoids deep recursion on huge islands.
</details>

## Quick revision

- **Problem:** Return the area of the largest island.
- **Brute force:** BFS from every land cell separately. O((m·n)²).
- **Optimal:** DFS returns 1 + sum of DFS on 4 neighbours, sinking cells; track the max. O(m · n) time, O(m · n) space.
- **Key trick:** Have the flood fill return a count instead of void.
