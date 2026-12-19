# HashMap Internals

> **Level:** Intermediate · HashMap stores entries in an array of buckets.

## In one line

HashMap stores entries in an array of buckets.

## Real-life analogy

A `HashMap` is like a hostel letterbox with 16 numbered slots. A quick math trick (`hash`) picks your slot in one step instead of checking every letter in the building.

## Why it exists

- **Without it:** Without **HashMap Internals**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** HashMap stores entries in an array of buckets.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**put new key**

1. **put(key, value)** → **hash()** (`"pen".hashCode()`): Get the key's hashCode and spread its high bits into the low bits.
2. **hash()** → **index** (`hash & 15`): With 16 buckets, index = hash & 15.
3. **index** → **bucket 7** (`bucket 7 empty`): The bucket is empty, so a new Node(hash, key, value, next=null) goes straight in.

**Treeify & resize**

4. **bucket 12** (`9th node in one bucket`): With many collisions a chain gets long (O(n) lookups).
5. **bucket 12** (`treeify (table ≥ 64)`): Past 8 nodes, Java 8+ converts the bucket into a red-black tree: worst case O(log n).
6. **index** → **resize()** (`size 13 > 16 × 0.75`): When size exceeds capacity × load factor (12 for 16 buckets), the table doubles.
7. **resize()** → **bucket 3** (`redistribute`): Each entry either stays at its index or moves to index + 16, decided by a single bit.

**Collision & update**

8. **put(key, value)** → **hash()** (`put("ink", 4)`): Another key.
9. **index** → **bucket 3** (`bucket 3 (occupied)`): It maps to bucket 3, which already holds "pen": a collision.
10. **bucket 3** → **equals()** (`compare hash + equals`): The chain is walked: same hash AND equals()?
11. **equals()** → **bucket 3** (`append to chain`): …so a new node is linked at the tail: pen → ink.
12. **put(key, value)** → **bucket 3** (`put("pen", 12)`): Now put an EXISTING key.
13. **bucket 3** → **equals()** (`equals("pen") → true`): Match found: the value is REPLACED (10 → 12), the old value is returned and size doesn't change.

## Small example

```java
Map<String, Integer> stock = new HashMap<>();
stock.put("pen", 10);    // hash("pen") & 15 → e.g. bucket 3
stock.put("ink", 4);     // another bucket… or the same one (collision → chain)
stock.put("pen", 12);    // same key → value replaced, size stays 2
stock.get("pen");        // 12
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Structure (Java 8+)

```text
table: Node<K,V>[]   (length is always a power of 2, default 16)
 [0]  → null
 [1]  → Node(hash, key, value, next) → Node → …     linked list
 [2]  → null
 [5]  → TreeNode … (red-black tree when a bucket gets crowded)
 …
```
Each `Node` holds `hash`, `key`, `value`, `next`.

### Capacity tuning

```java
new HashMap<>(expected / 0.75f + 1);       // avoid repeated resizing
HashMap.newHashMap(1000);                   // Java 19+: sized for 1000 entries
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Equal keys must have equal hashes, otherwise `get` searches the wrong bucket.
- Iteration is fail-fast.
- Skipping the basics of **HashMap Internals** and jumping straight into advanced tuning before measuring.

## Interview corner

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

## Quick revision

- **What it is:** HashMap stores entries in an array of buckets.
- Same key must produce the **same hash every time** → keys should be **immutable**.
- Equal keys must have equal hashes, otherwise `get` searches the wrong bucket.
- A bad `hashCode` (e.g. `return 1;`) puts everything in one bucket → O(n) lists / O(log n) trees.
- Allows **one `null` key** and many `null` values. (`ConcurrentHashMap` and `Hashtable` allow neither.)

<details><summary>Quick comparison table (extra reference)</summary>

| | HashMap | LinkedHashMap | TreeMap | ConcurrentHashMap | Hashtable |
|---|---|---|---|---|---|
| Order | None | Insertion/access | Sorted | None | None |
| get/put | O(1) | O(1) | O(log n) | O(1) | O(1) |
| null key | 1 allowed | 1 allowed | ✗ (natural order) | ✗ | ✗ |
| Thread-safe | ✗ | ✗ | ✗ | ✓ (fine-grained) | ✓ (one lock, legacy) |

</details>
