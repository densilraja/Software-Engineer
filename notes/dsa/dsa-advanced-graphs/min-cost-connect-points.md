# Min Cost to Connect All Points

> **Level:** Intermediate · Connect all points with the smallest total Manhattan distance.

## In one line

Connect all points with the smallest total Manhattan distance.

## Real-life analogy

Laying network cable between offices so every office is connected, using the least cable in total.

## Why it exists

- **Without it:** the brute force way is to try every spanning tree. That takes exponential time and O(n²) extra space.
- **With it:** Prim's with an O(n²) array (dense graph): keep minDist to the tree for each point; repeatedly add the closest point and update. That takes O(n²) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **tree so far** → **minDist to tree** (`add (0,0)`): minDist: (2,2) 4, (3,10) 13, (5,2) 7, (7,0) 7. _(total = 0)_
2. **minDist to tree** → **add closest point** (`add (2,2) +4`): (5,2) now 3 away. _(total = 4)_
3. **minDist to tree** → **add closest point** (`add (5,2) +3`): (7,0) now 4 away. _(total = 7)_
4. **minDist to tree** → **add closest point** (`add (7,0) +4`): 4 away from (5,2). _(total = 11)_
5. **minDist to tree** → **add closest point** (`add (3,10) +9`): Closest to (2,2): 1 + 8 = 9. _(total = 20)_
6. **add closest point** → **total cost** (`20`): All five connected.

## Small example

**Problem** (Medium · LeetCode 1584): Given `points[i] = [x, y]`, the cost between two points is |x1 - x2| + |y1 - y2|. Return the minimum cost to connect all points.

**Examples:**

- `[[0,0],[2,2],[3,10],[5,2],[7,0]]  →  20`
- `[[3,12],[-2,5],[-4,1]]            →  18`

```java
public class Main {
    static int minCostConnectPoints(int[][] p) {
        int n = p.length, total = 0;
        int[] minDist = new int[n];
        boolean[] in = new boolean[n];
        Arrays.fill(minDist, Integer.MAX_VALUE);
        minDist[0] = 0;
        for (int added = 0; added < n; added++) {
            int u = -1;
            for (int i = 0; i < n; i++) if (!in[i] && (u == -1 || minDist[i] < minDist[u])) u = i;
            in[u] = true;
            total += minDist[u];
            for (int v = 0; v < n; v++) if (!in[v]) {
                int d = Math.abs(p[u][0] - p[v][0]) + Math.abs(p[u][1] - p[v][1]);
                minDist[v] = Math.min(minDist[v], d);
            }
        }
        return total;
    }

    public static void main(String[] args) {
        System.out.println(minCostConnectPoints(new int[][]{{0, 0}, {2, 2}, {3, 10}, {5, 2}, {7, 0}}));
        System.out.println(minCostConnectPoints(new int[][]{{3, 12}, {-2, 5}, {-4, 1}}));
    }
}
```

**Expected output:**

```text
20
18
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every spanning tree. | exponential | O(n²) |
| Optimal | Prim's with an O(n²) array (dense graph): keep minDist to the tree for each point; repeatedly add the closest point and update. | O(n²) | O(n) |

### Key trick

For a complete graph, array-based Prim beats a heap.

### Follow-ups interviewers ask

- Critical and pseudo-critical MST edges (LeetCode 1489).
- Euclidean distances? Same algorithm with doubles.

## Real project use

Google Maps and ride-hailing apps run Dijkstra-style searches (A*, contraction hierarchies) for routes, internet routing protocols like OSPF use Dijkstra and RIP uses Bellman-Ford, and network or power-grid designers use minimum spanning trees to connect sites with the least cable.

## Common mistakes

- Building n² edges into a heap (slow and heavy).
- Counting the start point's 0 cost wrongly.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n²) time and O(n) extra space. Kruskal: build all n² edges, sort, Union-Find: O(n² log n).
</details>

<details><summary>Why does greedy work for MST?</summary>
Cut property: the cheapest edge crossing any cut between the tree and the rest is always safe to add.
</details>

## Quick revision

- **Problem:** Connect all points with the smallest total Manhattan distance.
- **Brute force:** try every spanning tree. exponential.
- **Optimal:** Prim's with an O(n²) array (dense graph): keep minDist to the tree for each point; repeatedly add the closest point and update. O(n²) time, O(n) space.
- **Key trick:** For a complete graph, array-based Prim beats a heap.
