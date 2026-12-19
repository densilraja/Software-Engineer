# DSA: Graphs

> **Level:** Advanced · A graph is a set of nodes connected by edges. Store it as an adjacency list, then explore with DFS (go deep) or BFS (go level by level, which also finds shortest paths in unweighted graphs).

## In one line

A graph is a set of nodes connected by edges. Store it as an adjacency list, then explore with DFS (go deep) or BFS (go level by level, which also finds shortest paths in unweighted graphs).

## Real-life analogy

A city map: junctions are nodes and roads are edges. DFS is exploring one street to its end before turning back; BFS is spreading out from your house one block at a time.

## Why it exists

- **Without it:** you treat each cell or item separately and miss the connections, or revisit the same nodes again and again.
- **With it:** a visited set makes each node and edge processed once: O(V + E).

## How it works

Each numbered step below matches one move in the animation above.

1. **queue** → **node 0** (`start at 0`): dist[0] = 0. _(queue = [0])_
2. **node 0** → **nodes 1, 2** (`visit 1, 2`): Neighbours of 0. _(queue = [1,2])_
3. **nodes 1, 2** → **nodes 3, 4** (`visit 3, 4`): From 1 and 2. _(queue = [3,4])_
4. **nodes 3, 4** → **node 5** (`visit 5`): From 4. _(queue = [5])_
5. **node 5** → **queue** (`[0,1,1,2,2,3]`): Each node's first visit is its shortest distance. _(queue = [])_

## Small example

Build an adjacency list from edges, then run BFS from a start node to get distances.

```java
public class Main {
    public static void main(String[] args) {
        int n = 6;
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 4}, {4, 5}};
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }

        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        Deque<Integer> q = new ArrayDeque<>(List.of(0));
        dist[0] = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }
        }
        System.out.println("BFS distances from 0: " + Arrays.toString(dist));
    }
}
```

**Expected output:**

```text
BFS distances from 0: [0, 1, 1, 2, 2, 3]
```

## Hands-on: more code and commands

### How to recognise this pattern

- Grid of cells with neighbours (islands, rotting oranges, flood fill).
- Explicit edges or relationships (courses, friends, flights).
- "Minimum steps" in an unweighted graph: BFS.
- Dependencies or ordering: topological sort (Kahn's BFS or DFS).
- "Are these connected?" or cycle detection in undirected graphs: Union-Find.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Number of Islands](#lesson=dsa-graphs/number-of-islands) | Medium | Scan cells; on '1', count++ and DFS/BFS turning connected land to '0'. |
| 2 | [Clone Graph](#lesson=dsa-graphs/clone-graph) | Medium | map old → new. clone(n): if in map return it; else create, store, then clone each neighbour. |
| 3 | [Max Area of Island](#lesson=dsa-graphs/max-area-of-island) | Medium | DFS returns 1 + sum of DFS on 4 neighbours, sinking cells; track the max. |
| 4 | [Pacific Atlantic Water Flow](#lesson=dsa-graphs/pacific-atlantic) | Medium | DFS from all Pacific border cells moving to neighbours with height >= current; same for Atlantic. Return cells in both sets. |
| 5 | [Surrounded Regions](#lesson=dsa-graphs/surrounded-regions) | Medium | DFS from border O's marking them 'S'. Then flip remaining O → X and S → O. |
| 6 | [Rotting Oranges](#lesson=dsa-graphs/rotting-oranges) | Medium | Queue all rotten cells first. BFS level by level; each level is one minute. Count fresh cells and decrement as they rot. |
| 7 | [Walls and Gates](#lesson=dsa-graphs/walls-and-gates) | Medium | Queue all gates; BFS sets rooms[n] = rooms[cur] + 1 only when the neighbour is still INF. |
| 8 | [Course Schedule](#lesson=dsa-graphs/course-schedule) | Medium | Build graph b → a with in-degrees. Queue courses with in-degree 0, pop, reduce neighbours' in-degrees. If you pop all n, there's no cycle. |
| 9 | [Course Schedule II](#lesson=dsa-graphs/course-schedule-ii) | Medium | Kahn's BFS; append each popped node to the order. If order.length < n, return []. |
| 10 | [Graph Valid Tree](#lesson=dsa-graphs/graph-valid-tree) | Medium | If edges != n - 1 return false. Union-Find: if two endpoints already share a root, it's a cycle. |
| 11 | [Number of Connected Components](#lesson=dsa-graphs/connected-components) | Medium | Union-Find with path compression and union by rank; components = n - successful unions. |
| 12 | [Redundant Connection](#lesson=dsa-graphs/redundant-connection) | Medium | Union-Find in input order; return the first edge whose endpoints already share a root. |
| 13 | [Number of Provinces](#lesson=dsa-graphs/number-of-provinces) | Medium | For each unvisited city, start a DFS that marks its whole province, and count how many DFS starts you made. |
| 14 | [Shortest Path in Binary Matrix](#lesson=dsa-graphs/shortest-path-binary-matrix) | Medium | BFS from (0,0), marking cells visited when they are enqueued; each BFS level is one more step. Return the level when (n-1, n-1) is dequeued. |
| 15 | [Word Ladder](#lesson=dsa-graphs/word-ladder) | Hard | BFS from beginWord. For each word try changing each position to a-z; if in the set, enqueue and remove it from the set. |

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Marking visited when popping instead of when pushing in BFS (nodes get queued many times).
- Forgetting graphs can be disconnected (loop over all nodes).
- Recursion depth on big grids (use BFS or an explicit stack).
- Treating a directed graph as undirected.

## Interview corner

<details><summary>DFS or BFS?</summary>
BFS for shortest path in unweighted graphs and level-by-level spread. DFS for connectivity, cycle detection and anything with backtracking. Either works for counting components.
</details>

<details><summary>Adjacency list or matrix?</summary>
List for sparse graphs (most interview problems): O(V + E) space. Matrix for dense graphs or O(1) edge checks: O(V²) space.
</details>

## Quick revision

- **Cost:** O(V + E) for DFS/BFS.
- **BFS:** queue, mark visited on push, gives shortest steps.
- **Topological sort:** in-degree 0 queue (Kahn); a leftover node means a cycle.
- **Union-Find:** find with path compression, union by rank, near O(1).
