# LRU Cache

> **Level:** Intermediate · Design a fixed-size cache that evicts the least recently used key.

## In one line

Design a fixed-size cache that evicts the least recently used key.

## Real-life analogy

A small desk that holds only a few books. Every book you use goes on top of the pile. When the desk is full, the book at the bottom (used longest ago) goes back to the shelf.

## Why it exists

- **Without it:** the brute force way is to list of keys with a timestamp; scan for the oldest on eviction. That takes O(n) evict time and O(n) extra space.
- **With it:** HashMap key → node; doubly linked list ordered by recency with dummy head and tail. get/put move the node to the front; evict tail.prev. That takes O(1) time and O(capacity) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **operation** → **recency list** (`put 1, put 2`): List: 2, 1 (newest first). _(list = [2,1])_
2. **operation** → **HashMap key → node** (`get(1) → 1`): Found via the map, moved to the front. _(list = [1,2])_
3. **recency list** → **evict tail** (`put 3: evict 2`): Full: drop the tail (2), add 3 in front. _(list = [3,1])_
4. **operation** → **HashMap key → node** (`get(2) → -1`): 2 was evicted.
5. **recency list** → **evict tail** (`put 4: evict 1`): 1 is now least recent. _(list = [4,3])_
6. **operation** → **HashMap key → node** (`get 1, 3, 4`): -1, 3, 4. _(list = [4,3])_

## Small example

**Problem** (Medium · LeetCode 146): Implement `LRUCache(capacity)`, `get(key)` (-1 if missing) and `put(key, value)`, both O(1). Evict the least recently used key when over capacity.

**Examples:**

- `cap 2: put(1,1), put(2,2), get(1) → 1, put(3,3) evicts 2, get(2) → -1`
- `put(4,4) evicts 1, get(1) → -1, get(3) → 3, get(4) → 4`

```java
public class Main {
    static class LRUCache {
        static class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }
        private final int cap;
        private final Map<Integer, Node> map = new HashMap<>();
        private final Node head = new Node(0, 0), tail = new Node(0, 0);

        LRUCache(int cap) { this.cap = cap; head.next = tail; tail.prev = head; }

        private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }
        private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }

        int get(int key) {
            Node n = map.get(key);
            if (n == null) return -1;
            remove(n); addFront(n);
            return n.val;
        }

        void put(int key, int val) {
            Node n = map.get(key);
            if (n != null) { n.val = val; remove(n); addFront(n); return; }
            if (map.size() == cap) { Node lru = tail.prev; remove(lru); map.remove(lru.key); }
            n = new Node(key, val);
            map.put(key, n); addFront(n);
        }
    }

    public static void main(String[] args) {
        LRUCache c = new LRUCache(2);
        c.put(1, 1); c.put(2, 2);
        System.out.print(c.get(1) + " ");
        c.put(3, 3);
        System.out.print(c.get(2) + " ");
        c.put(4, 4);
        System.out.println(c.get(1) + " " + c.get(3) + " " + c.get(4));
    }
}
```

**Expected output:**

```text
1 -1 -1 3 4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | list of keys with a timestamp; scan for the oldest on eviction. | O(n) evict | O(n) |
| Optimal | HashMap key → node; doubly linked list ordered by recency with dummy head and tail. get/put move the node to the front; evict tail.prev. | O(1) | O(capacity) |

### Key trick

The map finds the node in O(1); the doubly linked list removes and re-inserts it in O(1).

### Follow-ups interviewers ask

- LFU Cache (LeetCode 460)? Map of frequency → list.
- Thread safety? Lock or use Caffeine in real projects.

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Forgetting to move a node on get.
- Not removing the evicted key from the map.
- Updating a value without moving it to the front.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(1) time and O(capacity) extra space. In Java, LinkedHashMap(cap, 0.75f, true) with removeEldestEntry does this in a few lines.
</details>

<details><summary>Why doubly linked?</summary>
Removing a node needs its prev pointer; a singly linked list would need an O(n) search.
</details>

<details><summary>Real-world use?</summary>
Redis allkeys-lru, Caffeine/Guava caches and database buffer pools use LRU-style eviction.
</details>

## Quick revision

- **Problem:** Design a fixed-size cache that evicts the least recently used key.
- **Brute force:** list of keys with a timestamp; scan for the oldest on eviction. O(n) evict.
- **Optimal:** HashMap key → node; doubly linked list ordered by recency with dummy head and tail. get/put move the node to the front; evict tail.prev. O(1) time, O(capacity) space.
- **Key trick:** The map finds the node in O(1); the doubly linked list removes and re-inserts it in O(1).
