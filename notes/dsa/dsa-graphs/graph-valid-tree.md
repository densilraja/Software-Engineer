# Graph Valid Tree

> **Level:** Intermediate · Check if n nodes and some undirected edges form a tree.

## In one line

Check if n nodes and some undirected edges form a tree.

## Real-life analogy

A road network is a tree if every town is reachable and there's exactly one route between any two towns (no loops).

## Why it exists

- **Without it:** the brute force way is to DFS from 0 checking for revisits through non-parent edges, then check all visited. That takes O(V + E) time and O(V + E) extra space.
- **With it:** If edges != n - 1 return false. Union-Find: if two endpoints already share a root, it's a cycle. That takes O(E · α(n)) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **edges == n - 1?** → **Union-Find** (`4 edges, n = 5`): Right count. _(edges = 4)_
2. **Union-Find** → **Union-Find** (`union 0-1, 0-2, 0-3`): All different roots. _(sets = 2)_
3. **Union-Find** → **same root?** (`union 1-4`): Different roots: merge. _(sets = 1)_
4. **same root?** → **tree?** (`true`): Second example has 5 edges: false immediately.

## Small example

**Problem** (Medium · LeetCode 261 · Blind 75): Given `n` and undirected `edges`, return `true` if they form a valid tree (connected, no cycles).

**Examples:**

- `5, [[0,1],[0,2],[0,3],[1,4]]         →  true`
- `5, [[0,1],[1,2],[2,3],[1,3],[1,4]]   →  false`

```java
public class Main {
    static int[] parent;
    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }

    static boolean validTree(int n, int[][] edges) {
        if (edges.length != n - 1) return false;
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (int[] e : edges) {
            int a = find(e[0]), b = find(e[1]);
            if (a == b) return false;               // already connected: cycle
            parent[a] = b;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(validTree(5, new int[][]{{0, 1}, {0, 2}, {0, 3}, {1, 4}}));
        System.out.println(validTree(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {1, 3}, {1, 4}}));
    }
}
```

**Expected output:**

```text
true
false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DFS from 0 checking for revisits through non-parent edges, then check all visited. | O(V + E) | O(V + E) |
| Optimal | If edges != n - 1 return false. Union-Find: if two endpoints already share a root, it's a cycle. | O(E · α(n)) | O(n) |

### Key trick

A tree has exactly n - 1 edges; with that many edges, no cycle implies connected.

### Follow-ups interviewers ask

- Redundant Connection returns the edge that makes the cycle.
- Number of Connected Components uses the same Union-Find.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Only checking for cycles (a forest has no cycles but isn't connected).
- Treating edges as directed.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(E · α(n)) time and O(n) extra space.
</details>

<details><summary>Why does n - 1 edges + no cycle mean connected?</summary>
A forest with c components has n - c edges, so n - 1 edges means c = 1.
</details>

## Quick revision

- **Problem:** Check if n nodes and some undirected edges form a tree.
- **Brute force:** DFS from 0 checking for revisits through non-parent edges, then check all visited. O(V + E).
- **Optimal:** If edges != n - 1 return false. Union-Find: if two endpoints already share a root, it's a cycle. O(E · α(n)) time, O(n) space.
- **Key trick:** A tree has exactly n - 1 edges; with that many edges, no cycle implies connected.
