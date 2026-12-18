# Cheapest Flights Within K Stops

> **Level:** Intermediate · Find the cheapest flight route from src to dst using at most k stops.

## In one line

Find the cheapest flight route from src to dst using at most k stops.

## Real-life analogy

Booking flights with a rule: at most k layovers. Each round you allow one more flight and see which cities got cheaper.

## Why it exists

- **Without it:** the brute force way is to DFS all paths with up to k + 1 edges. That takes O(n^(k+1)) time and O(k) extra space.
- **With it:** Bellman-Ford for k + 1 rounds. Each round copy prices, then relax every flight from the previous round's prices. That takes O(k · E) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **round r** → **copy prices** (`start`): price = [0, ∞, ∞, ∞]. _(round = 0, price = [0,∞,∞,∞])_
2. **copy prices** → **relax all flights** (`round 1`): Only 0 → 1 (100) is reachable. _(round = 1, price = [0,100,∞,∞])_
3. **copy prices** → **relax all flights** (`round 2`): 1 → 2 = 200, 1 → 3 = 700. 2 → 3 uses old ∞. _(round = 2, price = [0,100,200,700])_
4. **relax all flights** → **price[dst]** (`700`): With k = 1, 0 → 1 → 2 → 3 (400) needs 2 stops, so it's not allowed.

## Small example

**Problem** (Medium · LeetCode 787): Given `n` cities, `flights[i] = [from, to, price]`, `src`, `dst` and `k`, return the cheapest price with at most k stops, or -1.

**Examples:**

- `n 4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src 0, dst 3, k 1  →  700`
- `n 3, [[0,1,100],[1,2,100],[0,2,500]], 0 → 2, k 0                            →  500`

```java
public class Main {
    static int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
        int[] price = new int[n];
        Arrays.fill(price, Integer.MAX_VALUE);
        price[src] = 0;
        for (int round = 0; round <= k; round++) {
            int[] next = price.clone();
            for (int[] f : flights) {
                if (price[f[0]] == Integer.MAX_VALUE) continue;
                next[f[1]] = Math.min(next[f[1]], price[f[0]] + f[2]);
            }
            price = next;
        }
        return price[dst] == Integer.MAX_VALUE ? -1 : price[dst];
    }

    public static void main(String[] args) {
        int[][] f = {{0, 1, 100}, {1, 2, 100}, {2, 0, 100}, {1, 3, 600}, {2, 3, 200}};
        System.out.println(findCheapestPrice(4, f, 0, 3, 1));
        int[][] g = {{0, 1, 100}, {1, 2, 100}, {0, 2, 500}};
        System.out.println(findCheapestPrice(3, g, 0, 2, 1) + " " + findCheapestPrice(3, g, 0, 2, 0));
    }
}
```

**Expected output:**

```text
700
200 500
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DFS all paths with up to k + 1 edges. | O(n^(k+1)) | O(k) |
| Optimal | Bellman-Ford for k + 1 rounds. Each round copy prices, then relax every flight from the previous round's prices. | O(k · E) | O(n) |

### Key trick

Copying the array each round stops a single round from chaining two flights.

### Follow-ups interviewers ask

- No stop limit? Plain Dijkstra.
- Detect negative cycles? Run one more round and see if anything improves.

## Real project use

Google Maps and ride-hailing apps run Dijkstra-style searches (A*, contraction hierarchies) for routes, internet routing protocols like OSPF use Dijkstra and RIP uses Bellman-Ford, and network or power-grid designers use minimum spanning trees to connect sites with the least cable.

## Common mistakes

- Relaxing in place (uses more flights than allowed).
- Plain Dijkstra without tracking stops (can prune the valid cheaper-with-fewer-stops path).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(k · E) time and O(n) extra space. BFS by stops or Dijkstra on (cost, node, stops) also work.
</details>

<details><summary>Why k + 1 rounds?</summary>
k stops means k + 1 flights, and each round adds one flight.
</details>

## Quick revision

- **Problem:** Find the cheapest flight route from src to dst using at most k stops.
- **Brute force:** DFS all paths with up to k + 1 edges. O(n^(k+1)).
- **Optimal:** Bellman-Ford for k + 1 rounds. Each round copy prices, then relax every flight from the previous round's prices. O(k · E) time, O(n) space.
- **Key trick:** Copying the array each round stops a single round from chaining two flights.
