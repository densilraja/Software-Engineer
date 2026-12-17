# Dependency Inversion Principle (D)

> "High-level modules should not depend on low-level modules; **both should depend on abstractions**. Abstractions should not depend on details." The business core owns the interfaces; infrastructure implements them.

## Violation
```java
class OrderService {
  private final MySqlOrderDao dao = new MySqlOrderDao();   // concrete, low-level
  private final SmtpMailer mailer = new SmtpMailer();       // concrete, low-level
}
```
Business logic now depends on MySQL and SMTP: hard to test, hard to swap.

## Inverted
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

## DIP vs DI vs IoC
| Term | What it is |
|---|---|
| **DIP** | Design principle: depend on abstractions owned by high-level code |
| **DI** | Technique: pass dependencies in (constructor) |
| **IoC container** | Tool that does DI for you (Spring) |

## Architectures built on DIP
Hexagonal (ports & adapters), Clean Architecture, Onion: the domain defines **ports** (interfaces), adapters (REST, JPA, Kafka) plug in.

## Benefits
- Unit tests with in-memory fakes.
- Swap MySQL → PostgreSQL, SMTP → SES without touching business rules.
- Parallel development against interfaces.

## Interview questions
<details><summary>Who should own the interface, the service or the DAO module?</summary>The high-level (domain) module, so it doesn't depend on infrastructure details.</details>
<details><summary>Is using Spring DI enough to follow DIP?</summary>Not if you inject concrete low-level classes; DIP is about depending on abstractions defined by the policy layer.</details>

## Quick recap
- Business code depends on interfaces it owns.
- Infrastructure implements them; DI wires them.
- Foundation of hexagonal/clean architecture.
