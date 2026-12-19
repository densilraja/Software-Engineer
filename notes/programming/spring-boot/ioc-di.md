# IoC & Dependency Injection

> **Level:** Beginner · Inversion of Control means your classes don't create their collaborators; the Spring container (ApplicationContext) creates objects (beans) and injects their dependencies.

## In one line

Inversion of Control means your classes don't create their collaborators; the Spring container (ApplicationContext) creates objects (beans) and injects their dependencies.

## Real-life analogy

Instead of building your own stove every time you want to make chai, the landlord (Spring container) installs it and hands it to you. That is Dependency Injection.

## Why it exists

- **Without it:** Without **IoC & Dependency Injection**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Inversion of Control means your classes don't create their collaborators; the Spring container (ApplicationContext) creates objects (beans) and injects their dependencies.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Startup wiring**

1. **SpringApplication.run** → **Component scan** (`scan main package`): @SpringBootApplication enables component scanning from its package downwards.
2. **Component scan** → **ApplicationContext** (`4 bean definitions`): Annotated classes become bean definitions (not objects yet).
3. **ApplicationContext** (`build dependency graph`): Controller → Service → (Repository, Gateway).
4. **ApplicationContext** → **OrderRepository**, **RazorpayGateway** (`create leaves`): Beans with no dependencies are instantiated.
5. **ApplicationContext** → **OrderService** (`new OrderService(repo, gw)`): Constructor injection: Spring passes the existing beans by type.
6. **ApplicationContext** → **OrderController** (`new OrderController(svc)`): All beans are singletons by default and shared.

**Testing without Spring**

7. **Unit test** (`FakeGateway()`): Because dependencies come in through the constructor, a test can pass its own fake.
8. **Unit test** → **OrderService** (`new OrderService(mockRepo, fake)`): No container, no network: a fast, isolated unit test.
9. **OrderService** → **RazorpayGateway** (`would call real gateway`): With new RazorpayGateway() hard-coded inside, this test would hit the real payment API.

## Small example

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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Without vs with DI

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

### Complete working example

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

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **IoC & Dependency Injection** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **IoC & Dependency Injection** locally.
- Copying a snippet from the internet without checking how **IoC & Dependency Injection** behaves under real production load.

## Interview corner

<details><summary>What is IoC?</summary>
Control over object creation and wiring is moved from your code to a container. Your class declares what it needs; the container supplies it.
</details>

<details><summary>Why prefer constructor injection?</summary>
Dependencies are mandatory and visible, fields can be final, and tests can construct the class without Spring.
</details>

<details><summary>@Component vs @Bean?</summary>
@Component marks your own class for scanning; @Bean is a factory method in a @Configuration class, used for classes you don't own or need custom construction.
</details>

## Quick revision

- **What it is:** Inversion of Control means your classes don't create their collaborators; the Spring container (ApplicationContext) creates objects (beans) and injects their dependencies.
- Container creates beans and injects dependencies by type.
- Prefer constructor injection with final fields.
- Resolve ambiguity with @Primary/@Qualifier.
- **Watch out:** Skipping the basics of IoC & Dependency Injection and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Style | Verdict |
|---|---|
| **Constructor** | Recommended: immutable `final` fields, required deps explicit, easy to test |
| Setter | Optional dependencies |
| Field (`@Autowired` on field) | Avoid: hidden deps, needs reflection to test |

</details>
