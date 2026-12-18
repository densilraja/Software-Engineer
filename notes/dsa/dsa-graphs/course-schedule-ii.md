# Course Schedule II

> **Level:** Intermediate · Return an order to take all courses, or an empty array if impossible.

## In one line

Return an order to take all courses, or an empty array if impossible.

## Real-life analogy

Writing a recipe's steps in an order that respects 'do this before that' notes.

## Why it exists

- **Without it:** the brute force way is to try permutations until one is valid. That takes O(n! · E) time and O(n) extra space.
- **With it:** Kahn's BFS; append each popped node to the order. If order.length < n, return []. That takes O(V + E) time and O(V + E) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **in-degrees** → **ready queue** (`ready: 0`): In-degrees [0,1,1,2]. _(indeg = [0,1,1,2], order = [])_
2. **ready queue** → **order** (`take 0`): 1 and 2 become ready. _(indeg = [0,0,0,2], order = [0])_
3. **ready queue** → **order** (`take 1, take 2`): 3's in-degree drops to 0. _(indeg = [0,0,0,0], order = [0,1,2])_
4. **ready queue** → **order** (`take 3`): All four taken. _(order = [0,1,2,3])_
5. **order** → **result** (`[0,1,2,3]`): Valid order.

## Small example

**Problem** (Medium · LeetCode 210): Same input as Course Schedule; return any valid order or [].

**Examples:**

- `4, [[1,0],[2,0],[3,1],[3,2]]  →  [0,1,2,3] (or [0,2,1,3])`
- `2, [[1,0],[0,1]]              →  []`

```java
public class Main {
    static int[] findOrder(int n, int[][] pre) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }
        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        int[] order = new int[n];
        int k = 0;
        while (!q.isEmpty()) {
            int u = q.poll(); order[k++] = u;
            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
        }
        return k == n ? order : new int[0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(findOrder(4, new int[][]{{1, 0}, {2, 0}, {3, 1}, {3, 2}})));
        System.out.println(Arrays.toString(findOrder(2, new int[][]{{1, 0}, {0, 1}})));
    }
}
```

**Expected output:**

```text
[0, 1, 2, 3]
[]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try permutations until one is valid. | O(n! · E) | O(n) |
| Optimal | Kahn's BFS; append each popped node to the order. If order.length < n, return []. | O(V + E) | O(V + E) |

### Key trick

The pop order of Kahn's algorithm is a valid order.

### Follow-ups interviewers ask

- Alien Dictionary builds edges from word order then runs this.
- Lexicographically smallest order? Use a min-heap instead of a queue.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Returning a partial order when there's a cycle.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(V + E) time and O(V + E) extra space. DFS post-order reversed also gives a topological order.
</details>

<details><summary>Is the order unique?</summary>
Only if every step has exactly one course with in-degree 0.
</details>

## Quick revision

- **Problem:** Return an order to take all courses, or an empty array if impossible.
- **Brute force:** try permutations until one is valid. O(n! · E).
- **Optimal:** Kahn's BFS; append each popped node to the order. If order.length < n, return []. O(V + E) time, O(V + E) space.
- **Key trick:** The pop order of Kahn's algorithm is a valid order.
