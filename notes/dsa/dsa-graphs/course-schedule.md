# Course Schedule

> **Level:** Intermediate · Decide whether all courses can be finished given prerequisite pairs.

## In one line

Decide whether all courses can be finished given prerequisite pairs.

## Real-life analogy

Getting dressed: socks before shoes, shirt before tie. If the rules said shoes before socks and socks before shoes, you could never finish.

## Why it exists

- **Without it:** the brute force way is to try all orders. That takes O(n!) time and O(n) extra space.
- **With it:** Build graph b → a with in-degrees. Queue courses with in-degree 0, pop, reduce neighbours' in-degrees. If you pop all n, there's no cycle. That takes O(V + E) time and O(V + E) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **in-degrees** → **queue of in-degree 0** (`course 0 free`): 4 courses: 0 → 1 → 2 → 3 → 1. In-degrees [0,2,1,1]. _(indeg = [0,2,1,1], taken = 0)_
2. **queue of in-degree 0** → **take course** (`take 0`): Course 1's in-degree drops to 1. _(indeg = [0,1,1,1], taken = 1)_
3. **take course** → **queue of in-degree 0** (`queue empty`): 1, 2, 3 wait on each other in a cycle.
4. **queue of in-degree 0** → **all taken?** (`1 of 4 → false`): A cycle blocks the rest.

## Small example

**Problem** (Medium · LeetCode 207 · Blind 75): Given `numCourses` and pairs [a, b] meaning b must be taken before a, return `true` if all courses can be finished.

**Examples:**

- `2, [[1,0]]        →  true`
- `2, [[1,0],[0,1]]  →  false`

```java
public class Main {
    static boolean canFinish(int n, int[][] pre) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }
        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        int taken = 0;
        while (!q.isEmpty()) {
            int u = q.poll(); taken++;
            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
        }
        return taken == n;
    }

    public static void main(String[] args) {
        System.out.println(canFinish(2, new int[][]{{1, 0}}) + " " + canFinish(2, new int[][]{{1, 0}, {0, 1}}));
        System.out.println(canFinish(4, new int[][]{{1, 0}, {2, 1}, {3, 2}, {1, 3}}));
    }
}
```

**Expected output:**

```text
true false
false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try all orders. | O(n!) | O(n) |
| Optimal | Build graph b → a with in-degrees. Queue courses with in-degree 0, pop, reduce neighbours' in-degrees. If you pop all n, there's no cycle. | O(V + E) | O(V + E) |

### Key trick

A cycle means some courses never reach in-degree 0.

### Follow-ups interviewers ask

- Return an order? Course Schedule II.
- Parallel semesters (LeetCode 1136)? BFS levels.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Reversing the edge direction.
- Using a single visited set in DFS (needs a 'visiting' state).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(V + E) time and O(V + E) extra space. DFS with three colours (unvisited, visiting, done) also detects cycles.
</details>

<details><summary>Where is this used?</summary>
Build tools (Maven, Gradle), package managers and spreadsheet recalculation all topologically sort dependencies.
</details>

## Quick revision

- **Problem:** Decide whether all courses can be finished given prerequisite pairs.
- **Brute force:** try all orders. O(n!).
- **Optimal:** Build graph b → a with in-degrees. Queue courses with in-degree 0, pop, reduce neighbours' in-degrees. If you pop all n, there's no cycle. O(V + E) time, O(V + E) space.
- **Key trick:** A cycle means some courses never reach in-degree 0.
