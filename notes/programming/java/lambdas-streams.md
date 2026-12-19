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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Lazy, element by element**

1. **orders.stream()** → **Nothing runs yet** (`build pipeline`): Filter/map/limit only describe the work.
2. **toList()** (`toList() called`): The terminal operation starts pulling elements through the pipeline.
3. **orders.stream()** → **filter** (`#1 PAID ₹500`): Element 1 enters filter… it's PAID.
4. **filter** → **map** (`#1 passes`): …goes straight on to map.
5. **map** → **limit(2)** (`500.0`): Mapped to its total.
6. **limit(2)** → **toList()** (`500.0`): First result collected (1 of 2).
7. **orders.stream()** → **filter** (`#2 CANCELLED`): Element 2…
8. **filter** → **dropped** (`rejected`): …fails the predicate and goes no further.
9. **orders.stream()** → **filter** (`#3 PAID ₹1200`): Element 3 is PAID.
10. **filter** → **map** (`#3 passes`): → map
11. **map** → **limit(2)** (`1200.0`): → limit
12. **limit(2)** → **toList()** (`1200.0`): Second result: limit(2) is satisfied.
13. **limit(2)** (`stop!`): Short-circuit: elements #4 and #5 are never read.

**Lambda = functional interface**

14. **filter** → **Nothing runs yet** (`o -> o.status() == PAID`): The lambda passed to filter IS an implementation of Predicate: one abstract method, boolean test(Order).
15. **map** → **Nothing runs yet** (`Order::total`): A method reference is shorthand for o -> o.total(), a Function.
16. **Nothing runs yet** (`effectively final`): Lambdas may capture local variables only if they're never reassigned.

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

## Hands-on: more code and commands

### Streams

```java
record Order(String customer, String city, double total, Status status) {}

double revenue = orders.stream()                       // 1. source
    .filter(o -> o.status() == Status.PAID)            // 2. intermediate (lazy)
    .mapToDouble(Order::total)
    .sum();                                            // 3. terminal (triggers execution)

List<String> topCustomers = orders.stream()
    .sorted(Comparator.comparingDouble(Order::total).reversed())
    .limit(3)
    .map(Order::customer)
    .distinct()
    .toList();

Map<String, Double> revenueByCity = orders.stream()
    .collect(Collectors.groupingBy(Order::city, Collectors.summingDouble(Order::total)));

Map<Boolean, List<Order>> bigOrSmall = orders.stream()
    .collect(Collectors.partitioningBy(o -> o.total() > 1000));

Optional<Order> biggest = orders.stream().max(Comparator.comparingDouble(Order::total));
```

#### Operations
| Intermediate (lazy, return Stream) | Terminal (eager, produce a result) |
|---|---|
| `filter`, `map`, `flatMap`, `distinct`, `sorted`, `peek`, `limit`, `skip`, `takeWhile`, `dropWhile`, `mapToInt` | `collect`, `toList`, `forEach`, `reduce`, `count`, `sum`, `min`/`max`, `anyMatch`/`allMatch`/`noneMatch`, `findFirst`/`findAny` |

#### How streams execute
- **Lazy:** nothing runs until a terminal operation.
- **Vertical, element by element:** each element flows through the whole pipeline before the next (`filter` → `map` → … for element 1, then element 2).
- **Short-circuiting:** `limit`, `findFirst`, `anyMatch` stop early.
- Streams are **single-use**; a second terminal op throws `IllegalStateException`.

#### map vs flatMap
```java
List<List<String>> nested = List.of(List.of("a", "b"), List.of("c"));
nested.stream().map(List::size);            // Stream<Integer>: 2, 1
nested.stream().flatMap(List::stream);      // Stream<String>: a, b, c
```

#### Parallel streams
`list.parallelStream()` splits work across the common ForkJoinPool. Helps only for large, CPU-bound, stateless work on splittable sources (ArrayList, arrays). Avoid for I/O, small lists, or code with shared mutable state.

### Optional

```java
String city = userRepo.findById(id)
    .map(User::address)
    .map(Address::city)
    .orElse("Unknown");
```
Use `Optional` as a **return type** for "maybe absent". Don't use it for fields or parameters; avoid `get()` without a check (`orElseThrow()` is explicit).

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
