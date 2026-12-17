# CQRS & Event Sourcing

> **CQRS** (Command Query Responsibility Segregation) separates the **write model** (commands that change state) from **read models** (queries optimised for screens). **Event sourcing** stores the **sequence of events** as the source of truth instead of current state. They're often used together but are independent.

## CQRS
```text
Commands (PlaceOrder, CancelOrder) → write model (normalized, enforces rules) → DB
                                         ↓ events
Queries (order history screen, search) ← read models (denormalized views, Elasticsearch, Redis)
```
| Benefit | Cost |
|---|---|
| Read models shaped for each query, scaled separately | Eventual consistency between write and read sides |
| Simpler write model focused on invariants | More moving parts, sync logic |
| Combine data from several services into one view | Rebuild/backfill tooling needed |

Use when reads and writes differ a lot (complex dashboards, search, high read:write ratio), not for simple CRUD.

## Event sourcing
```text
Account 42 events:
1 AccountOpened(owner=Asha)
2 MoneyDeposited(1000)
3 MoneyWithdrawn(300)
4 MoneyDeposited(200)
current balance = replay → 900
```
```java
class Account {
  private BigDecimal balance = BigDecimal.ZERO;
  void apply(Event e) {
    switch (e) {
      case MoneyDeposited d -> balance = balance.add(d.amount());
      case MoneyWithdrawn w -> balance = balance.subtract(w.amount());
      default -> {}
    }
  }
  List<Event> withdraw(BigDecimal amt) {
    if (balance.compareTo(amt) < 0) throw new InsufficientFunds();
    return List.of(new MoneyWithdrawn(amt));          // decide → emit event, then apply
  }
}
```
- Event store is **append-only**; events are immutable facts.
- **Snapshots** every N events speed up loading.
- **Projections** consume events to build read models (CQRS).

| Pros | Cons |
|---|---|
| Full audit trail, time travel ("balance on 1 March") | Learning curve, event schema evolution |
| Rebuild new read models by replaying | Querying current state needs projections |
| Natural fit for event-driven integration | Eventual consistency, GDPR deletion is tricky |

Tools: EventStoreDB, Axon Framework, Kafka (as a log, with care), plain PostgreSQL tables.

## Interview questions
<details><summary>Is CQRS the same as event sourcing?</summary>No. CQRS splits read and write models; event sourcing stores state as events. Event sourcing usually needs CQRS for queries, but CQRS works without it.</details>
<details><summary>How do you get current state in event sourcing?</summary>Load the latest snapshot and replay subsequent events, or read a projection maintained from the events.</details>
<details><summary>When is event sourcing a bad idea?</summary>Simple CRUD domains, teams new to it, or when audit/history isn't valuable enough to justify the complexity.</details>

## Quick recap
- CQRS: separate write and read models, synced by events.
- Event sourcing: append-only events are the truth; replay for state.
- Powerful for audit and complex reads; costly in complexity.
