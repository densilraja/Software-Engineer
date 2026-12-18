# DSA: Advanced Graphs

> **Level:** Advanced · When edges have weights, BFS no longer gives shortest paths. Dijkstra uses a min-heap to always expand the closest unfinished node; Bellman-Ford relaxes every edge repeatedly and handles negative weights; MST algorithms connect all nodes with the least total weight.

## In one line

When edges have weights, BFS no longer gives shortest paths. Dijkstra uses a min-heap to always expand the closest unfinished node; Bellman-Ford relaxes every edge repeatedly and handles negative weights; MST algorithms connect all nodes with the least total weight.

## Real-life analogy

Planning the cheapest trip across cities. Dijkstra is like always visiting the city you can reach most cheaply so far, confident no later route will beat it because costs only add up.

## Why it exists

- **Without it:** trying every path is exponential, and BFS ignores weights, so it picks the route with the fewest hops, not the cheapest.
- **With it:** Dijkstra runs in O(E log V), Bellman-Ford in O(V · E), and Prim/Kruskal in O(E log V).

## How it works

Each numbered step below matches one move in the animation above.

1. **min-heap** → **0** (`pop (0, 0)`): Relax 0 → 1 (4) and 0 → 2 (1). _(dist = [0,4,1,∞,∞])_
2. **0** → **2** (`pop (1, 2)`): 2 → 1 costs 1 + 2 = 3 < 4: improve. 2 → 3 = 6. _(dist = [0,3,1,6,∞])_
3. **2** → **1** (`pop (3, 1)`): 1 → 3 = 4 < 6: improve. _(dist = [0,3,1,4,∞])_
4. **min-heap** → **min-heap** (`pop (4, 1) stale`): dist[1] is already 3: skip.
5. **1** → **3** (`pop (4, 3)`): 3 → 4 = 7. _(dist = [0,3,1,4,7])_
6. **3** → **4** (`pop (7, 4)`): All final.

## Small example

Dijkstra with a PriorityQueue of [distance, node]; skip stale entries when popped.

```java
public class Main {
    public static void main(String[] args) {
        int n = 5;
        int[][] edges = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}, {3, 4, 3}};
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});

        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.add(new int[]{0, 0});
        while (!pq.isEmpty()) {
            int[] top = pq.poll();
            int d = top[0], u = top[1];
            if (d > dist[u]) continue;                      // stale entry
            for (int[] e : adj.get(u))
                if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }
        }
        System.out.println("shortest from 0: " + Arrays.toString(dist));
    }
}
```

**Expected output:**

```text
shortest from 0: [0, 3, 1, 4, 7]
```

## Hands-on: more code and commands

### How to recognise this pattern

- Weighted edges and 'cheapest', 'shortest time', 'minimum cost path'.
- Negative weights or 'at most k edges/stops': Bellman-Ford.
- Connect all points with minimum total cost: MST (Prim or Kruskal).
- Minimise the maximum edge on a path: Dijkstra with max instead of sum, or binary search + BFS.
- Use every edge exactly once: Eulerian path (Hierholzer's algorithm).

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Network Delay Time](#lesson=dsa-advanced-graphs/network-delay-time) | Medium | Dijkstra from k; answer = max(dist), or -1 if any node is unreachable. |
| 2 | [Cheapest Flights Within K Stops](#lesson=dsa-advanced-graphs/cheapest-flights-k-stops) | Medium | Bellman-Ford for k + 1 rounds. Each round copy prices, then relax every flight from the previous round's prices. |
| 3 | [Min Cost to Connect All Points](#lesson=dsa-advanced-graphs/min-cost-connect-points) | Medium | Prim's with an O(n²) array (dense graph): keep minDist to the tree for each point; repeatedly add the closest point and update. |
| 4 | [Swim in Rising Water](#lesson=dsa-advanced-graphs/swim-in-rising-water) | Hard | Dijkstra on cells with cost = max(cost so far, height of next cell). |
| 5 | [Alien Dictionary](#lesson=dsa-advanced-graphs/alien-dictionary) | Hard | For each adjacent pair, the first differing char gives edge a → b. Kahn's topological sort over all letters seen. Invalid if a cycle or a longer word comes before its own prefix. |
| 6 | [Reconstruct Itinerary](#lesson=dsa-advanced-graphs/reconstruct-itinerary) | Hard | Map airport → min-heap of destinations. DFS: while the airport has tickets, poll the smallest and recurse. After the loop, add the airport to the front of the route. |

## Real project use

Google Maps and ride-hailing apps run Dijkstra-style searches (A*, contraction hierarchies) for routes, internet routing protocols like OSPF use Dijkstra and RIP uses Bellman-Ford, and network or power-grid designers use minimum spanning trees to connect sites with the least cable.

## Common mistakes

- Using Dijkstra with negative edges (it can finalise a node too early).
- Not skipping stale heap entries (correct but slower).
- Overflow when adding to Integer.MAX_VALUE.
- In Bellman-Ford with a stop limit, relaxing from the array you're updating (copy it each round).

## Interview corner

<details><summary>Why does Dijkstra fail with negative edges?</summary>
It assumes that once a node is the closest in the heap, no other path can be shorter. A negative edge found later could make it shorter.
</details>

<details><summary>Prim or Kruskal?</summary>
Kruskal (sort edges + Union-Find) is simple for edge lists. Prim (heap from a start node) suits dense graphs or adjacency lists.
</details>

## Quick revision

- **Dijkstra:** min-heap of (dist, node), O(E log V), no negative edges.
- **Bellman-Ford:** relax all edges V - 1 times, O(V · E), handles negatives.
- **Kruskal:** sort edges, Union-Find, skip edges that join the same set.
- **Prim:** grow from one node, always add the cheapest edge leaving the tree.
