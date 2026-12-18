# Number of Connected Components

> **Level:** Intermediate · Count the connected groups in an undirected graph.

## In one line

Count the connected groups in an undirected graph.

## Real-life analogy

Counting friend circles: everyone starts alone, and each friendship that links two separate circles merges them into one.

## Why it exists

- **Without it:** the brute force way is to DFS from each unvisited node and count starts. That takes O(V + E) time and O(V + E) extra space.
- **With it:** Union-Find with path compression and union by rank; components = n - successful unions. That takes O(E · α(n)) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **n singletons** → **next edge** (`5 components`): {0} {1} {2} {3} {4}. _(comps = 5)_
2. **next edge** → **union if different** (`0-1, 1-2`): Two merges. _(comps = 3)_
3. **next edge** → **union if different** (`3-4`): One more. _(comps = 2)_
4. **union if different** → **components** (`2`): {0,1,2} and {3,4}.

## Small example

**Problem** (Medium · LeetCode 323 · Blind 75): Given `n` nodes and undirected `edges`, return the number of connected components.

**Examples:**

- `5, [[0,1],[1,2],[3,4]]          →  2`
- `5, [[0,1],[1,2],[2,3],[3,4]]   →  1`

```java
public class Main {
    static int[] parent, rank;
    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }
    static boolean union(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (rank[a] < rank[b]) { int t = a; a = b; b = t; }
        parent[b] = a;
        if (rank[a] == rank[b]) rank[a]++;
        return true;
    }

    static int countComponents(int n, int[][] edges) {
        parent = new int[n]; rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int comps = n;
        for (int[] e : edges) if (union(e[0], e[1])) comps--;
        return comps;
    }

    public static void main(String[] args) {
        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {3, 4}}));
        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {3, 4}}));
    }
}
```

**Expected output:**

```text
2
1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DFS from each unvisited node and count starts. | O(V + E) | O(V + E) |
| Optimal | Union-Find with path compression and union by rank; components = n - successful unions. | O(E · α(n)) | O(n) |

### Key trick

Count merges instead of walking the graph.

### Follow-ups interviewers ask

- Number of Provinces (LeetCode 547) uses an adjacency matrix.
- Accounts Merge (LeetCode 721) unions emails.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Counting unions that join nodes already in the same set.
- No path compression (slow on long chains).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(E · α(n)) time and O(n) extra space.
</details>

<details><summary>What is α(n)?</summary>
The inverse Ackermann function; it's at most 4 for any realistic n, so operations are effectively O(1).
</details>

## Quick revision

- **Problem:** Count the connected groups in an undirected graph.
- **Brute force:** DFS from each unvisited node and count starts. O(V + E).
- **Optimal:** Union-Find with path compression and union by rank; components = n - successful unions. O(E · α(n)) time, O(n) space.
- **Key trick:** Count merges instead of walking the graph.
