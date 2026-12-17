# Lambdas & Streams

> A **lambda** is a short anonymous function that implements a **functional interface**. A **stream** is a lazy pipeline for processing data declaratively: *source → intermediate operations → terminal operation*.

## Lambdas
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
Syntax: `(params) -> expression` or `(params) -> { statements; return x; }`.

### Functional interfaces (one abstract method)
| Interface | Signature | Example |
|---|---|---|
| `Function<T,R>` | `R apply(T)` | `String::length` |
| `Predicate<T>` | `boolean test(T)` | `s -> s.isEmpty()` |
| `Consumer<T>` | `void accept(T)` | `System.out::println` |
| `Supplier<T>` | `T get()` | `ArrayList::new` |
| `BiFunction<T,U,R>` | `R apply(T,U)` | `(a, b) -> a + b` |
| `UnaryOperator<T>` / `BinaryOperator<T>` | `T apply(T)` / `T apply(T,T)` | `String::trim` / `Integer::sum` |
| Your own | annotate with `@FunctionalInterface` | |

### Method references
`Class::staticMethod` (`Integer::parseInt`) · `obj::instanceMethod` (`System.out::println`) · `Class::instanceMethod` (`String::toUpperCase`) · `Class::new` (`ArrayList::new`).

### Capturing variables
Lambdas can use local variables only if they're **effectively final** (never reassigned).

## Streams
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

### Operations
| Intermediate (lazy, return Stream) | Terminal (eager, produce a result) |
|---|---|
| `filter`, `map`, `flatMap`, `distinct`, `sorted`, `peek`, `limit`, `skip`, `takeWhile`, `dropWhile`, `mapToInt` | `collect`, `toList`, `forEach`, `reduce`, `count`, `sum`, `min`/`max`, `anyMatch`/`allMatch`/`noneMatch`, `findFirst`/`findAny` |

### How streams execute
- **Lazy:** nothing runs until a terminal operation.
- **Vertical, element by element:** each element flows through the whole pipeline before the next (`filter` → `map` → … for element 1, then element 2).
- **Short-circuiting:** `limit`, `findFirst`, `anyMatch` stop early.
- Streams are **single-use**; a second terminal op throws `IllegalStateException`.

### map vs flatMap
```java
List<List<String>> nested = List.of(List.of("a", "b"), List.of("c"));
nested.stream().map(List::size);            // Stream<Integer>: 2, 1
nested.stream().flatMap(List::stream);      // Stream<String>: a, b, c
```

### Parallel streams
`list.parallelStream()` splits work across the common ForkJoinPool. Helps only for large, CPU-bound, stateless work on splittable sources (ArrayList, arrays). Avoid for I/O, small lists, or code with shared mutable state.

## Optional
```java
String city = userRepo.findById(id)
    .map(User::address)
    .map(Address::city)
    .orElse("Unknown");
```
Use `Optional` as a **return type** for "maybe absent". Don't use it for fields or parameters; avoid `get()` without a check (`orElseThrow()` is explicit).

## Pitfalls
- Side effects inside `map`/`filter` (modifying external lists) → bugs, especially in parallel.
- `Collectors.toMap` throws on duplicate keys unless you pass a merge function.
- Streams aren't always faster than loops; prefer readability.

## Interview questions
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

## Quick recap
Lambda = implementation of a functional interface · method refs are shorthand · stream = source → lazy intermediates → one terminal · element-by-element, short-circuiting · `groupingBy`, `partitioningBy`, `toMap` · Optional for absent return values.
