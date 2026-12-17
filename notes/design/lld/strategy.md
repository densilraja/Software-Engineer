# Strategy

> **Strategy** defines a family of interchangeable algorithms behind one interface, so the client can choose one at runtime instead of hard-coding `if/else` branches.

## Example: shipping cost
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

## Selecting strategies in Spring
```java
@Component("EXPRESS") class ExpressShipping implements ShippingStrategy { ... }
@Service class ShippingQuotes {
  private final Map<String, ShippingStrategy> strategies;   // bean name → bean
  ShippingQuotes(Map<String, ShippingStrategy> strategies) { this.strategies = strategies; }
  Money quote(String type, Parcel p) { return strategies.get(type).cost(p); }
}
```

## Real examples
`Comparator` passed to `sort`, `ThreadPoolExecutor`'s `RejectedExecutionHandler`, Spring Security's `PasswordEncoder`, load-balancing algorithms, retry/backoff policies, pricing and tax rules per country, compression algorithms.

## Strategy vs State
| | Strategy | State |
|---|---|---|
| Who picks | Client / configuration | The object itself, as it transitions |
| Do implementations know each other? | No | Often (they trigger the next state) |
| Purpose | Choose **how** to do something | Change behaviour **as state changes** |

## Interview questions
<details><summary>How does Strategy follow open/closed?</summary>New algorithms are new classes implementing the interface; the context class doesn't change.</details>
<details><summary>Strategy vs template method?</summary>Strategy uses composition to swap the whole algorithm at runtime; template method uses inheritance to vary steps of a fixed algorithm.</details>

## Quick recap
- One interface, many algorithms, chosen at runtime.
- Replaces conditionals; lambdas for simple cases.
- Spring can inject all strategies as a map.
