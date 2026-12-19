# Java 8 → 21 Features

> **Level:** Intermediate · Interviewers expect you to know what changed in the LTS releases (8, 11, 17, 21).

## In one line

Interviewers expect you to know what changed in the LTS releases (8, 11, 17, 21).

## Real-life analogy

Think of it like organising a busy Indian kitchen: every jar, label, and tool has one clear job so nobody wastes time or ruins the dish.

## Why it exists

- **Without it:** Without **Java 8 → 21 Features**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Interviewers expect you to know what changed in the LTS releases (8, 11, 17, 21).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Sealed + records + switch**

1. **sealed Payment** (`closed hierarchy`): A sealed interface lists ALL its implementations.
2. **sealed Payment** → **switch (p)** (`describe(p)`): A switch expression matches on the type and deconstructs the record in one step.
3. **switch (p)** → **case Upi(vpa)** (`p is Upi`): Record pattern: vpa is extracted directly; no cast, no getter call.
4. **switch (p)** → **case Card(last4)** (`p is Card`): Each case binds the components it needs.
5. **switch (p)** → **case Wallet w when …** (`p is Wallet + guard`): When adds a condition to a case.
6. **switch (p)** → **Compiler** (`no default needed`): Because Payment is sealed, the compiler knows every case is covered.

**Virtual threads (21)**

7. **10,000 tasks** → **Virtual threads** (`newVirtualThreadPerTaskExecutor()`): Create one cheap virtual thread per task: 10,000 is fine (platform threads would need ~10 GB of stacks).
8. **Virtual threads** → **Carrier threads** (`mount & run`): The JVM mounts virtual threads onto a few carrier (platform) threads.
9. **Carrier threads** → **Virtual threads** (`blocking I/O → unmount`): When a virtual thread blocks on I/O, it's unmounted and its carrier immediately runs another one.
10. **Carrier threads** (`high throughput`): Simple blocking code with async-level scalability.

## Small example

```java
// Minimal example: Java 8 → 21 Features
String describe(Payment p) {
    return switch (p) {
        case Upi(String vpa)        -> "UPI " + vpa;
        case Card(String last4)     -> "Card ****" + last4;
        case Wallet w when w.id().startsWith("PROMO") -> "Promo wallet";
        case Wallet w               -> "Wallet " + w.id();
    };
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Java 12–17

- **Switch expressions** (14):
```java
int days = switch (month) {
    case FEB -> leap ? 29 : 28;
    case APR, JUN, SEP, NOV -> 30;
    default -> 31;
};
```
- **Text blocks** (15):
```java
String sql = """
    SELECT id, total
    FROM orders
    WHERE status = 'PAID'
    """;
```
- **Records** (16): immutable data carriers with constructor, accessors, `equals`, `hashCode`, `toString` generated.
```java
public record OrderDto(long id, String customer, BigDecimal total) {
    public OrderDto {                       // compact constructor for validation
        Objects.requireNonNull(customer);
    }
}
```
- **Pattern matching for `instanceof`** (16): `if (obj instanceof String s && !s.isBlank()) …`
- **Sealed classes** (17): restrict who can extend a type.
```java
public sealed interface Payment permits Upi, Card, Wallet {}
public record Upi(String vpa) implements Payment {}
public record Card(String last4) implements Payment {}
public record Wallet(String id) implements Payment {}
```
- Helpful NullPointerException messages (14), `Stream.toList()` (16), ZGC production-ready (15).

### Java 18–21

- **Virtual threads** (21, Project Loom): cheap JVM-managed threads for blocking I/O.
```java
try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
    IntStream.range(0, 10_000).forEach(i -> exec.submit(() -> callRemoteApi(i)));
}
```
- **Pattern matching for switch** + **record patterns** (21): exhaustive over sealed types, no `default` needed.
- **Sequenced collections** (21): `getFirst()`, `getLast()`, `reversed()` on `List`, `Deque`, `LinkedHashSet`, `LinkedHashMap`.
- Generational ZGC (21), UTF-8 by default (18), simple web server `jwebserver` (18).

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Java 8 → 21 Features** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Java 8 → 21 Features** locally.
- Copying a snippet from the internet without checking how **Java 8 → 21 Features** behaves under real production load.

## Interview corner

<details><summary>What problems do records solve?</summary>
Boilerplate for immutable data classes: constructor, private final fields, accessors, equals, hashCode and toString are generated from the components.
</details>

<details><summary>Why sealed classes?</summary>
To model a closed set of subtypes (algebraic data types). The compiler knows all cases, enabling exhaustive switch without default and protecting invariants.
</details>

<details><summary>When do virtual threads help and when don't they?</summary>
They help thread-per-request code that blocks on I/O by allowing huge numbers of concurrent tasks. They don't speed up CPU-bound work, and code that pins carrier threads (long synchronized sections around I/O on older JDKs, native calls) limits the benefit.
</details>

<details><summary>What's new in java.time compared to Date?</summary>
Immutable, thread-safe types with clear separation (LocalDate, Instant, ZonedDateTime, Duration, Period) and a fluent API.
</details>

<details><summary>What does var do? Is Java dynamically typed now?</summary>
Local variable type inference at compile time only; the type is still static and fixed.
</details>

## Quick revision

- **What it is:** Interviewers expect you to know what changed in the LTS releases (8, 11, 17, 21).
- **Lambdas, method references, functional interfaces** (`Function`, `Predicate`, …).
- **Streams API** (`filter`, `map`, `collect`, `groupingBy`).
- **Optional** for possibly-absent return values.
- **Default and static methods** in interfaces.
