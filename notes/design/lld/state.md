# State

> **State** lets an object change its behaviour when its internal state changes, by delegating to a **state object**. It replaces large `switch(status)` blocks spread across many methods with one class per state.

## Example: order lifecycle
```text
CREATED --pay--> PAID --ship--> SHIPPED --deliver--> DELIVERED
   |               |
 cancel          cancel (refund)
   ↓               ↓
CANCELLED       CANCELLED
```

```java
interface OrderState {
  default OrderState pay(Order o)     { throw illegal("pay"); }
  default OrderState ship(Order o)    { throw illegal("ship"); }
  default OrderState deliver(Order o) { throw illegal("deliver"); }
  default OrderState cancel(Order o)  { throw illegal("cancel"); }
  private IllegalStateException illegal(String a) { return new IllegalStateException(a + " not allowed in " + getClass().getSimpleName()); }
}

class Created implements OrderState {
  public OrderState pay(Order o)    { o.capturePayment(); return new Paid(); }
  public OrderState cancel(Order o) { return new Cancelled(); }
}
class Paid implements OrderState {
  public OrderState ship(Order o)   { o.createShipment(); return new Shipped(); }
  public OrderState cancel(Order o) { o.refund(); return new Cancelled(); }
}
class Shipped implements OrderState { public OrderState deliver(Order o) { return new Delivered(); } }
class Delivered implements OrderState {}
class Cancelled implements OrderState {}

class Order {
  private OrderState state = new Created();
  void pay()    { state = state.pay(this); }
  void ship()   { state = state.ship(this); }
  void cancel() { state = state.cancel(this); }
}
```
Invalid transitions (ship a cancelled order) fail in one obvious place.

## Alternatives
- **Enum with transition table** for simple workflows:
  `enum Status { CREATED(Set.of(PAID, CANCELLED)), … }` plus `canMoveTo()`.
- **Spring Statemachine** / workflow engines (Temporal, Camunda) for long-running, persisted processes.
- Persist the state name in the DB; rebuild the state object on load.

## Where it appears
Order and payment workflows, TCP connection states, vending machines, document approval, traffic lights, game characters, circuit breakers (closed → open → half-open).

## Interview questions
<details><summary>State vs Strategy?</summary>Both delegate to interchangeable objects, but in State the object switches its own delegate as it transitions; in Strategy the client chooses an algorithm.</details>
<details><summary>How do you persist a state-pattern object?</summary>Store the state's identifier (enum/name) and map it back to the state class when loading.</details>

## Quick recap
- One class per state; the context delegates.
- Transitions return the next state; illegal ones fail clearly.
- Great for lifecycles; enums or engines for simpler/longer ones.
