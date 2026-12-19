# Number of Provinces

> **Level:** Intermediate · Count groups of cities that are connected directly or through other cities.

## In one line

Count groups of cities that are connected directly or through other cities.

## Real-life analogy

Friend circles in a college: if A knows B and B knows C, all three are in one circle even if A never met C. Count the circles.

## Why it exists

- **Without it:** the brute force way is to for every pair, run a search to see if they are connected, then group them. That takes O(n³) time and O(n) extra space.
- **With it:** For each unvisited city, start a DFS that marks its whole province, and count how many DFS starts you made. That takes O(n²) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **city 0** (`new DFS from 0`): [[1,1,0],[1,1,0],[0,0,1]]: city 0 is unvisited, so a province starts. _(provinces = 1)_
2. **city 0** → **city 1** (`0 - 1 connected`): DFS marks city 1 in the same province. _(seen = 0, 1)_
3. **city 1** (`skip 1`): City 1 is already seen, so no new province.
4. **city 2** (`new DFS from 2`): City 2 has no links to 0 or 1. _(provinces = 2, seen = 0, 1, 2)_
5. **city 2** → **Provinces** (`2`): Two DFS starts means two provinces.

## Small example

**Problem** (Medium · LeetCode 547): Given an n x n matrix `isConnected` where `isConnected[i][j] = 1` means city i and city j are directly connected, return the number of provinces (connected groups).

**Examples:**

- `[[1,1,0],[1,1,0],[0,0,1]]  →  2`
- `[[1,0,0],[0,1,0],[0,0,1]]  →  3`

```java
public class Main {
    static int findCircleNum(int[][] isConnected) {
        int n = isConnected.length, provinces = 0;
        boolean[] seen = new boolean[n];
        for (int i = 0; i < n; i++) {
            if (seen[i]) continue;
            provinces++;
            dfs(isConnected, i, seen);
        }
        return provinces;
    }

    static void dfs(int[][] g, int city, boolean[] seen) {
        seen[city] = true;
        for (int next = 0; next < g.length; next++)
            if (g[city][next] == 1 && !seen[next]) dfs(g, next, seen);
    }

    public static void main(String[] args) {
        System.out.println(findCircleNum(new int[][]{{1, 1, 0}, {1, 1, 0}, {0, 0, 1}}));
        System.out.println(findCircleNum(new int[][]{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}}));
        System.out.println(findCircleNum(new int[][]{{1, 0, 0, 1}, {0, 1, 1, 0}, {0, 1, 1, 1}, {1, 0, 1, 1}}));
    }
}
```

**Expected output:**

```text
2
3
1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for every pair, run a search to see if they are connected, then group them. | O(n³) | O(n) |
| Optimal | For each unvisited city, start a DFS that marks its whole province, and count how many DFS starts you made. | O(n²) | O(n) |

### Key trick

Number of provinces = number of times you start a fresh DFS from an unvisited city.

### Follow-ups interviewers ask

- Edges arrive over time (a stream of friendships)? Union-Find: count drops by 1 on each successful union.
- Graph given as an edge list? Build an adjacency list first; then O(V + E).

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Treating it like a grid problem and walking up/down/left/right; the matrix is an adjacency matrix.
- Forgetting to mark the start city visited.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n²) time and O(n) extra space. Union-Find with path compression is also O(n² α(n)).
</details>

<details><summary>DFS or Union-Find, which would you choose?</summary>
DFS is simplest for a fixed matrix. Union-Find shines when connections are added over time and you need the count after each one.
</details>

## Quick revision

- **Problem:** Count groups of cities that are connected directly or through other cities.
- **Brute force:** for every pair, run a search to see if they are connected, then group them. O(n³).
- **Optimal:** For each unvisited city, start a DFS that marks its whole province, and count how many DFS starts you made. O(n²) time, O(n) space.
- **Key trick:** Number of provinces = number of times you start a fresh DFS from an unvisited city.
