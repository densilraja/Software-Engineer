# Adapter

> **Adapter** converts the interface of an existing class into the interface clients expect, so incompatible classes can work together without changing either. Like a travel plug adapter.

## Example: integrating a third-party payment SDK
```java
// Our domain interface
interface PaymentGateway {
  PaymentResult charge(Money amount, String cardToken);
}

// Third-party SDK with a different shape (can't modify)
class StripeClient {
  StripeCharge createCharge(long amountInPaise, String currency, String source, Map<String,String> meta) { ... }
}

// Adapter
class StripePaymentAdapter implements PaymentGateway {
  private final StripeClient stripe;
  StripePaymentAdapter(StripeClient stripe) { this.stripe = stripe; }

  @Override
  public PaymentResult charge(Money amount, String cardToken) {
    StripeCharge c = stripe.createCharge(amount.toMinorUnits(), amount.currency().getCurrencyCode(), cardToken, Map.of());
    return c.succeeded() ? PaymentResult.ok(c.getId()) : PaymentResult.failed(c.getFailureMessage());
  }
}
```
Switching to Razorpay = write `RazorpayPaymentAdapter`; the rest of the app is untouched.

## Object vs class adapter
| | Object adapter | Class adapter |
|---|---|---|
| How | Holds the adaptee (composition) | Extends the adaptee (inheritance) |
| Flexibility | Works with subclasses of adaptee | Single inheritance in Java limits it |
| Preferred | ✓ | Rare |

## Where you see adapters
- `Arrays.asList()` (array → List), `InputStreamReader` (bytes → chars), `Collections.enumeration`.
- Spring MVC `HandlerAdapter` lets the DispatcherServlet call different handler types.
- Hexagonal architecture's "adapters" (REST, JPA, Kafka) around domain ports.
- Anti-corruption layer in DDD: translate a legacy system's model into yours.

## Adapter vs similar patterns
| Pattern | Intent |
|---|---|
| Adapter | Change the **interface** |
| Decorator | Same interface, **add behaviour** |
| Proxy | Same interface, **control access** |
| Facade | **Simplify** a whole subsystem with a new interface |

## Interview questions
<details><summary>When do you use an adapter?</summary>When you must use a class whose interface doesn't match what your code expects, typically third-party or legacy code you can't change.</details>
<details><summary>Adapter vs facade?</summary>Adapter makes one existing interface fit another; facade provides a simpler interface over many classes.</details>

## Quick recap
- Translate one interface into another.
- Prefer composition (object adapter).
- Keeps vendor SDKs at the edges of your system.
