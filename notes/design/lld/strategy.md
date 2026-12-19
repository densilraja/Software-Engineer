# Strategy

> **Level:** Intermediate · Strategy defines a family of interchangeable algorithms behind one interface, so the client can choose one at runtime instead of hard-coding if/else branches.

## In one line

Strategy defines a family of interchangeable algorithms behind one interface, so the client can choose one at runtime instead of hard-coding if/else branches.

## Real-life analogy

Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.

## Why it exists

- **Without it:** Without **Strategy**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Strategy defines a family of interchangeable algorithms behind one interface, so the client can choose one at runtime instead of hard-coding if/else branches.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Standard**

1. **Customer** → **Checkout** (`Standard, 2 kg`): The context is configured with a strategy.
2. **Checkout** → **ShippingStrategy** (`shipping.cost(parcel)`): Checkout only knows the interface.
3. **Checkout** → **StandardShipping** (`delegate`): ₹40 + 2×₹10 = ₹60.

**Swap at runtime**

4. **Customer** → **Checkout** (`switch to Express`): SetShipping(new ExpressShipping()).
5. **Checkout** → **ExpressShipping** (`delegate`): ₹120 + 2×₹25 = ₹170.
6. **Customer** → **Checkout** (`cart now ₹1,200, promo on`): Marketing adds a new rule.
7. **Checkout** → **FreeOverThreshold** (`delegate`): A new strategy class, zero changes to Checkout.

## Small example

```java
@Component("EXPRESS") class ExpressShipping implements ShippingStrategy { ... }
@Service class ShippingQuotes {
  private final Map<String, ShippingStrategy> strategies;   // bean name → bean
  ShippingQuotes(Map<String, ShippingStrategy> strategies) { this.strategies = strategies; }
  Money quote(String type, Parcel p) { return strategies.get(type).cost(p); }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Example: shipping cost

```java
interface ShippingStrategy { Money cost(Parcel p); }

class StandardShipping implements ShippingStrategy { public Money cost(Parcel p) { return Money.inr(40 + 10 * p.kg()); } }
class ExpressShipping  implements ShippingStrategy { public Money cost(Parcel p) { return Money.inr(120 + 25 * p.kg()); } }
class FreeOverThreshold implements ShippingStrategy {
  public Money cost(Parcel p) { return p.value().gte(Money.inr(999)) ? Money.ZERO : Money.inr(49); }
}

class Checkout {
  private ShippingStrategy shipping;
  Checkout(ShippingStrategy shipping) { this.shipping = shipping; }
  void setShipping(ShippingStrategy s) { this.shipping = s; }      // swap at runtime
  Money total(Cart c) { return c.subtotal().plus(shipping.cost(c.parcel())); }
}
```
With lambdas, simple strategies are just functions: `Function<Parcel, Money> standard = p -> ...`.

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Strategy** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Strategy** locally.
- Copying a snippet from the internet without checking how **Strategy** behaves under real production load.

## Interview corner

<details><summary>How does Strategy follow open/closed?</summary>
New algorithms are new classes implementing the interface; the context class doesn't change.
</details>

<details><summary>Strategy vs template method?</summary>
Strategy uses composition to swap the whole algorithm at runtime; template method uses inheritance to vary steps of a fixed algorithm.
</details>

<details><summary>Explain Strategy in simple words.</summary>
Strategy defines a family of interchangeable algorithms behind one interface, so the client can choose one at runtime instead of hard-coding if/else branches.
</details>

## Quick revision

- **What it is:** Strategy defines a family of interchangeable algorithms behind one interface, so the client can choose one at runtime instead of hard-coding if/else branches.
- One interface, many algorithms, chosen at runtime.
- Replaces conditionals; lambdas for simple cases.
- Spring can inject all strategies as a map.
- **Watch out:** Skipping the basics of Strategy and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| | Strategy | State |
|---|---|---|
| Who picks | Client / configuration | The object itself, as it transitions |
| Do implementations know each other? | No | Often (they trigger the next state) |
| Purpose | Choose **how** to do something | Change behaviour **as state changes** |

</details>
