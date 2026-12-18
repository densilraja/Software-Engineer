# Abstraction: Abstract Classes & Interfaces

> **Level:** Beginner · Abstraction = expose what something does and hide how it does it.

## In one line

Abstraction = expose what something does and hide how it does it.

## Real-life analogy

Abstraction is driving a car. You only see the steering wheel, brake, and accelerator. You do not need to know how fuel burns inside the engine.

## Why it exists

- **Without it:** Without **Abstraction: Abstract Classes & Interfaces**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Abstraction = expose what something does and hide how it does it.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **OrderService** → **NotificationSender** (`sender.send(to, msg)`): OrderService only knows the interface.
2. **NotificationSender** → **EmailSender** (`prod config`): In production an EmailSender is injected.
3. **NotificationSender** → **SmsSender** (`switch to SMS`): Switching to SMS means injecting a different implementation.
4. **NotificationSender** → **FakeSender** (`unit test`): Tests inject a fake that just records messages: fast, no network.
5. **Report job** → **ReportGenerator** (`generate(request)`): The abstract class owns the algorithm skeleton (final generate()) and shared state like the clock.
6. **ReportGenerator** → **PdfReport** (`fetchData(req)`): Steps that vary are abstract; the concrete subclass fills them in.

## Small example

```java
interface A { default String hi() { return "A"; } }
interface B { default String hi() { return "B"; } }
class C implements A, B {
    @Override public String hi() { return A.super.hi(); }   // must resolve explicitly
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Abstraction: Abstract Classes & Interfaces** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Abstraction: Abstract Classes & Interfaces** locally.
- Copying a snippet from the internet without checking how **Abstraction: Abstract Classes & Interfaces** behaves under real production load.

## Interview corner

<details><summary>Can an abstract class have a constructor?</summary>
Yes. It runs when a concrete subclass is instantiated, to initialise the abstract class's fields.
</details>

<details><summary>Can an abstract class have no abstract methods?</summary>
Yes. It just can't be instantiated (e.g. a base class meant only to be extended).
</details>

<details><summary>Why were default methods added to interfaces?</summary>
To evolve interfaces (like adding stream() to Collection in Java 8) without breaking all existing implementations.
</details>

<details><summary>Can an interface extend another interface? A class?</summary>
An interface can extend multiple interfaces. It can't extend a class.
</details>

<details><summary>When choose abstract class over interface?</summary>
When implementations share state or a fixed algorithm (template method) and form a true IS-A hierarchy. Otherwise prefer interfaces.
</details>

## Quick revision

- **What it is:** Abstraction = expose what something does and hide how it does it.
- Fields are implicitly `public static final` (constants).
- No constructors, no instance state.
- An interface with exactly one abstract method is a **functional interface** → usable as a lambda.
- Cannot be instantiated (`new ReportGenerator()` ❌), but its constructor runs when a subclass is created.

<details><summary>Quick comparison table (extra reference)</summary>

| | Interface | Abstract class |
|---|---|---|
| Inheritance | Implement many | Extend one |
| State (instance fields) | ✗ (constants only) | ✓ |
| Constructors | ✗ | ✓ |
| Methods | abstract, default, static, private | any kind |
| Access of members | public (private helpers) | any |
| Models | A **capability** ("can send", "is comparable") | A **base type** with shared state/logic ("is a report generator") |
| Evolve without breaking | Add `default` methods | Add concrete methods |

</details>
