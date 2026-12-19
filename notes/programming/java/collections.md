# Collections Framework

> **Level:** Beginner · The Collections Framework provides ready-made data structures behind common interfaces: List, Set, Queue/Deque and Map.

## In one line

The Collections Framework provides ready-made data structures behind common interfaces: List, Set, Queue/Deque and Map.

## Real-life analogy

Collections are like kitchen containers. A `List` is a numbered tiffin stack, a `Set` is a guest list with no duplicates, a `Queue` is a chai line, and a `Map` is a phonebook.

## Why it exists

- **Without it:** Without **Collections Framework**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The Collections Framework provides ready-made data structures behind common interfaces: List, Set, Queue/Deque and Map.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Choosing**

1. **What do you need?** → **List** (`cart items in order`): Need order and index access, duplicates allowed → List.
2. **List** → **ArrayList** (`default: ArrayList`): ArrayList: contiguous array, O(1) get, amortised O(1) add.
3. **What do you need?** → **Set** (`unique tags`): Need uniqueness → Set.
4. **Set** → **HashSet / TreeSet** (`HashSet (or TreeSet sorted)`): HashSet for O(1) contains; LinkedHashSet keeps insertion order; TreeSet keeps them sorted in O(log n).
5. **What do you need?** → **Queue / Deque** (`jobs by priority`): Need to always process the next most important task → Queue.
6. **Queue / Deque** → **ArrayDeque / PQ** (`PriorityQueue / ArrayDeque`): PriorityQueue is a binary heap (O(log n) offer/poll).
7. **What do you need?** → **Map** (`count words`): Need lookup by key → Map.
8. **Map** → **HashMap / TreeMap** (`HashMap (TreeMap for ranges)`): HashMap: O(1) average.
9. **HashMap / TreeMap** → **Concurrent*** (`shared across threads?`): The regular ones aren't thread-safe.

**Fail-fast iteration**

10. **What do you need?** → **ArrayList** (`for-each + list.remove()`): Removing from a list while iterating it with for-each…
11. **ArrayList** (`ConcurrentModificationException`): …changes modCount, and the iterator detects it on the next step and throws.
12. **What do you need?** → **ArrayList** (`names.removeIf(String::isEmpty)`): Use removeIf or iterator.remove() instead.

## Small example

```java
for (String n : names) if (n.isEmpty()) names.remove(n);   // 💥 ConcurrentModificationException
names.removeIf(String::isEmpty);                            // ✅
Iterator<String> it = names.iterator();
while (it.hasNext()) if (it.next().isEmpty()) it.remove();  // ✅
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Hierarchy

```text
Iterable
└── Collection
    ├── List      → ArrayList, LinkedList, (Vector, Stack: legacy), CopyOnWriteArrayList
    ├── Set       → HashSet, LinkedHashSet, TreeSet (SortedSet/NavigableSet), EnumSet
    └── Queue     → PriorityQueue, ArrayDeque, LinkedList, BlockingQueue impls
        └── Deque → ArrayDeque, LinkedList
Map (not a Collection) → HashMap, LinkedHashMap, TreeMap, EnumMap, ConcurrentHashMap, (Hashtable: legacy)
```

### Everyday code

```java
List<String> names = new ArrayList<>(List.of("Ravi", "Asha", "Kiran"));
names.sort(Comparator.naturalOrder());
names.removeIf(n -> n.startsWith("K"));

Set<String> tags = new HashSet<>(List.of("java", "aws", "java"));  // {java, aws}

Map<String, Integer> wordCount = new HashMap<>();
for (String w : words) wordCount.merge(w, 1, Integer::sum);
wordCount.getOrDefault("kafka", 0);
wordCount.computeIfAbsent("redis", k -> 0);

Deque<Integer> stack = new ArrayDeque<>();   // use instead of Stack
stack.push(1); stack.pop();
Deque<Integer> queue = new ArrayDeque<>();
queue.offer(1); queue.poll();

PriorityQueue<Task> pq = new PriorityQueue<>(Comparator.comparing(Task::priority));

TreeMap<Integer, String> slabs = new TreeMap<>(Map.of(0, "free", 500, "silver", 2000, "gold"));
slabs.floorEntry(1200).getValue();   // "silver"
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Collections Framework** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Collections Framework** locally.
- Copying a snippet from the internet without checking how **Collections Framework** behaves under real production load.

## Interview corner

<details><summary>HashSet vs TreeSet vs LinkedHashSet?</summary>
HashSet: O(1), no order. LinkedHashSet: O(1), insertion order. TreeSet: O(log n), sorted (natural or comparator).
</details>

<details><summary>Why is ArrayDeque preferred over Stack and LinkedList?</summary>
Stack extends synchronized Vector (slow, legacy). ArrayDeque is a resizable circular array: faster and less memory than LinkedList's nodes.
</details>

<details><summary>How does ArrayList grow?</summary>
When full it allocates a new array about 1.5× larger and copies the elements, so add is amortised O(1).
</details>

<details><summary>What is ConcurrentModificationException?</summary>
Thrown by fail-fast iterators when the collection is structurally modified outside the iterator during iteration.
</details>

<details><summary>Comparable vs Comparator?</summary>
Comparable defines one natural ordering in the class itself; Comparator defines any number of external orderings.
</details>

## Quick revision

- **What it is:** The Collections Framework provides ready-made data structures behind common interfaces: List, Set, Queue/Deque and Map.
- `List.of`, `Set.of`, `Map.of` (Java 9): truly immutable, reject `null`.
- `List.copyOf(x)`: immutable copy. `Collections.unmodifiableList(x)`: read-only **view** (changes to `x` show through).
- `Stream.toList()` (Java 16) returns an unmodifiable list.
- **Watch out:** Skipping the basics of Collections Framework and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Need | Interface | Implementation |
|---|---|---|
| Ordered by index, duplicates allowed | `List` | `ArrayList` (default) |
| No duplicates, any order | `Set` | `HashSet` |
| No duplicates, insertion order | `Set` | `LinkedHashSet` |
| No duplicates, sorted | `SortedSet` | `TreeSet` |
| FIFO queue / stack | `Deque` | `ArrayDeque` |
| Always get smallest/largest first | `Queue` | `PriorityQueue` |
| Key → value | `Map` | `HashMap` |
| Key → value, insertion/access order (LRU) | `Map` | `LinkedHashMap` |
| Key → value, sorted keys, range queries | `NavigableMap` | `TreeMap` |
| Thread-safe map | `Map` | `ConcurrentHashMap` |
| Producer–consumer | `BlockingQueue` | `ArrayBlockingQueue`, `LinkedBlockingQueue` |

</details>
