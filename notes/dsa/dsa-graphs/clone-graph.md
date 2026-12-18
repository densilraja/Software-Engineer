# Clone Graph

> **Level:** Intermediate · Deep copy a connected undirected graph.

## In one line

Deep copy a connected undirected graph.

## Real-life analogy

Making a copy of a group of friends' contact lists. You make a new card for each person once, and every time someone lists a friend you point to that friend's new card.

## Why it exists

- **Without it:** the brute force way is to copy nodes, then for each edge search the copies by value. That takes O(V · E) time and O(V) extra space.
- **With it:** map old → new. clone(n): if in map return it; else create, store, then clone each neighbour. That takes O(V + E) time and O(V) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **original node** → **old → copy map** (`copy 1`): Store 1' before neighbours. _(copies = 1)_
2. **old → copy map** → **clone neighbours** (`1 → 2: copy 2`): Recurse into 2. _(copies = 2)_
3. **clone neighbours** → **old → copy map** (`2 → 1 already copied`): Return 1' from the map: the cycle stops.
4. **clone neighbours** → **old → copy map** (`2 → 3, 3 → 4`): 4 → 1 and 4 → 3 found in the map. _(copies = 4)_
5. **old → copy map** → **copied graph** (`4 new nodes`): Same edges, no shared nodes.

## Small example

**Problem** (Medium · LeetCode 133 · Blind 75): Given a node of a connected undirected graph, return a deep copy. Each node has a value and a list of neighbours.

**Examples:**

- `adjList [[2,4],[1,3],[2,4],[1,3]]  →  same structure, all new nodes`

```java
public class Main {
    static class Node {
        int val; List<Node> nb = new ArrayList<>();
        Node(int v) { val = v; }
    }

    static Node clone(Node n, Map<Node, Node> map) {
        if (n == null) return null;
        if (map.containsKey(n)) return map.get(n);
        Node copy = new Node(n.val);
        map.put(n, copy);                       // before neighbours: stops cycles
        for (Node x : n.nb) copy.nb.add(clone(x, map));
        return copy;
    }

    public static void main(String[] args) {
        Node[] g = new Node[5];
        for (int i = 1; i <= 4; i++) g[i] = new Node(i);
        int[][] adj = {{}, {2, 4}, {1, 3}, {2, 4}, {1, 3}};
        for (int i = 1; i <= 4; i++) for (int j : adj[i]) g[i].nb.add(g[j]);
        Map<Node, Node> map = new HashMap<>();
        Node c = clone(g[1], map);
        List<String> out = new ArrayList<>();
        for (int i = 1; i <= 4; i++) {
            Node copy = map.get(g[i]);
            out.add(copy.val + ":" + copy.nb.stream().map(x -> x.val).toList() + (copy == g[i] ? "(same!)" : ""));
        }
        System.out.println(out + " copies=" + map.size() + " start=" + c.val);
    }
}
```

**Expected output:**

```text
[1:[2, 4], 2:[1, 3], 3:[2, 4], 4:[1, 3]] copies=4 start=1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | copy nodes, then for each edge search the copies by value. | O(V · E) | O(V) |
| Optimal | map old → new. clone(n): if in map return it; else create, store, then clone each neighbour. | O(V + E) | O(V) |

### Key trick

Put the copy in the map before visiting neighbours, so cycles stop.

### Follow-ups interviewers ask

- BFS version: same map, queue of originals.
- Copy List with Random Pointer is the same idea on a list.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Storing in the map after recursing (infinite loop on cycles).
- Shallow copying neighbour lists.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(V + E) time and O(V) extra space.
</details>

<details><summary>Why is the map needed?</summary>
It both remembers visited nodes and gives the copy to link to.
</details>

## Quick revision

- **Problem:** Deep copy a connected undirected graph.
- **Brute force:** copy nodes, then for each edge search the copies by value. O(V · E).
- **Optimal:** map old → new. clone(n): if in map return it; else create, store, then clone each neighbour. O(V + E) time, O(V) space.
- **Key trick:** Put the copy in the map before visiting neighbours, so cycles stop.
