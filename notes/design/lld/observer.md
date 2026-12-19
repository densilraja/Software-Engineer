# Observer

> **Level:** Intermediate · Observer defines a one-to-many dependency: when a subject changes state, all registered observers are notified automatically.

## In one line

Observer defines a one-to-many dependency: when a subject changes state, all registered observers are notified automatically.

## Real-life analogy

Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.

## Why it exists

- **Without it:** Without **Observer**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Observer defines a one-to-many dependency: when a subject changes state, all registered observers are notified automatically.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Notify**

1. **Checkout** → **OrderService** (`place(order #9002)`): The subject changes state.
2. **OrderService** (`save, then notify all`): It loops over registered listeners via the OrderListener interface.
3. **OrderService** → **EmailReceipt**, **LoyaltyPoints**, **Analytics** (`onOrderPlaced(order)`): Each observer reacts independently.

**Subscribe**

4. **SmsAlert** → **OrderService** (`subscribe(this)`): A new observer registers at runtime.
5. **Checkout** → **OrderService** (`place(order #9003)`): Next state change.
6. **OrderService** → **EmailReceipt**, **LoyaltyPoints**, **Analytics**, **SmsAlert** (`notify 4 observers`): OrderService code never changed.
7. **Analytics** (`throws?`): Synchronous observers can slow or break the subject: use async events or isolate errors.

## Small example

```java
// Minimal example: Observer
record OrderPlaced(long orderId) {}

@Service class OrderService {
  private final ApplicationEventPublisher events;
  void place(Order o) { repo.save(o); events.publishEvent(new OrderPlaced(o.id())); }
}

@Component class EmailReceipt {
  @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
  @Async
  void on(OrderPlaced e) { ... }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Example: order placed

```java
interface OrderListener { void onOrderPlaced(Order order); }

class OrderService {
  private final List<OrderListener> listeners = new CopyOnWriteArrayList<>();
  void subscribe(OrderListener l) { listeners.add(l); }
  void place(Order o) {
    repo.save(o);
    listeners.forEach(l -> l.onOrderPlaced(o));   // notify
  }
}

class EmailReceipt implements OrderListener { public void onOrderPlaced(Order o) { mail(o); } }
class LoyaltyPoints implements OrderListener { public void onOrderPlaced(Order o) { addPoints(o); } }
class Analytics     implements OrderListener { public void onOrderPlaced(Order o) { track(o); } }
```
Adding SMS = new listener; `OrderService` unchanged.

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- **Synchronous** observers slow the subject; one throwing can break others → async or isolate failures.
- Add reactions without changing the subject.
- Skipping the basics of **Observer** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Observer vs pub/sub?</summary>
In Observer the subject keeps the observer list and calls them directly; in pub/sub a broker decouples publishers from subscribers, often across processes and asynchronously.
</details>

<details><summary>Why use @TransactionalEventListener?</summary>
So side effects like emails run only after the transaction commits, never for rolled-back orders.
</details>

<details><summary>Explain Observer in simple words.</summary>
Observer defines a one-to-many dependency: when a subject changes state, all registered observers are notified automatically. Think of it like this: Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.
</details>

## Quick revision

- **What it is:** Observer defines a one-to-many dependency: when a subject changes state, all registered observers are notified automatically.
- Subject notifies a list of observers through an interface.
- Add reactions without changing the subject.
- Watch for sync slowness, leaks and failure isolation.
- **Synchronous** observers slow the subject; one throwing can break others → async or isolate failures.

<details><summary>Quick comparison table (extra reference)</summary>

| | Push | Pull |
|---|---|---|
| Notification carries | The data | Just "changed" |
| Observer then | Uses the payload | Queries the subject |

</details>
