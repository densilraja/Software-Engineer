# Adapter

> **Level:** Intermediate · Adapter converts the interface of an existing class into the interface clients expect, so incompatible classes can work together without changing either.

## In one line

Adapter converts the interface of an existing class into the interface clients expect, so incompatible classes can work together without changing either.

## Real-life analogy

Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.

## Why it exists

- **Without it:** Without **Adapter**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Adapter converts the interface of an existing class into the interface clients expect, so incompatible classes can work together without changing either.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Charge**

1. **CheckoutService** → **PaymentGateway** (`charge(₹499, tok_123)`): The service speaks our domain language.
2. **PaymentGateway** → **StripePaymentAdapter** (`implemented by`): The adapter implements our interface.
3. **StripePaymentAdapter** → **StripeClient SDK** (`createCharge(49900, "INR", tok_123, {})`): It converts Money to paise and fills vendor-specific arguments.
4. **StripeClient SDK** → **StripePaymentAdapter** (`StripeCharge{succeeded}`): The vendor returns its own type.
5. **StripePaymentAdapter** → **CheckoutService** (`PaymentResult.ok(id)`): Translated back; no Stripe types leak into the domain.

**Swap vendor**

6. **RazorpayAdapter** → **PaymentGateway** (`implements PaymentGateway`): A new adapter for another provider.
7. **CheckoutService** → **RazorpayAdapter** (`same calls`): CheckoutService code doesn't change; only configuration selects the adapter.

## Small example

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
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Adapter** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Adapter** locally.
- Copying a snippet from the internet without checking how **Adapter** behaves under real production load.

## Interview corner

<details><summary>When do you use an adapter?</summary>
When you must use a class whose interface doesn't match what your code expects, typically third-party or legacy code you can't change.
</details>

<details><summary>Adapter vs facade?</summary>
Adapter makes one existing interface fit another; facade provides a simpler interface over many classes.
</details>

<details><summary>Explain Adapter in simple words.</summary>
Adapter converts the interface of an existing class into the interface clients expect, so incompatible classes can work together without changing either.
</details>

## Quick revision

- **What it is:** Adapter converts the interface of an existing class into the interface clients expect, so incompatible classes can work together without changing either.
- Translate one interface into another.
- Prefer composition (object adapter).
- Keeps vendor SDKs at the edges of your system.
- `Arrays.asList()` (array → List), `InputStreamReader` (bytes → chars), `Collections.enumeration`.

<details><summary>Quick comparison table (extra reference)</summary>

| | Object adapter | Class adapter |
|---|---|---|
| How | Holds the adaptee (composition) | Extends the adaptee (inheritance) |
| Flexibility | Works with subclasses of adaptee | Single inheritance in Java limits it |
| Preferred | ✓ | Rare |

</details>
