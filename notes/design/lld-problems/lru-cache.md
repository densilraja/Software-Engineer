# Design an LRU Cache

> **Level:** Intermediate · Design a Least Recently Used cache with O(1) get and put using a hash map and a doubly linked list, then make it thread safe and generic.

## In one line

An LRU cache keeps a fixed number of items and, when full, throws away the one that hasn't been used for the longest time.

## Real-life analogy

The few apps you keep on your phone's home screen dock. Every time you use one it moves to the front. When you add a new app and there's no space, the one you haven't opened for longest gets pushed off.

## Why it exists

- **Without it:** a cache grows until the JVM runs out of memory, or you scan every entry to find the oldest one (O(n)).
- **With it:** memory is bounded, the hottest items stay, and both reads and writes are O(1).

## How it works

Each numbered step below matches one move in the animation above.

1. **Client** → **HashMap** (`get(B)`): The map finds B's node in O(1).
2. **HashMap** → **Node B** (`found`): Without the list we'd have to search for the oldest item; with it, order is kept by position.
3. **Node B** → **Head (most recent)** (`move to front`): B is unlinked and re-linked at the head in O(1) because each node knows its neighbours.
4. **Client** → **HashMap** (`put(D) when full`): The cache already holds 3 items.
5. **Tail (least recent)** → **Evicted** (`remove tail`): The least recently used item at the tail is removed from both the list and the map.
6. **HashMap** → **Head (most recent)** (`insert D at head`): D becomes the most recent item.

## Small example

```java
import java.util.*;

class LRUCache<K, V> {
    private class Node { K key; V val; Node prev, next; Node(K k, V v) { key = k; val = v; } }

    private final int capacity;
    private final Map<K, Node> map = new HashMap<>();
    private final Node head = new Node(null, null), tail = new Node(null, null);   // sentinels

    LRUCache(int capacity) { this.capacity = capacity; head.next = tail; tail.prev = head; }

    V get(K key) {
        Node n = map.get(key);
        if (n == null) return null;
        unlink(n); addFront(n);
        return n.val;
    }

    void put(K key, V val) {
        Node n = map.get(key);
        if (n != null) { n.val = val; unlink(n); addFront(n); return; }
        if (map.size() == capacity) {
            Node lru = tail.prev;
            unlink(lru); map.remove(lru.key);
            System.out.println("evict " + lru.key);
        }
        n = new Node(key, val); map.put(key, n); addFront(n);
    }

    private void unlink(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }
    private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }

    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (Node n = head.next; n != tail; n = n.next) sb.append(n.key).append(' ');
        return sb.toString().trim();
    }
}

public class Main {
    public static void main(String[] args) {
        LRUCache<String, Integer> c = new LRUCache<>(3);
        c.put("A", 1); c.put("B", 2); c.put("C", 3);
        c.get("A");
        c.put("D", 4);
        System.out.println(c + " | get B = " + c.get("B"));
    }
}
```

**Expected output:**

```text
evict B
D A C | get B = null
```

## Hands-on: more code and commands

### 1. Why two data structures

| Need | Structure | Cost |
|---|---|---|
| Find a key | HashMap key → node | O(1) |
| Know the least recent item | doubly linked list order | O(1) at the tail |
| Move an item to the front | node has prev and next | O(1) unlink and relink |

Sentinel head and tail nodes remove all the null checks at the edges.

### 2. The Java shortcut: LinkedHashMap

```java
class LruMap<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;
    LruMap(int capacity) { super(16, 0.75f, true); this.capacity = capacity; }   // true = access order
    @Override protected boolean removeEldestEntry(Map.Entry<K, V> eldest) { return size() > capacity; }
}
```

Mention it in interviews, but be ready to write the manual version.

### 3. Thread safety

```java
class ConcurrentLru<K, V> {
    private final LRUCache<K, V> inner;
    private final ReentrantLock lock = new ReentrantLock();
    ConcurrentLru(int cap) { inner = new LRUCache<>(cap); }
    V get(K k) { lock.lock(); try { return inner.get(k); } finally { lock.unlock(); } }
    void put(K k, V v) { lock.lock(); try { inner.put(k, v); } finally { lock.unlock(); } }
}
```

A read-write lock does not help much, because every `get` also changes the order. For high concurrency, shard into N smaller caches by key hash, or use **Caffeine** (`Caffeine.newBuilder().maximumSize(10_000).build()`), which uses a smarter policy (W-TinyLFU).

### 4. Variations

- **TTL:** store expiry time per node; treat expired entries as misses.
- **LFU:** evict the least frequently used; needs frequency buckets.
- **Eviction listener:** callback on evict (write-back to DB, metrics).

## Real project use

Spring's `@Cacheable` with Caffeine, Redis `maxmemory-policy allkeys-lru`, database buffer pools, CDN edge caches and image caches in mobile apps all use LRU or a close variant.

## Common mistakes

- Using a singly linked list, which makes removal O(n).
- Forgetting to remove the evicted key from the map.
- Not moving the node to the front on `get`, or on `put` of an existing key.
- Wrapping only `put` in a lock even though `get` changes the list too.

## Interview corner

<details><summary>How do you get O(1) for both get and put?</summary>
A hash map from key to node for lookup, plus a doubly linked list for usage order. Get moves the node to the head; put adds at the head and, if full, removes the tail node and its map entry.
</details>

<details><summary>How would you make it thread safe?</summary>
Guard both get and put with one lock, since both change the order. For high throughput, shard the cache by key hash or use a library like Caffeine.
</details>

<details><summary>LRU vs LFU?</summary>
LRU evicts what was used longest ago; it adapts quickly to new patterns. LFU evicts what is used least often; it keeps long-term favourites but adapts slowly and needs more bookkeeping.
</details>

## Quick revision

- **Structures:** HashMap (key → node) + doubly linked list (order).
- **get:** lookup, move to head.
- **put:** update or insert at head; if full, evict tail and remove from map.
- **Java:** LinkedHashMap(accessOrder = true) + removeEldestEntry.
- **Concurrency:** lock both operations, or shard, or Caffeine.
