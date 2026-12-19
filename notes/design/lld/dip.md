# Dependency Inversion (D)

> **Level:** Beginner · "High-level modules should not depend on low-level modules; both should depend on abstractions.

## In one line

"High-level modules should not depend on low-level modules; both should depend on abstractions.

## Real-life analogy

Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.

## Why it exists

- **Without it:** Without **Dependency Inversion (D)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** "High-level modules should not depend on low-level modules; both should depend on abstractions.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Wiring**

1. **OrderService** → **OrderRepository** (`uses abstraction`): The service only knows the interface its own module defines.
2. **JpaOrderRepository** → **OrderRepository** (`implements`): The source dependency points inward: infrastructure depends on the domain.
3. **SesNotifier** → **Notifier** (`implements`): Same for notifications.
4. **OrderService** → **Notifier** (`orderPlaced()`): At runtime calls flow outward through the interface.

**Swap in tests**

5. **InMemoryRepository** → **OrderRepository** (`implements`): A fake repository for unit tests.
6. **OrderService** → **InMemoryRepository** (`save() in memory`): No database needed; the service code is unchanged.

## Small example

```java
class OrderService {
  private final MySqlOrderDao dao = new MySqlOrderDao();   // concrete, low-level
  private final SmtpMailer mailer = new SmtpMailer();       // concrete, low-level
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Inverted

```java
// domain module owns the abstractions
interface OrderRepository { void save(Order o); }
interface Notifier { void orderPlaced(Order o); }

class OrderService {
  private final OrderRepository repo; private final Notifier notifier;
  OrderService(OrderRepository repo, Notifier notifier) { this.repo = repo; this.notifier = notifier; }
  void place(Order o) { repo.save(o); notifier.orderPlaced(o); }
}

// infrastructure module implements them
class JpaOrderRepository implements OrderRepository { ... }
class SesNotifier implements Notifier { ... }
```
The **source-code dependency arrow points inward** (infra → domain), opposite to the runtime call direction (domain → infra).

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Swap MySQL → PostgreSQL, SMTP → SES without touching business rules.
- Skipping the basics of **Dependency Inversion (D)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Dependency Inversion (D)** locally.

## Interview corner

<details><summary>Who should own the interface, the service or the DAO module?</summary>
The high-level (domain) module, so it doesn't depend on infrastructure details.
</details>

<details><summary>Is using Spring DI enough to follow DIP?</summary>
Not if you inject concrete low-level classes; DIP is about depending on abstractions defined by the policy layer.
</details>

<details><summary>Explain Dependency Inversion (D) in simple words.</summary>
"High-level modules should not depend on low-level modules; both should depend on abstractions. Think of it like this: Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.
</details>

## Quick revision

- **What it is:** "High-level modules should not depend on low-level modules; both should depend on abstractions.
- Business code depends on interfaces it owns.
- Infrastructure implements them; DI wires them.
- Foundation of hexagonal/clean architecture.
- Unit tests with in-memory fakes.

<details><summary>Quick comparison table (extra reference)</summary>

| Term | What it is |
|---|---|
| **DIP** | Design principle: depend on abstractions owned by high-level code |
| **DI** | Technique: pass dependencies in (constructor) |
| **IoC container** | Tool that does DI for you (Spring) |

</details>
