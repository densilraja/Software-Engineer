# Java 8 → 21 Features

> **Level:** Intermediate · Interviewers expect you to know what changed in the LTS releases (8, 11, 17, 21).

## In one line

Interviewers expect you to know what changed in the LTS releases (8, 11, 17, 21).

## Real-life analogy

Think of it like organising a busy Indian kitchen—every jar, label, and tool has one clear job so nobody wastes time or ruins the dish.

## Why it exists

- **Without it:** Without **Java 8 → 21 Features**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Interviewers expect you to know what changed in the LTS releases (8, 11, 17, 21).

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **sealed Payment** (`closed hierarchy`): A sealed interface lists ALL its implementations.
2. **sealed Payment** → **switch (p)** (`describe(p)`): A switch expression matches on the type and deconstructs the record in one step.
3. **switch (p)** → **case Upi(vpa)** (`p is Upi`): Record pattern: vpa is extracted directly; no cast, no getter call.
4. **switch (p)** → **case Card(last4)** (`p is Card`): Each case binds the components it needs.
5. **switch (p)** → **case Wallet w when …** (`p is Wallet + guard`): When adds a condition to a case.
6. **switch (p)** → **Compiler** (`no default needed`): Because Payment is sealed, the compiler knows every case is covered.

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
