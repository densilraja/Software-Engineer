# CQRS & Event Sourcing

> **Level:** Advanced · CQRS (Command Query Responsibility Segregation) separates the write model (commands that change state) from read models (queries optimised for screens).

## In one line

CQRS (Command Query Responsibility Segregation) separates the write model (commands that change state) from read models (queries optimised for screens).

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **CQRS & Event Sourcing**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** CQRS (Command Query Responsibility Segregation) separates the write model (commands that change state) from read models (queries optimised for screens).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Pay ₹300 from wallet**

1. **Ravi's app** → **Command handler** (`PayFromWallet ₹300`): Ravi pays for dessert with his wallet. A command says what he wants to do.
2. **Event store** → **Wallet aggregate** (`replay: Opened, Added ₹1000`): The aggregate rebuilds the balance from past events.
3. **Wallet aggregate** (`1000 >= 300, allowed`): Business rules are checked on the write side.
4. **Wallet aggregate** → **Event store** (`append WalletDebited ₹300`): A new event that will never be changed or deleted.

**Show the balance**

5. **Event store** → **Projection** (`WalletDebited ₹300`): The projection listens for new events.
6. **Projection** → **Read model** (`balance = ₹700, add history line`): A simple table shaped for the wallet screen.
7. **Ravi's app** → **Read model** (`GET /wallet`): Reads are fast and never replay events. They may be a few milliseconds behind.
8. **Projection** (`new "monthly spend" report?`): Need a new screen? Replay all past events into a new read model. Nothing was thrown away.

## Small example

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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### CQRS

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

### Event sourcing

```text
Account 42 events:
1 AccountOpened(owner=Asha)
2 MoneyDeposited(1000)
3 MoneyWithdrawn(300)
4 MoneyDeposited(200)
current balance = replay → 900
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

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Skipping the basics of **CQRS & Event Sourcing** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **CQRS & Event Sourcing** locally.
- Copying a snippet from the internet without checking how **CQRS & Event Sourcing** behaves under real production load.

## Interview corner

<details><summary>Is CQRS the same as event sourcing?</summary>
No. CQRS splits read and write models; event sourcing stores state as events. Event sourcing usually needs CQRS for queries, but CQRS works without it.
</details>

<details><summary>How do you get current state in event sourcing?</summary>
Load the latest snapshot and replay subsequent events, or read a projection maintained from the events.
</details>

<details><summary>When is event sourcing a bad idea?</summary>
Simple CRUD domains, teams new to it, or when audit/history isn't valuable enough to justify the complexity.
</details>

## Quick revision

- **What it is:** CQRS (Command Query Responsibility Segregation) separates the write model (commands that change state) from read models (queries optimised for screens).
- CQRS: separate write and read models, synced by events.
- Event sourcing: append-only events are the truth; replay for state.
- Powerful for audit and complex reads; costly in complexity.
- Event store is **append-only**; events are immutable facts.

<details><summary>Quick comparison table (extra reference)</summary>

| Benefit | Cost |
|---|---|
| Read models shaped for each query, scaled separately | Eventual consistency between write and read sides |
| Simpler write model focused on invariants | More moving parts, sync logic |
| Combine data from several services into one view | Rebuild/backfill tooling needed |

</details>
