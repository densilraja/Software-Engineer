# State

> **Level:** Intermediate · State lets an object change its behaviour when its internal state changes, by delegating to a state object.

## In one line

State lets an object change its behaviour when its internal state changes, by delegating to a state object.

## Real-life analogy

Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power cut never wipes it out.

## Why it exists

- **Without it:** Without **State**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** State lets an object change its behaviour when its internal state changes, by delegating to a state object.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Happy path**

1. **Order (context)** → **Created** (`pay()`): Order delegates to its current state object.
2. **Created** → **Paid** (`capture payment → Paid`): The state performs the action and returns the next state.
3. **Paid** → **Shipped** (`ship() → Shipped`): Each state only implements the transitions it allows.
4. **Shipped** → **Delivered** (`deliver() → Delivered`): Final state.

**Cancel & invalid**

5. **Paid** → **Cancelled** (`cancel() → refund → Cancelled`): Paid knows it must refund when cancelled; Created wouldn't.
6. **Order (context)** → **Cancelled** (`ship()`): Someone tries to ship a cancelled order.
7. **Cancelled** (`IllegalStateException`): Cancelled doesn't override ship(), so the default throws.

## Small example

```text
CREATED --pay--> PAID --ship--> SHIPPED --deliver--> DELIVERED
   |               |
 cancel          cancel (refund)
   ↓               ↓
CANCELLED       CANCELLED
```

**Expected output:** Runs cleanly and confirms the expected behaviour for State.

## Hands-on: more code and commands

### Example: order lifecycle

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

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Transitions return the next state; illegal ones fail clearly.
- Skipping the basics of **State** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **State** locally.

## Interview corner

<details><summary>State vs Strategy?</summary>
Both delegate to interchangeable objects, but in State the object switches its own delegate as it transitions; in Strategy the client chooses an algorithm.
</details>

<details><summary>How do you persist a state-pattern object?</summary>
Store the state's identifier (enum/name) and map it back to the state class when loading.
</details>

<details><summary>Explain State in simple words.</summary>
State lets an object change its behaviour when its internal state changes, by delegating to a state object. Think of it like this: Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power…
</details>

## Quick revision

- **What it is:** State lets an object change its behaviour when its internal state changes, by delegating to a state object.
- One class per state; the context delegates.
- Transitions return the next state; illegal ones fail clearly.
- Great for lifecycles; enums or engines for simpler/longer ones.
- **Enum with transition table** for simple workflows:
