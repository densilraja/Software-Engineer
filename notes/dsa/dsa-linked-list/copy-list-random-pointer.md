# Copy List with Random Pointer

> **Level:** Intermediate · Deep copy a list where each node also has a random pointer to any node or null.

## In one line

Deep copy a list where each node also has a random pointer to any node or null.

## Real-life analogy

Photocopying a class seating chart where each student also points to a 'best friend'. First make a copy of each student, then use a lookup of 'original → copy' to redraw every arrow.

## Why it exists

- **Without it:** the brute force way is to for each random, search the new list by position. That takes O(n²) time and O(n) extra space.
- **With it:** Pass 1: map each old node to a new node. Pass 2: copy.next = map(old.next), copy.random = map(old.random). That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **original nodes** → **old → copy map** (`create 5 copies`): 7', 13', 11', 10', 1' with no links yet. _(pass = 1, copies = 5)_
2. **old → copy map** → **wire next & random** (`13'.random = map(7)`): 13's random is node 7, so the copy points to 7'. _(pass = 2, node = 13)_
3. **old → copy map** → **wire next & random** (`11'.random = map(1)`): Forward random works because 1' already exists. _(node = 11)_
4. **wire next & random** → **deep copy** (`no shared nodes`): Every pointer goes to a copy.

## Small example

**Problem** (Medium · LeetCode 138): Return a deep copy of a list whose nodes have `next` and `random` pointers.

**Examples:**

- `[[7,null],[13,0],[11,4],[10,2],[1,0]]  →  same structure, all new nodes`

```java
public class Main {
    static class Node {
        int val; Node next, random;
        Node(int v) { val = v; }
    }

    static Node copyRandomList(Node head) {
        Map<Node, Node> map = new HashMap<>();
        for (Node n = head; n != null; n = n.next) map.put(n, new Node(n.val));
        for (Node n = head; n != null; n = n.next) {
            map.get(n).next = map.get(n.next);
            map.get(n).random = map.get(n.random);
        }
        return map.get(head);
    }

    public static void main(String[] args) {
        int[] vals = {7, 13, 11, 10, 1};
        Integer[] rnd = {null, 0, 4, 2, 0};
        Node[] nodes = new Node[vals.length];
        for (int i = 0; i < vals.length; i++) nodes[i] = new Node(vals[i]);
        for (int i = 0; i < vals.length; i++) {
            if (i + 1 < vals.length) nodes[i].next = nodes[i + 1];
            if (rnd[i] != null) nodes[i].random = nodes[rnd[i]];
        }
        Node copy = copyRandomList(nodes[0]);
        StringBuilder sb = new StringBuilder();
        boolean shared = false;
        for (Node c = copy, o = nodes[0]; c != null; c = c.next, o = o.next) {
            sb.append("[").append(c.val).append(",").append(c.random == null ? "null" : c.random.val).append("]");
            shared |= c == o;
        }
        System.out.println(sb + " sharesNodes=" + shared);
    }
}
```

**Expected output:**

```text
[7,null][13,7][11,1][10,11][1,7] sharesNodes=false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each random, search the new list by position. | O(n²) | O(n) |
| Optimal | Pass 1: map each old node to a new node. Pass 2: copy.next = map(old.next), copy.random = map(old.random). | O(n) | O(n) |

### Key trick

Create all nodes first; pointers are easy once every copy exists.

### Follow-ups interviewers ask

- O(1) space? Interleave, set randoms, then unweave.
- Clone Graph uses the same map idea.

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Pointing copies at old nodes (shallow copy).
- Null random not handled (map.get(null) returns null, which is fine).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space. Interleaving copies (A → A' → B → B') gives O(1) extra space.
</details>

<details><summary>Why can't we copy in one pass?</summary>
random may point forward to a node not created yet; the map lets you create on demand or in a first pass.
</details>

## Quick revision

- **Problem:** Deep copy a list where each node also has a random pointer to any node or null.
- **Brute force:** for each random, search the new list by position. O(n²).
- **Optimal:** Pass 1: map each old node to a new node. Pass 2: copy.next = map(old.next), copy.random = map(old.random). O(n) time, O(n) space.
- **Key trick:** Create all nodes first; pointers are easy once every copy exists.
