# Java 8 → 21 Features

> Interviewers expect you to know what changed in the LTS releases (8, 11, 17, 21). Here is what matters day to day, with examples.

## Java 8 (2014): the functional release
- **Lambdas, method references, functional interfaces** (`Function`, `Predicate`, …).
- **Streams API** (`filter`, `map`, `collect`, `groupingBy`).
- **Optional** for possibly-absent return values.
- **Default and static methods** in interfaces.
- **java.time** (`LocalDate`, `LocalDateTime`, `Instant`, `Duration`, `ZonedDateTime`): immutable, replaces `Date`/`Calendar`.
- `CompletableFuture`, `ConcurrentHashMap` improvements, `StringJoiner`, Base64, Nashorn (removed later), Metaspace replaces PermGen.

## Java 9–11
- **Module system** (JPMS, `module-info.java`) (9).
- **Collection factory methods** `List.of`, `Set.of`, `Map.of` (9).
- `Optional.ifPresentOrElse`, `or`, `stream` (9); `Stream.takeWhile/dropWhile/iterate` (9).
- **JShell** REPL (9). Private interface methods (9).
- **`var`** local type inference (10): `var orders = new ArrayList<Order>();`
- **HttpClient** (11, standard): HTTP/2, async.
- String: `isBlank`, `lines`, `strip`, `repeat` (11); `Files.readString/writeString` (11).
- Run a source file directly: `java Hello.java` (11).

## Java 12–17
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

## Java 18–21
- **Virtual threads** (21, Project Loom): cheap JVM-managed threads for blocking I/O.
```java
try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
    IntStream.range(0, 10_000).forEach(i -> exec.submit(() -> callRemoteApi(i)));
}
```
- **Pattern matching for switch** + **record patterns** (21): exhaustive over sealed types, no `default` needed.
```java
String describe(Payment p) {
    return switch (p) {
        case Upi(String vpa)        -> "UPI " + vpa;
        case Card(String last4)     -> "Card ****" + last4;
        case Wallet w when w.id().startsWith("PROMO") -> "Promo wallet";
        case Wallet w               -> "Wallet " + w.id();
    };
}
```
- **Sequenced collections** (21): `getFirst()`, `getLast()`, `reversed()` on `List`, `Deque`, `LinkedHashSet`, `LinkedHashMap`.
- Generational ZGC (21), UTF-8 by default (18), simple web server `jwebserver` (18).

## Beyond 21 (good to mention)
Unnamed variables `_` (22), stream gatherers (24), structured concurrency and scoped values (previews → final in recent releases), flexible constructor bodies, `import module`, compact source files with instance `main` (25 LTS).

## LTS versions
8 (2014) · 11 (2018) · 17 (2021) · 21 (2023) · 25 (2025). Spring Boot 3.x requires **Java 17+**.

## Interview questions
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

## Quick recap
8: lambdas, streams, Optional, java.time · 11: var, HttpClient, String helpers · 17: records, sealed, switch expressions, text blocks, pattern instanceof · 21: virtual threads, pattern-matching switch, record patterns, sequenced collections.
