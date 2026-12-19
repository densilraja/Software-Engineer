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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Interface**

1. **OrderService** → **NotificationSender** (`sender.send(to, msg)`): OrderService only knows the interface.
2. **NotificationSender** → **EmailSender** (`prod config`): In production an EmailSender is injected.
3. **NotificationSender** → **SmsSender** (`switch to SMS`): Switching to SMS means injecting a different implementation.
4. **NotificationSender** → **FakeSender** (`unit test`): Tests inject a fake that just records messages: fast, no network.

**Abstract class (template)**

5. **Report job** → **ReportGenerator** (`generate(request)`): The abstract class owns the algorithm skeleton (final generate()) and shared state like the clock.
6. **ReportGenerator** → **PdfReport** (`fetchData(req)`): Steps that vary are abstract; the concrete subclass fills them in.
7. **PdfReport** → **ReportGenerator** (`rows`): Data comes back to the skeleton.
8. **ReportGenerator** → **PdfReport** (`render(rows)`): Next varying step.
9. **ReportGenerator** (`addFooter() shared`): Common logic lives once in the abstract class.
10. **ReportGenerator** → **Report job** (`PDF bytes`): New ReportGenerator() is impossible; you always work with a concrete subclass through the abstract type.

## Small example

```java
interface A { default String hi() { return "A"; } }
interface B { default String hi() { return "B"; } }
class C implements A, B {
    @Override public String hi() { return A.super.hi(); }   // must resolve explicitly
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Interface

A contract of capabilities. A class can implement **many** interfaces.
```java
public interface NotificationSender {
    void send(String to, String message);              // abstract (implicitly public abstract)

    default void sendAll(List<String> to, String msg) { // default method (Java 8): shared behaviour
        to.forEach(t -> send(t, msg));
    }

    static NotificationSender noop() {                   // static helper (Java 8)
        return (to, msg) -> { };
    }
    // private helper methods allowed since Java 9
}

public class EmailSender implements NotificationSender {
    @Override public void send(String to, String message) { /* SMTP */ }
}
```
- Fields are implicitly `public static final` (constants).
- No constructors, no instance state.
- An interface with exactly one abstract method is a **functional interface** → usable as a lambda.

### Abstract class

A partially built base class: can hold **state**, constructors and both abstract and concrete methods. A class can extend only **one**.
```java
public abstract class ReportGenerator {
    private final Clock clock;                            // state
    protected ReportGenerator(Clock clock) { this.clock = clock; }

    // Template method: fixed algorithm, variable steps
    public final byte[] generate(ReportRequest req) {
        var data = fetchData(req);
        var body = render(data);
        return addFooter(body, clock.instant());
    }
    protected abstract List<Row> fetchData(ReportRequest req);   // subclasses decide
    protected abstract byte[] render(List<Row> rows);
    private byte[] addFooter(byte[] body, Instant at) { … }      // shared
}

class PdfReport extends ReportGenerator { … }
class CsvReport extends ReportGenerator { … }
```
- Cannot be instantiated (`new ReportGenerator()` ❌), but its constructor runs when a subclass is created.
- A class with any abstract method must be declared `abstract`.
- A concrete subclass must implement **all** abstract methods.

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
