# Collections Framework

> The Collections Framework provides ready-made data structures behind common **interfaces**: `List`, `Set`, `Queue`/`Deque` and `Map`. Pick the interface for the behaviour you need, then the implementation for the performance you need.

## Hierarchy
```text
Iterable
└── Collection
    ├── List      → ArrayList, LinkedList, (Vector, Stack: legacy), CopyOnWriteArrayList
    ├── Set       → HashSet, LinkedHashSet, TreeSet (SortedSet/NavigableSet), EnumSet
    └── Queue     → PriorityQueue, ArrayDeque, LinkedList, BlockingQueue impls
        └── Deque → ArrayDeque, LinkedList
Map (not a Collection) → HashMap, LinkedHashMap, TreeMap, EnumMap, ConcurrentHashMap, (Hashtable: legacy)
```

## Choosing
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

## Complexity cheat sheet
| Operation | ArrayList | LinkedList | HashSet/HashMap | TreeSet/TreeMap | PriorityQueue | ArrayDeque |
|---|---|---|---|---|---|---|
| get by index | **O(1)** | O(n) | – | – | – | – |
| add at end | O(1)* | O(1) | O(1) | O(log n) | O(log n) | O(1)* |
| insert/remove middle | O(n) | O(1) after finding (O(n) to find) | – | – | – | – |
| contains / get by key | O(n) | O(n) | **O(1)** avg | O(log n) | O(n) | O(n) |
| remove by key | O(n) | O(n) | O(1) | O(log n) | O(log n) poll | O(1) ends |
\* amortised (ArrayList grows by ~1.5×).

**ArrayList vs LinkedList:** ArrayList wins almost always: contiguous memory, CPU-cache friendly, less memory per element. LinkedList only helps with frequent removals through an iterator.

## Everyday code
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

## Comparable vs Comparator
| `Comparable<T>` | `Comparator<T>` |
|---|---|
| Natural order, inside the class: `compareTo` | External, many orders: `compare` |
| `class Employee implements Comparable<Employee>` | `Comparator.comparing(Employee::salary).reversed().thenComparing(Employee::name)` |

## Iteration and modification
```java
for (String n : names) if (n.isEmpty()) names.remove(n);   // 💥 ConcurrentModificationException
names.removeIf(String::isEmpty);                            // ✅
Iterator<String> it = names.iterator();
while (it.hasNext()) if (it.next().isEmpty()) it.remove();  // ✅
```
Standard collections are **fail-fast** (modCount check). Concurrent collections are **weakly consistent** (no exception).

## Immutable and unmodifiable
- `List.of`, `Set.of`, `Map.of` (Java 9): truly immutable, reject `null`.
- `List.copyOf(x)`: immutable copy. `Collections.unmodifiableList(x)`: read-only **view** (changes to `x` show through).
- `Stream.toList()` (Java 16) returns an unmodifiable list.

## Thread safety
`ArrayList`/`HashMap` aren't thread-safe. Use `ConcurrentHashMap`, `CopyOnWriteArrayList` (many reads, few writes), `BlockingQueue`, or external locking. `Collections.synchronizedList` locks every call (coarse).

## Interview questions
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

## Quick recap
Program to interfaces · ArrayList / HashMap / HashSet / ArrayDeque are the defaults · Tree* for sorting and ranges · Linked* for order · PriorityQueue for "next best" · concurrent versions for threads · `List.of` for immutability.
