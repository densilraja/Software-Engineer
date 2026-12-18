# Network Delay Time

> **Level:** Intermediate · Find how long a signal from node k takes to reach every node.

## In one line

Find how long a signal from node k takes to reach every node.

## Real-life analogy

A message sent from head office through branch offices. Each office forwards it along roads with known travel times; the last office to receive it decides the total time.

## Why it exists

- **Without it:** the brute force way is to Bellman-Ford relaxing all edges n - 1 times. That takes O(V · E) time and O(V) extra space.
- **With it:** Dijkstra from k; answer = max(dist), or -1 if any node is unreachable. That takes O(E log V) time and O(V + E) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **source k = 2** → **min-heap** (`pop node 2`): Edges to 1 and 3 cost 1. _(dist = [∞,1,0,1,∞])_
2. **min-heap** → **dist[]** (`pop node 1`): No outgoing edges. _(popped = 1)_
3. **min-heap** → **dist[]** (`pop node 3`): 3 → 4 costs 1: dist[4] = 2. _(dist = [∞,1,0,1,2])_
4. **dist[]** → **max dist** (`max = 2`): Node 4 gets it last.

## Small example

**Problem** (Medium · LeetCode 743): Given directed weighted edges `times[i] = [u, v, w]`, `n` nodes (1..n) and source `k`, return the time for all nodes to receive the signal, or -1.

**Examples:**

- `times [[2,1,1],[2,3,1],[3,4,1]], n 4, k 2  →  2`
- `times [[1,2,1]], n 2, k 2                  →  -1`

```java
public class Main {
    static int networkDelayTime(int[][] times, int n, int k) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});
        int[] dist = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[k] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        pq.add(new int[]{0, k});
        while (!pq.isEmpty()) {
            int[] top = pq.poll();
            if (top[0] > dist[top[1]]) continue;
            for (int[] e : adj.get(top[1]))
                if (top[0] + e[1] < dist[e[0]]) { dist[e[0]] = top[0] + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }
        }
        int ans = 0;
        for (int i = 1; i <= n; i++) {
            if (dist[i] == Integer.MAX_VALUE) return -1;
            ans = Math.max(ans, dist[i]);
        }
        return ans;
    }

    public static void main(String[] args) {
        System.out.println(networkDelayTime(new int[][]{{2, 1, 1}, {2, 3, 1}, {3, 4, 1}}, 4, 2));
        System.out.println(networkDelayTime(new int[][]{{1, 2, 1}}, 2, 2));
    }
}
```

**Expected output:**

```text
2
-1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | Bellman-Ford relaxing all edges n - 1 times. | O(V · E) | O(V) |
| Optimal | Dijkstra from k; answer = max(dist), or -1 if any node is unreachable. | O(E log V) | O(V + E) |

### Key trick

Everyone receives the signal at their shortest distance; the slowest one is the answer.

### Follow-ups interviewers ask

- Path with Maximum Probability (LeetCode 1514): Dijkstra with a max-heap on products.
- A* adds a heuristic to Dijkstra for maps.

## Real project use

Google Maps and ride-hailing apps run Dijkstra-style searches (A*, contraction hierarchies) for routes, internet routing protocols like OSPF use Dijkstra and RIP uses Bellman-Ford, and network or power-grid designers use minimum spanning trees to connect sites with the least cable.

## Common mistakes

- Returning the sum of distances.
- 1-indexed nodes with 0-indexed arrays.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(E log V) time and O(V + E) extra space.
</details>

<details><summary>Why max?</summary>
The signal spreads in parallel; the total time is when the last node gets it.
</details>

## Quick revision

- **Problem:** Find how long a signal from node k takes to reach every node.
- **Brute force:** Bellman-Ford relaxing all edges n - 1 times. O(V · E).
- **Optimal:** Dijkstra from k; answer = max(dist), or -1 if any node is unreachable. O(E log V) time, O(V + E) space.
- **Key trick:** Everyone receives the signal at their shortest distance; the slowest one is the answer.
