# Abstract Factory

> **Level:** Intermediate · Abstract Factory creates whole families of related objects through one interface, so the objects you get always belong together.

## In one line

An abstract factory is a factory of factories: pick a family once, and every object you create comes from that family.

## Real-life analogy

Buying furniture from one showroom collection. If you pick the "Teak Classic" collection, the chair, table and sofa all match. You don't end up with a teak chair and a glass table by mistake.

## Why it exists

- **Without it:** code says `new RazorpayClient()` in one place, `new StripeRefunds()` in another and `new RazorpayWebhookVerifier()` in a third. Mixing providers by mistake is easy, and switching provider touches many files.
- **With it:** the code asks one factory for all three, so they always match, and switching is a one-line config change.

## How it works

Each numbered step below matches one move in the animation above.

1. **Config** → **CheckoutService** (`provider = razorpay`): At startup the config says which provider this deployment uses.
2. **CheckoutService** → **PaymentProviderFactory** (`factory for razorpay`): The client asks for a factory through the interface.
3. **PaymentProviderFactory** → **RazorpayFactory** (`RazorpayFactory`): The concrete factory for that family is chosen.
4. **RazorpayFactory** → **Client + Refunds + Webhook verifier** (`createClient(), createRefunds(), createVerifier()`): Every object it makes belongs to the same provider, so you can never mix a Razorpay client with a Stripe webhook verifier by mistake.
5. **Client + Refunds + Webhook verifier** → **CheckoutService** (`use via interfaces`): CheckoutService only sees PaymentClient, RefundClient and WebhookVerifier.
6. **PaymentProviderFactory** → **StripeFactory** (`switch to Stripe`): Changing provider means changing one config value. CheckoutService code stays the same.

## Small example

```java
interface PaymentClient   { String charge(int amount); }
interface RefundClient    { String refund(String paymentId); }

interface PaymentProviderFactory {
    PaymentClient payments();
    RefundClient refunds();
}

class RazorpayFactory implements PaymentProviderFactory {
    public PaymentClient payments() { return amt -> "razorpay charged " + amt; }
    public RefundClient refunds()   { return id -> "razorpay refunded " + id; }
}

class StripeFactory implements PaymentProviderFactory {
    public PaymentClient payments() { return amt -> "stripe charged " + amt; }
    public RefundClient refunds()   { return id -> "stripe refunded " + id; }
}

public class Main {
    static void checkout(PaymentProviderFactory f) {
        System.out.println(f.payments().charge(999));
        System.out.println(f.refunds().refund("pay_1"));
    }
    public static void main(String[] args) {
        checkout(new RazorpayFactory());
        checkout(new StripeFactory());
    }
}
```

**Expected output:**

```text
razorpay charged 999
razorpay refunded pay_1
stripe charged 999
stripe refunded pay_1
```

## Hands-on: more code and commands

### Choosing the family with Spring configuration

```java
public interface PaymentProviderFactory {
    PaymentClient payments();
    RefundClient refunds();
    WebhookVerifier webhookVerifier();
}

@Component
@ConditionalOnProperty(name = "payments.provider", havingValue = "razorpay")
class RazorpayFactory implements PaymentProviderFactory {
    private final RazorpayProperties props;
    RazorpayFactory(RazorpayProperties props) { this.props = props; }
    public PaymentClient payments()           { return new RazorpayPaymentClient(props); }
    public RefundClient refunds()             { return new RazorpayRefundClient(props); }
    public WebhookVerifier webhookVerifier()  { return new RazorpaySignatureVerifier(props.webhookSecret()); }
}

@Component
@ConditionalOnProperty(name = "payments.provider", havingValue = "stripe")
class StripeFactory implements PaymentProviderFactory { /* Stripe versions */ }

@Service
@RequiredArgsConstructor
class CheckoutService {
    private final PaymentProviderFactory provider;   // only one bean exists
    public String pay(int amount) { return provider.payments().charge(amount); }
}
```

```yaml
# application.yml
payments:
  provider: razorpay
```

### Factory Method vs Abstract Factory

| | Factory Method | Abstract Factory |
|---|---|---|
| Creates | one product | a family of related products |
| Shape | one method, often overridden in a subclass | an interface with several create methods |
| Example | `NotificationFactory.create("sms")` | `UiFactory` → button + checkbox + dialog for one theme |

### JDK examples

- `DocumentBuilderFactory.newInstance()` returns a factory for a parser family.
- `javax.xml.transform.TransformerFactory`.
- JDBC: a `Connection` acts as a factory for matching `Statement`, `PreparedStatement` and `CallableStatement` from the same driver.

## Real project use

Multi-provider integrations (payment gateways, SMS providers, cloud storage: S3 vs Azure Blob vs GCS), white-label apps with different themes per customer, and test setups where an `InMemoryFactory` replaces every real client at once.

## Common mistakes

- Using Abstract Factory when you only have one product; a simple factory method is enough.
- Adding a new product type later means changing every factory; plan the family before you build many factories.
- Letting callers still `new` concrete classes in some places, which defeats the point.

## Interview corner

<details><summary>When would you choose Abstract Factory over Factory Method?</summary>
When you need several related objects that must be used together and come from the same variant, like a payment client, refund client and webhook verifier for one provider. Factory Method is for creating a single kind of object.
</details>

<details><summary>What is the main drawback?</summary>
Adding a new kind of product (say a PayoutClient) means adding a method to the interface and implementing it in every concrete factory.
</details>

<details><summary>How does Spring help implement it?</summary>
Define the factory as an interface, make each family a @Component with @ConditionalOnProperty or a @Profile, and inject the interface. Only the selected family's bean is created.
</details>

## Quick revision

- **Purpose:** create families of related objects that must match.
- **Shape:** one interface with several create methods; one concrete factory per family.
- **Switching:** change which factory is used, usually by config.
- **vs Factory Method:** one product vs a family of products.
- **Drawback:** new product types touch every factory.
