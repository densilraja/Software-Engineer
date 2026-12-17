# Abstraction: Abstract Classes & Interfaces

> **Abstraction** = expose **what** something does and hide **how** it does it. Callers depend on a contract, implementations can change freely. In Java you build abstractions with **interfaces** and **abstract classes**.

## Interface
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

## Abstract class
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

## Interface vs abstract class
| | Interface | Abstract class |
|---|---|---|
| Inheritance | Implement many | Extend one |
| State (instance fields) | ✗ (constants only) | ✓ |
| Constructors | ✗ | ✓ |
| Methods | abstract, default, static, private | any kind |
| Access of members | public (private helpers) | any |
| Models | A **capability** ("can send", "is comparable") | A **base type** with shared state/logic ("is a report generator") |
| Evolve without breaking | Add `default` methods | Add concrete methods |

**Rule of thumb:** start with an **interface** for the contract. Add an abstract class only when several implementations share real state or an algorithm skeleton (often both: `List` interface + `AbstractList` base class).

## Diamond with default methods
```java
interface A { default String hi() { return "A"; } }
interface B { default String hi() { return "B"; } }
class C implements A, B {
    @Override public String hi() { return A.super.hi(); }   // must resolve explicitly
}
```
Rules: class methods win over interface defaults; a more specific interface wins; otherwise you must override.

## Why abstraction matters
- **Loose coupling:** `OrderService` depends on `PaymentGateway`, not `RazorpayClient`.
- **Testability:** inject a fake implementation in tests.
- **Dependency Inversion (SOLID 'D')** and **Open/Closed ('O')**.

## Real-world view
Spring Data: you write `interface OrderRepository extends JpaRepository<Order, Long>` and Spring generates the implementation. JDBC: your code uses `Connection`, `PreparedStatement` interfaces; the MySQL or Postgres driver supplies the classes.

## Interview questions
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

## Quick recap
Abstraction = contract over implementation · interface = capability, many per class · abstract class = shared state + skeleton, one per class · default methods evolve interfaces · program to interfaces.
