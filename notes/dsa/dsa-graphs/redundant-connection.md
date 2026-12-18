# Redundant Connection

> **Level:** Intermediate · Find the edge that, when removed, turns the graph back into a tree.

## In one line

Find the edge that, when removed, turns the graph back into a tree.

## Real-life analogy

Adding roads one at a time between towns. The first road that connects two towns that were already reachable is the extra one.

## Why it exists

- **Without it:** the brute force way is to remove each edge and check if the rest is a tree. That takes O(E · (V + E)) time and O(V + E) extra space.
- **With it:** Union-Find in input order; return the first edge whose endpoints already share a root. That takes O(E · α(n)) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next edge** → **find roots** (`1-2, 2-3, 3-4`): All merge: one set {1,2,3,4}. _(sets = {1,2,3,4} {5})_
2. **next edge** → **find roots** (`1-4`): find(1) == find(4).
3. **same root?** → **redundant edge** (`[1, 4]`): This edge closes the cycle.

## Small example

**Problem** (Medium · LeetCode 684): A tree with n nodes had one extra edge added. Return the edge that can be removed (the last one in input order if several work).

**Examples:**

- `[[1,2],[1,3],[2,3]]              →  [2,3]`
- `[[1,2],[2,3],[3,4],[1,4],[1,5]]  →  [1,4]`

```java
public class Main {
    static int[] parent;
    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }

    static int[] findRedundantConnection(int[][] edges) {
        parent = new int[edges.length + 1];
        for (int i = 0; i < parent.length; i++) parent[i] = i;
        for (int[] e : edges) {
            int a = find(e[0]), b = find(e[1]);
            if (a == b) return e;
            parent[a] = b;
        }
        return new int[0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(findRedundantConnection(new int[][]{{1, 2}, {1, 3}, {2, 3}})));
        System.out.println(Arrays.toString(findRedundantConnection(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 4}, {1, 5}})));
    }
}
```

**Expected output:**

```text
[2, 3]
[1, 4]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | remove each edge and check if the rest is a tree. | O(E · (V + E)) | O(V + E) |
| Optimal | Union-Find in input order; return the first edge whose endpoints already share a root. | O(E · α(n)) | O(n) |

### Key trick

That edge closes the only cycle, and it's the last cycle edge in input order.

### Follow-ups interviewers ask

- Directed version (LeetCode 685) also handles a node with two parents.
- Minimum spanning tree (Kruskal) skips such edges.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- 1-indexed nodes with a size-n array (use n + 1).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(E · α(n)) time and O(n) extra space.
</details>

<details><summary>Why is the first failing union the answer?</summary>
Before it, the edges form a forest. It's the edge that completes the cycle, and all earlier cycle edges appear before it.
</details>

## Quick revision

- **Problem:** Find the edge that, when removed, turns the graph back into a tree.
- **Brute force:** remove each edge and check if the rest is a tree. O(E · (V + E)).
- **Optimal:** Union-Find in input order; return the first edge whose endpoints already share a root. O(E · α(n)) time, O(n) space.
- **Key trick:** That edge closes the only cycle, and it's the last cycle edge in input order.
