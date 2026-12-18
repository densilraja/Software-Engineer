# IoC & Dependency Injection

> **Inversion of Control** means your classes don't create their collaborators; the **Spring container** (ApplicationContext) creates objects (**beans**) and **injects** their dependencies. This makes code loosely coupled and easy to test.

## Without vs with DI
```java
// Tight coupling: OrderService decides which implementation to use
class OrderService {
  private final PaymentGateway gateway = new RazorpayGateway();
}

// DI: the dependency is given from outside
@Service
class OrderService {
  private final PaymentGateway gateway;
  OrderService(PaymentGateway gateway) { this.gateway = gateway; }   // constructor injection
}
@Component class RazorpayGateway implements PaymentGateway { ... }
```
In a test you simply pass `new FakeGateway()`.

## How Spring finds and wires beans
1. **Component scan** finds classes annotated `@Component`, `@Service`, `@Repository`, `@Controller` under the main package.
2. `@Configuration` classes declare beans with `@Bean` methods (for third-party classes).
3. The container builds a **dependency graph** and creates beans in order.
4. Each constructor parameter is resolved **by type**; ties are broken with `@Primary` or `@Qualifier`.

```java
@Configuration
class HttpConfig {
  @Bean RestClient restClient() { return RestClient.builder().baseUrl("https://api.partner.com").build(); }
}

@Service
class Notifier {
  Notifier(@Qualifier("smsSender") Sender sender) { ... }
}
```

## Injection styles
| Style | Verdict |
|---|---|
| **Constructor** | Recommended: immutable `final` fields, required deps explicit, easy to test |
| Setter | Optional dependencies |
| Field (`@Autowired` on field) | Avoid: hidden deps, needs reflection to test |

## Common errors
| Error | Cause / fix |
|---|---|
| `NoSuchBeanDefinitionException` | Class not annotated or outside scanned package |
| `NoUniqueBeanDefinitionException` | Two beans of the type → `@Primary` / `@Qualifier` |
| Circular dependency | A needs B needs A → redesign, extract a third class |

## Real-world view
Controllers depend on service interfaces, services on repositories and clients; all wired by constructor. Swapping an implementation (e.g. email provider) is a config change, not a code change across the app.

## Complete working example
```java
// PaymentGateway.java: the abstraction
public interface PaymentGateway {
    String charge(String orderId, long amountPaise);
}

// RazorpayGateway.java: one implementation (a bean)
@Component
@Primary                                   // default when several implementations exist
class RazorpayGateway implements PaymentGateway {
    public String charge(String orderId, long amountPaise) { return "rzp_" + orderId; }
}

// StripeGateway.java: another implementation, chosen by name
@Component("stripe")
class StripeGateway implements PaymentGateway {
    public String charge(String orderId, long amountPaise) { return "str_" + orderId; }
}

// CheckoutService.java: constructor injection (no @Autowired needed with one constructor)
@Service
public class CheckoutService {
    private final PaymentGateway gateway;
    private final PaymentGateway backup;
    private final Clock clock;

    public CheckoutService(PaymentGateway gateway,
                           @Qualifier("stripe") PaymentGateway backup,
                           Clock clock) {
        this.gateway = gateway; this.backup = backup; this.clock = clock;
    }

    public String pay(String orderId, long amount) {
        try { return gateway.charge(orderId, amount); }
        catch (RuntimeException e) { return backup.charge(orderId, amount); }
    }
}

// AppConfig.java: @Bean for classes you don't own
@Configuration
class AppConfig {
    @Bean Clock clock() { return Clock.systemUTC(); }
}

// Test without Spring: DI makes it trivial
class CheckoutServiceTest {
    @Test void fallsBackToStripe() {
        PaymentGateway failing = (id, amt) -> { throw new RuntimeException("down"); };
        PaymentGateway ok = (id, amt) -> "str_" + id;
        var svc = new CheckoutService(failing, ok, Clock.systemUTC());
        assertEquals("str_1001", svc.pay("1001", 499));
    }
}
```

## Interview questions
<details><summary>What is IoC?</summary>Control over object creation and wiring is moved from your code to a container. Your class declares what it needs; the container supplies it.</details>
<details><summary>Why prefer constructor injection?</summary>Dependencies are mandatory and visible, fields can be final, and tests can construct the class without Spring.</details>
<details><summary>@Component vs @Bean?</summary>@Component marks your own class for scanning; @Bean is a factory method in a @Configuration class, used for classes you don't own or need custom construction.</details>

## Quick recap
- Container creates beans and injects dependencies by type.
- Prefer constructor injection with final fields.
- Resolve ambiguity with @Primary/@Qualifier.
