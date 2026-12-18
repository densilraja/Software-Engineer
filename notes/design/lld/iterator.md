# Iterator

> **Level:** Beginner · Iterator lets you go through the items of a collection one by one without knowing how the collection stores them.

## In one line

An iterator answers two questions, "is there another item?" and "give me the next one", so the same loop works for lists, trees, files or paged APIs.

## Real-life analogy

A TV remote's "next channel" button. You don't need to know how channels are stored or tuned; you just keep pressing next until you're back at the start.

## Why it exists

- **Without it:** callers need to know whether the data is an array, a linked list, a tree or 50 pages from an API, and write different loops for each.
- **With it:** everything implements `Iterable`, so a simple `for (X x : things)` works everywhere, and the data can even be loaded lazily as you go.

## How it works

Each numbered step below matches one move in the animation above.

1. **Report job** → **PagedIterator** (`hasNext()?`): The client only knows the Iterator interface. It has no idea the data comes in pages over HTTP.
2. **PagedIterator** → **Orders API** (`fetch page 0`): The buffer is empty, so the iterator loads the first page lazily.
3. **Orders API** → **Current page** (`100 orders`): The page is kept in memory.
4. **PagedIterator** → **Report job** (`next() ×100`): The client gets orders one by one from the buffer.
5. **PagedIterator** → **Orders API** (`fetch page 1`): When the buffer runs out, the next page is loaded.
6. **Orders API** → **PagedIterator** (`empty page`): An empty page means the end.
7. **PagedIterator** → **Report job** (`hasNext() = false`): The loop stops. The same client code would work for a list, a file or a database cursor.

## Small example

A range that can be used in a for-each loop.

```java
import java.util.Iterator;
import java.util.NoSuchElementException;

class Range implements Iterable<Integer> {
    private final int from, to, step;
    Range(int from, int to, int step) { this.from = from; this.to = to; this.step = step; }

    @Override
    public Iterator<Integer> iterator() {
        return new Iterator<>() {
            private int current = from;
            public boolean hasNext() { return current < to; }
            public Integer next() {
                if (!hasNext()) throw new NoSuchElementException();
                int v = current; current += step; return v;
            }
        };
    }
}

public class Main {
    public static void main(String[] args) {
        for (int x : new Range(0, 10, 3)) System.out.print(x + " ");
    }
}
```

**Expected output:**

```text
0 3 6 9
```

## Hands-on: more code and commands

### A lazy iterator over a paged REST API

```java
public class PagedIterator<T> implements Iterator<T> {
    private final Function<Integer, List<T>> fetchPage;   // page number → items
    private Iterator<T> buffer = Collections.emptyIterator();
    private int nextPage = 0;
    private boolean finished = false;

    public PagedIterator(Function<Integer, List<T>> fetchPage) { this.fetchPage = fetchPage; }

    @Override
    public boolean hasNext() {
        while (!buffer.hasNext() && !finished) {
            List<T> page = fetchPage.apply(nextPage++);
            if (page.isEmpty()) finished = true;
            else buffer = page.iterator();
        }
        return buffer.hasNext();
    }

    @Override
    public T next() {
        if (!hasNext()) throw new NoSuchElementException();
        return buffer.next();
    }
}

// usage
Iterable<Order> all = () -> new PagedIterator<>(p ->
    restClient.get().uri("/orders?page={p}&size=100", p).retrieve().body(new ParameterizedTypeReference<List<Order>>() {}));
for (Order o : all) report.add(o);
```

### Safe removal and fail-fast iterators

```java
List<Integer> nums = new ArrayList<>(List.of(1, 2, 3, 4));
for (Integer n : nums) if (n % 2 == 0) nums.remove(n);   // ConcurrentModificationException

Iterator<Integer> it = nums.iterator();
while (it.hasNext()) if (it.next() % 2 == 0) it.remove(); // correct
nums.removeIf(n -> n % 2 == 0);                            // simplest
```

`ArrayList` and `HashMap` iterators are **fail-fast**: they throw if the collection is changed during iteration. `CopyOnWriteArrayList` and `ConcurrentHashMap` iterators are **fail-safe** / weakly consistent and don't throw.

### Iterators in the JDK and Spring

- `Iterator`, `ListIterator` (can go backwards), `Spliterator` (for parallel streams).
- JDBC `ResultSet.next()` is an iterator over database rows.
- Spring Data `Stream<T>` query methods and `Slice` pagination iterate large results without loading all rows.

## Real project use

Exporting a million orders to CSV: an iterator (or a stream with a DB cursor) loads rows in pages so memory stays flat. The same idea is used when consuming paginated third-party APIs like payment settlements.

## Common mistakes

- Removing from a list inside a for-each loop.
- Calling `next()` without `hasNext()` and getting `NoSuchElementException`.
- Loading every page into one big list "to make it simple", which runs out of memory on large data.
- Forgetting to close iterators backed by resources (DB cursors, streams); use try-with-resources.

## Interview corner

<details><summary>What is the Iterator pattern?</summary>
A way to traverse a collection through a small interface (hasNext, next) without exposing its internal structure. In Java, anything implementing Iterable can be used in a for-each loop.
</details>

<details><summary>Fail-fast vs fail-safe iterators?</summary>
Fail-fast iterators (ArrayList, HashMap) throw ConcurrentModificationException if the collection is structurally changed during iteration, except through the iterator's own remove. Fail-safe or weakly consistent iterators (CopyOnWriteArrayList, ConcurrentHashMap) work on a snapshot or tolerate changes and don't throw.
</details>

<details><summary>How do you remove items safely while iterating?</summary>
Use iterator.remove() inside an explicit iterator loop, or collection.removeIf(predicate).
</details>

## Quick revision

- **Interface:** `hasNext()` and `next()`; `Iterable` enables for-each.
- **Benefit:** same loop for any data structure, and lazy loading is possible.
- **Fail-fast:** ArrayList, HashMap throw ConcurrentModificationException on change.
- **Fail-safe:** CopyOnWriteArrayList, ConcurrentHashMap don't throw.
- **Removal:** `iterator.remove()` or `removeIf`.
