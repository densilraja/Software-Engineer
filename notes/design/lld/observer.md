# Observer

> **Observer** defines a one-to-many dependency: when a **subject** changes state, all registered **observers** are notified automatically. The subject knows only the observer interface, not the concrete listeners.

## Example: order placed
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

## Spring events
```java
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

## Push vs pull
| | Push | Pull |
|---|---|---|
| Notification carries | The data | Just "changed" |
| Observer then | Uses the payload | Queries the subject |

## Pitfalls
- **Synchronous** observers slow the subject; one throwing can break others → async or isolate failures.
- Memory leaks when observers aren't unsubscribed (UI listeners).
- Ordering assumptions between observers.
- Hidden control flow: harder to trace.

## From object pattern to architecture
Observer in-process → **pub/sub** across services (Kafka, SNS, Redis Pub/Sub). Reactive streams (Project Reactor, RxJava) generalise it with backpressure. UI frameworks (React state, Android LiveData) are observers too.

## Interview questions
<details><summary>Observer vs pub/sub?</summary>In Observer the subject keeps the observer list and calls them directly; in pub/sub a broker decouples publishers from subscribers, often across processes and asynchronously.</details>
<details><summary>Why use @TransactionalEventListener?</summary>So side effects like emails run only after the transaction commits, never for rolled-back orders.</details>

## Quick recap
- Subject notifies a list of observers through an interface.
- Add reactions without changing the subject.
- Watch for sync slowness, leaks and failure isolation.
