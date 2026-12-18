# Spring Boot

> **Level:** Beginner · know what Spring does for you at startup and per request, build a clean layered REST service with JPA, security, validation and tests, and explain the magic in interviews.

## In one line

know what Spring does for you at startup and per request, build a clean layered REST service with JPA, security, validation and tests, and explain the magic in interviews.

## Real-life analogy

Plain Spring is like buying raw flour, spices, and gas to cook lunch. Spring Boot is a ready tiffin kitchen that preheats the stove and hands you the standard setup so you only write your recipe.

## Why it exists

- **Without it:** Without **Spring Boot**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** know what Spring does for you at startup and per request, build a clean layered REST service with JPA, security, validation and tests, and explain the magic in interviews.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **ApplicationContext** (`SpringApplication.run()`): Main() calls SpringApplication.run, which creates the ApplicationContext (the IoC container).
2. **ApplicationContext** (`@ComponentScan`): It scans packages under the @SpringBootApplication class for @Component, @Service, @Repository and @Controller and registers bean definitions.
3. **ApplicationContext** (`auto-configuration`): Spring-boot-autoconfigure reads AutoConfiguration.imports and applies @ConditionalOnClass / @ConditionalOnMissingBean configs: DataSource, Jackson, Tomcat…
4. **ApplicationContext** → **JpaRepository, @Service, @RestController** (`create + inject beans`): Beans are instantiated as singletons and dependencies injected through constructors.
5. **ApplicationContext** → **Tomcat** (`start :8080`): The embedded Tomcat starts and the app is ready.
6. **Client** → **Tomcat** (`POST /orders`): Tomcat accepts the TCP connection and hands the request to a worker thread from its pool (200 threads by default).

## Small example

```java
// Minimal example: Spring Boot
@Aspect @Component
class TimingAspect {
    @Around("@annotation(Timed)")
    Object time(ProceedingJoinPoint pjp) throws Throwable {
        long t = System.nanoTime();
        try { return pjp.proceed(); }
        finally { log.info("{} took {} ms", pjp.getSignature(), (System.nanoTime() - t) / 1_000_000); }
    }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Propagation: `REQUIRED` (default, join or create), `REQUIRES_NEW` (suspend outer, e.g. audit log), `NESTED`, `MANDATORY`, `SUPPORTS`, `NEVER`.
- Skipping the basics of **Spring Boot** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Boot** locally.

## Interview corner

<details><summary>What does @SpringBootApplication do?</summary>
Combines @Configuration, @EnableAutoConfiguration and @ComponentScan (of its package and sub-packages).
</details>

<details><summary>How does auto-configuration decide what to configure?</summary>
Candidate classes listed in AutoConfiguration.imports, filtered by @Conditional annotations on classpath, existing beans and properties.
</details>

<details><summary>Why doesn't my @Transactional work?</summary>
Common causes: called from the same class (self-invocation bypasses the proxy), method not public, checked exception thrown (no rollback by default), or the bean isn't Spring-managed.
</details>

<details><summary>@Component vs @Bean?</summary>
@Component marks your class for scanning. @Bean is a factory method in a @Configuration class, used for classes you don't own or need custom construction.
</details>

<details><summary>How do you handle circular dependencies?</summary>
Redesign (extract a third bean or use events). Constructor injection makes cycles fail fast, which is good; Boot 2.6+ forbids them by default.
</details>

## Quick revision

- **What it is:** know what Spring does for you at startup and per request, build a clean layered REST service with JPA, security, validation and tests, and explain the magic in interviews.
- Prefer **constructor injection** over field injection (`@Autowired` on fields hides dependencies and blocks immutability).
- Stereotypes: `@Component`, `@Service`, `@Repository` (adds exception translation), `@Controller` / `@RestController`.
- `@Configuration` + `@Bean` for third-party objects.
- Multiple implementations: `@Primary` or `@Qualifier("upi")`.

<details><summary>Quick comparison table (extra reference)</summary>

| Spring Framework | Spring Boot |
|---|---|
| IoC container, AOP, MVC, data, transactions | Opinionated layer on top of Spring |
| You configure everything (XML/Java config) | **Auto-configuration** based on the classpath |
| Deploy WAR to external Tomcat | **Embedded server**, runnable fat JAR |
| Manage library versions yourself | **Starters** with curated, compatible versions |
| — | **Actuator** for health, metrics, info |

</details>
