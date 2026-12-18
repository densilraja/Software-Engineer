# Walls and Gates

> **Level:** Intermediate · Fill each empty room with its distance to the nearest gate.

## In one line

Fill each empty room with its distance to the nearest gate.

## Real-life analogy

Fire exits in a building: every exit sends out a wave at the same time, and the first wave to reach a room tells you how far that room is from safety.

## Why it exists

- **Without it:** the brute force way is to BFS from every room to find the nearest gate. That takes O((m·n)²) time and O(m·n) extra space.
- **With it:** Queue all gates; BFS sets rooms[n] = rooms[cur] + 1 only when the neighbour is still INF. That takes O(m · n) time and O(m · n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **all gates** → **BFS wave** (`(0,2) and (3,0)`): Two gates start together. _(level = 0)_
2. **BFS wave** → **INF room** (`(0,3), (1,2), (2,0)`): Distance 1. _(level = 1)_
3. **BFS wave** → **INF room** (`(1,1), (2,2), (1,0)`): Distance 2. _(level = 2)_
4. **BFS wave** → **INF room** (`(0,0), (3,2)`): Distance 3, then (3,3) gets 4. _(level = 4)_
5. **INF room** → **filled grid** (`filled`): Each room set exactly once.

## Small example

**Problem** (Medium · LeetCode 286): Grid: -1 wall, 0 gate, INF empty room. Replace each INF with the distance to its nearest gate (stay INF if unreachable).

**Examples:**

- `[[INF,-1,0,INF],[INF,INF,INF,-1],[INF,-1,INF,-1],[0,-1,INF,INF]]`
- `→ [[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]`

```java
public class Main {
    static final int INF = Integer.MAX_VALUE;

    static void wallsAndGates(int[][] g) {
        int R = g.length, C = g[0].length;
        Deque<int[]> q = new ArrayDeque<>();
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (g[r][c] == 0) q.add(new int[]{r, c});
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int r = cur[0] + d[0], c = cur[1] + d[1];
                if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != INF) continue;
                g[r][c] = g[cur[0]][cur[1]] + 1;
                q.add(new int[]{r, c});
            }
        }
    }

    public static void main(String[] args) {
        int[][] g = {{INF, -1, 0, INF}, {INF, INF, INF, -1}, {INF, -1, INF, -1}, {0, -1, INF, INF}};
        wallsAndGates(g);
        System.out.println(Arrays.deepToString(g));
    }
}
```

**Expected output:**

```text
[[3, -1, 0, 1], [2, 2, 1, -1], [1, -1, 2, -1], [0, -1, 3, 4]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | BFS from every room to find the nearest gate. | O((m·n)²) | O(m·n) |
| Optimal | Queue all gates; BFS sets rooms[n] = rooms[cur] + 1 only when the neighbour is still INF. | O(m · n) | O(m · n) |

### Key trick

The first time BFS reaches a room is the shortest distance from any gate.

### Follow-ups interviewers ask

- 01 Matrix (LeetCode 542): distance to nearest 0.
- As the farthest from land (LeetCode 1162).

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- BFS from each room separately.
- Overwriting a smaller distance.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(m · n) extra space.
</details>

<details><summary>Why only update INF cells?</summary>
Any cell already set was reached earlier, so it already has its shortest distance.
</details>

## Quick revision

- **Problem:** Fill each empty room with its distance to the nearest gate.
- **Brute force:** BFS from every room to find the nearest gate. O((m·n)²).
- **Optimal:** Queue all gates; BFS sets rooms[n] = rooms[cur] + 1 only when the neighbour is still INF. O(m · n) time, O(m · n) space.
- **Key trick:** The first time BFS reaches a room is the shortest distance from any gate.
