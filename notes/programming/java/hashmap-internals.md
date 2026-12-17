# HashMap Internals

> `HashMap` stores entries in an **array of buckets**. The key's `hashCode()` picks the bucket; `equals()` finds the exact key inside it. Average **O(1)** for `put`/`get`.

## Structure (Java 8+)
```text
table: Node<K,V>[]   (length is always a power of 2, default 16)
 [0]  → null
 [1]  → Node(hash, key, value, next) → Node → …     linked list
 [2]  → null
 [5]  → TreeNode … (red-black tree when a bucket gets crowded)
 …
```
Each `Node` holds `hash`, `key`, `value`, `next`.

## put(key, value) step by step
1. **Hash:** `h = key.hashCode(); hash = h ^ (h >>> 16)` (mixes high bits into low bits so small tables still use them). `null` key → hash 0, bucket 0.
2. **Index:** `index = hash & (n - 1)` (fast modulo because `n` is a power of 2).
3. **Empty bucket:** create a node there.
4. **Occupied bucket (collision):** walk the chain; if a node has the same hash **and** `equals` the key → **replace the value** (return the old one). Otherwise append a new node at the tail.
5. **Treeify:** if the chain length exceeds **8** (`TREEIFY_THRESHOLD`) and the table has ≥ **64** buckets, convert it to a **red-black tree** → worst case O(log n) instead of O(n). (If the table is smaller, it resizes instead.) Trees turn back into lists at ≤ 6.
6. **Resize:** if `size > capacity × loadFactor` (default **0.75**, so 12 for 16 buckets), the table **doubles** and entries are redistributed. Thanks to power-of-2 sizes each entry either stays at `index` or moves to `index + oldCap` (one bit check, no rehash).

## get(key)
Compute hash → index → check the first node → walk the list/tree comparing `hash` and `equals` → return the value or `null`.

## Example
```java
Map<String, Integer> stock = new HashMap<>();
stock.put("pen", 10);    // hash("pen") & 15 → e.g. bucket 3
stock.put("ink", 4);     // another bucket… or the same one (collision → chain)
stock.put("pen", 12);    // same key → value replaced, size stays 2
stock.get("pen");        // 12
```

## Why equals/hashCode matter
- Same key must produce the **same hash every time** → keys should be **immutable**.
- Equal keys must have equal hashes, otherwise `get` searches the wrong bucket.
- A bad `hashCode` (e.g. `return 1;`) puts everything in one bucket → O(n) lists / O(log n) trees.

## Capacity tuning
```java
new HashMap<>(expected / 0.75f + 1);       // avoid repeated resizing
HashMap.newHashMap(1000);                   // Java 19+: sized for 1000 entries
```

## Other facts
- Allows **one `null` key** and many `null` values. (`ConcurrentHashMap` and `Hashtable` allow neither.)
- **No ordering guarantee**; use `LinkedHashMap` (insertion/access order) or `TreeMap` (sorted).
- **Not thread-safe:** concurrent `put`s can lose updates (and in Java 7 could create an infinite loop during resize). Use `ConcurrentHashMap`.
- Iteration is fail-fast.

## HashMap vs others
| | HashMap | LinkedHashMap | TreeMap | ConcurrentHashMap | Hashtable |
|---|---|---|---|---|---|
| Order | None | Insertion/access | Sorted | None | None |
| get/put | O(1) | O(1) | O(log n) | O(1) | O(1) |
| null key | 1 allowed | 1 allowed | ✗ (natural order) | ✗ | ✗ |
| Thread-safe | ✗ | ✗ | ✗ | ✓ (fine-grained) | ✓ (one lock, legacy) |

### ConcurrentHashMap in one line
Java 8+: no global lock; CAS to insert into empty bins, `synchronized` on the first node of a bin for updates, lock-free reads, and cooperative resizing by multiple threads.

## Interview questions
<details><summary>What happens when two keys have the same hashCode?</summary>
They go to the same bucket (collision) and are stored in a linked list, or a red-black tree if the bucket has more than 8 entries and the table has at least 64 buckets. equals() distinguishes them.
</details>
<details><summary>Why is the capacity a power of two?</summary>
So index = hash & (n-1) can replace the slower modulo, and on resize each entry either stays or moves by exactly oldCap.
</details>
<details><summary>What is the load factor?</summary>
The fullness threshold (default 0.75) at which the table doubles. Lower = fewer collisions but more memory; higher = the opposite.
</details>
<details><summary>Why did Java 8 add treeification?</summary>
To bound worst-case lookup at O(log n) when many keys collide (including deliberate hash-flooding attacks).
</details>
<details><summary>Why use immutable keys?</summary>
If a key's fields change after insertion, its hashCode changes and the entry can't be found anymore.
</details>

## Quick recap
hash → spread → `& (n-1)` → bucket · collisions chain, treeify > 8 · resize at 0.75 by doubling · equals finds the key · immutable keys · not thread-safe → ConcurrentHashMap.
