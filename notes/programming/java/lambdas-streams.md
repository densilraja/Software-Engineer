# Lambdas & Streams

> **Level:** Intermediate · A lambda is a short anonymous function that implements a functional interface.

## In one line

A lambda is a short anonymous function that implements a functional interface.

## Real-life analogy

A Stream is like a factory conveyor belt for mangoes. First you filter out bruised ones, then wash them (`map`), then pack the good ones into a box (`collect`).

## Why it exists

- **Without it:** Without **Lambdas & Streams**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A lambda is a short anonymous function that implements a functional interface.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **orders.stream()** → **Nothing runs yet** (`build pipeline`): Filter/map/limit only describe the work.
2. **toList()** (`toList() called`): The terminal operation starts pulling elements through the pipeline.
3. **orders.stream()** → **filter** (`#1 PAID ₹500`): Element 1 enters filter… it's PAID.
4. **filter** → **map** (`#1 passes`): …goes straight on to map.
5. **map** → **limit(2)** (`500.0`): Mapped to its total.
6. **limit(2)** → **toList()** (`500.0`): First result collected (1 of 2).

## Small example

```java
// Before: anonymous class
Comparator<String> byLen = new Comparator<>() {
    @Override public int compare(String a, String b) { return a.length() - b.length(); }
};
// Lambda
Comparator<String> byLen2 = (a, b) -> a.length() - b.length();
// Method reference
Comparator<String> byLen3 = Comparator.comparingInt(String::length);
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Lambdas & Streams** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Lambdas & Streams** locally.
- Copying a snippet from the internet without checking how **Lambdas & Streams** behaves under real production load.

## Interview corner

<details><summary>What is a functional interface?</summary>
An interface with exactly one abstract method (default/static methods allowed), which a lambda or method reference can implement.
</details>

<details><summary>Intermediate vs terminal operations?</summary>
Intermediate operations are lazy and return a new stream; terminal operations trigger processing and return a result or side effect.
</details>

<details><summary>map vs flatMap?</summary>
map transforms each element into exactly one element; flatMap transforms each into a stream and flattens them into one stream.
</details>

<details><summary>Why must captured variables be effectively final?</summary>
The lambda may run later or on another thread; capturing a copy of a value that never changes avoids confusing, unsafe semantics.
</details>

<details><summary>Collection vs Stream?</summary>
A collection stores data; a stream is a one-time, lazy computation over a source and stores nothing.
</details>

## Quick revision

- **What it is:** A lambda is a short anonymous function that implements a functional interface.
- **Lazy:** nothing runs until a terminal operation.
- **Vertical, element by element:** each element flows through the whole pipeline before the next (`filter` → `map` → … for element 1, then element 2).
- **Short-circuiting:** `limit`, `findFirst`, `anyMatch` stop early.
- Streams are **single-use**; a second terminal op throws `IllegalStateException`.

<details><summary>Quick comparison table (extra reference)</summary>

| Interface | Signature | Example |
|---|---|---|
| `Function<T,R>` | `R apply(T)` | `String::length` |
| `Predicate<T>` | `boolean test(T)` | `s -> s.isEmpty()` |
| `Consumer<T>` | `void accept(T)` | `System.out::println` |
| `Supplier<T>` | `T get()` | `ArrayList::new` |
| `BiFunction<T,U,R>` | `R apply(T,U)` | `(a, b) -> a + b` |
| `UnaryOperator<T>` / `BinaryOperator<T>` | `T apply(T)` / `T apply(T,T)` | `String::trim` / `Integer::sum` |
| Your own | annotate with `@FunctionalInterface` | |

</details>
