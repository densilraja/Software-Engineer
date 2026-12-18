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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **SpringApplication.run** → **Component scan** (`scan main package`): @SpringBootApplication enables component scanning from its package downwards.
2. **Component scan** → **ApplicationContext** (`4 bean definitions`): Annotated classes become bean definitions (not objects yet).
3. **ApplicationContext** (`build dependency graph`): Controller → Service → (Repository, Gateway).
4. **ApplicationContext** → **OrderRepository, RazorpayGateway** (`create leaves`): Beans with no dependencies are instantiated.
5. **ApplicationContext** → **OrderService** (`new OrderService(repo, gw)`): Constructor injection: Spring passes the existing beans by type.
6. **ApplicationContext** → **OrderController** (`new OrderController(svc)`): All beans are singletons by default and shared.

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
