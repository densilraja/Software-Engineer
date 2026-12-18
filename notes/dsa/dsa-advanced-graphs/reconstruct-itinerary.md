# Reconstruct Itinerary

> **Level:** Advanced · Use every ticket exactly once starting from JFK, returning the lexically smallest itinerary.

## In one line

Use every ticket exactly once starting from JFK, returning the lexically smallest itinerary.

## Real-life analogy

Tracing a route through a set of one-way tickets. If you get stuck at an airport, that airport must be the end of the trip, so you write it down last and back up.

## Why it exists

- **Without it:** the brute force way is to backtracking over sorted destinations until all tickets are used. That takes O(E^d) worst case time and O(E) extra space.
- **With it:** Map airport → min-heap of destinations. DFS: while the airport has tickets, poll the smallest and recurse. After the loop, add the airport to the front of the route. That takes O(E log E) time and O(E) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **current airport** → **smallest ticket** (`JFK → KUL`): [[JFK,KUL],[JFK,NRT],[NRT,JFK]]: KUL is smaller. _(at = KUL)_
2. **smallest ticket** → **no tickets left** (`KUL: stuck`): Dead end, so KUL must be last. _(route = [KUL])_
3. **current airport** → **smallest ticket** (`back at JFK → NRT`): Use the remaining ticket. _(at = NRT)_
4. **smallest ticket** → **no tickets left** (`NRT → JFK, stuck`): JFK has no tickets left. _(route = [JFK,KUL])_
5. **no tickets left** → **route (built backwards)** (`[JFK,NRT,JFK,KUL]`): Post-order put the dead end last.

## Small example

**Problem** (Hard · LeetCode 332): Given `tickets[i] = [from, to]`, reconstruct the itinerary starting at JFK that uses all tickets once; if several exist, return the smallest in lexical order.

**Examples:**

- `[[MUC,LHR],[JFK,MUC],[SFO,SJC],[LHR,SFO]]  →  [JFK,MUC,LHR,SFO,SJC]`
- `[[JFK,SFO],[JFK,ATL],[SFO,ATL],[ATL,JFK],[ATL,SFO]]  →  [JFK,ATL,JFK,SFO,ATL,SFO]`

```java
public class Main {
    static Map<String, PriorityQueue<String>> g;
    static LinkedList<String> route;

    static List<String> findItinerary(List<List<String>> tickets) {
        g = new HashMap<>();
        route = new LinkedList<>();
        for (List<String> t : tickets) g.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).add(t.get(1));
        visit("JFK");
        return route;
    }
    static void visit(String a) {
        PriorityQueue<String> pq = g.get(a);
        while (pq != null && !pq.isEmpty()) visit(pq.poll());
        route.addFirst(a);
    }

    public static void main(String[] args) {
        System.out.println(findItinerary(List.of(List.of("MUC", "LHR"), List.of("JFK", "MUC"), List.of("SFO", "SJC"), List.of("LHR", "SFO"))));
        System.out.println(findItinerary(List.of(List.of("JFK", "SFO"), List.of("JFK", "ATL"), List.of("SFO", "ATL"), List.of("ATL", "JFK"), List.of("ATL", "SFO"))));
        System.out.println(findItinerary(List.of(List.of("JFK", "KUL"), List.of("JFK", "NRT"), List.of("NRT", "JFK"))));
    }
}
```

**Expected output:**

```text
[JFK, MUC, LHR, SFO, SJC]
[JFK, ATL, JFK, SFO, ATL, SFO]
[JFK, NRT, JFK, KUL]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | backtracking over sorted destinations until all tickets are used. | O(E^d) worst case | O(E) |
| Optimal | Map airport → min-heap of destinations. DFS: while the airport has tickets, poll the smallest and recurse. After the loop, add the airport to the front of the route. | O(E log E) | O(E) |

### Key trick

Post-order insertion handles dead ends automatically (Eulerian path).

### Follow-ups interviewers ask

- Valid Arrangement of Pairs (LeetCode 2097) is the same with a start-node search.
- Eulerian circuit exists when every node has equal in and out degree.

## Real project use

Google Maps and ride-hailing apps run Dijkstra-style searches (A*, contraction hierarchies) for routes, internet routing protocols like OSPF use Dijkstra and RIP uses Bellman-Ford, and network or power-grid designers use minimum spanning trees to connect sites with the least cable.

## Common mistakes

- Greedy smallest-first without post-order (gets stuck at dead ends).
- Adding airports in pre-order.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(E log E) time and O(E) extra space.
</details>

<details><summary>Why post-order?</summary>
An airport you get stuck at must be the end of the remaining trip, so it goes after everything still to visit.
</details>

## Quick revision

- **Problem:** Use every ticket exactly once starting from JFK, returning the lexically smallest itinerary.
- **Brute force:** backtracking over sorted destinations until all tickets are used. O(E^d) worst case.
- **Optimal:** Map airport → min-heap of destinations. DFS: while the airport has tickets, poll the smallest and recurse. After the loop, add the airport to the front of the route. O(E log E) time, O(E) space.
- **Key trick:** Post-order insertion handles dead ends automatically (Eulerian path).
