# Rotting Oranges

> **Level:** Intermediate · Find how many minutes until every orange is rotten, or -1 if some never rot.

## In one line

Find how many minutes until every orange is rotten, or -1 if some never rot.

## Real-life analogy

A rumour spreading in an office: everyone who knows it tells their neighbours each minute. You want the minute the last person hears it.

## Why it exists

- **Without it:** the brute force way is to simulate minute by minute scanning the whole grid. That takes O((m·n)²) time and O(m·n) extra space.
- **With it:** Queue all rotten cells first. BFS level by level; each level is one minute. Count fresh cells and decrement as they rot. That takes O(m · n) time and O(m · n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **all rotten cells** → **fresh count** (`rotten (0,0), fresh 6`): [[2,1,1],[1,1,0],[0,1,1]]. _(minute = 0, fresh = 6)_
2. **BFS level** → **fresh count** (`(0,1), (1,0)`): Minute 1. _(minute = 1, fresh = 4)_
3. **BFS level** → **fresh count** (`(0,2), (1,1)`): Minute 2. _(minute = 2, fresh = 2)_
4. **BFS level** → **fresh count** (`(2,1)`): Minute 3. _(minute = 3, fresh = 1)_
5. **BFS level** → **minutes** (`(2,2) → 4`): Minute 4: none fresh. _(minute = 4, fresh = 0)_

## Small example

**Problem** (Medium · LeetCode 994): Grid: 0 empty, 1 fresh, 2 rotten. Each minute fresh oranges next to rotten ones rot. Return minutes until none are fresh, or -1.

**Examples:**

- `[[2,1,1],[1,1,0],[0,1,1]]  →  4`
- `[[2,1,1],[0,1,1],[1,0,1]]  →  -1`

```java
public class Main {
    static int orangesRotting(int[][] g) {
        int R = g.length, C = g[0].length, fresh = 0, minutes = 0;
        Deque<int[]> q = new ArrayDeque<>();
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
            if (g[r][c] == 2) q.add(new int[]{r, c});
            else if (g[r][c] == 1) fresh++;
        }
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty() && fresh > 0) {
            for (int i = q.size(); i > 0; i--) {
                int[] cur = q.poll();
                for (int[] d : dirs) {
                    int r = cur[0] + d[0], c = cur[1] + d[1];
                    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != 1) continue;
                    g[r][c] = 2; fresh--; q.add(new int[]{r, c});
                }
            }
            minutes++;
        }
        return fresh == 0 ? minutes : -1;
    }

    public static void main(String[] args) {
        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}));
        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}));
        System.out.println(orangesRotting(new int[][]{{0, 2}}));
    }
}
```

**Expected output:**

```text
4
-1
0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | simulate minute by minute scanning the whole grid. | O((m·n)²) | O(m·n) |
| Optimal | Queue all rotten cells first. BFS level by level; each level is one minute. Count fresh cells and decrement as they rot. | O(m · n) | O(m · n) |

### Key trick

Start BFS from all sources at once.

### Follow-ups interviewers ask

- Walls and Gates and 01 Matrix (LeetCode 542) use the same multi-source BFS.
- Shortest bridge (LeetCode 934): DFS one island, BFS to the other.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Counting a minute after the last level (off by one).
- Returning 0 vs -1 wrongly when there are no fresh oranges.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(m · n) extra space.
</details>

<details><summary>Why multi-source?</summary>
All rotten oranges spread at the same time; starting BFS from each separately would double count.
</details>

## Quick revision

- **Problem:** Find how many minutes until every orange is rotten, or -1 if some never rot.
- **Brute force:** simulate minute by minute scanning the whole grid. O((m·n)²).
- **Optimal:** Queue all rotten cells first. BFS level by level; each level is one minute. Count fresh cells and decrement as they rot. O(m · n) time, O(m · n) space.
- **Key trick:** Start BFS from all sources at once.
