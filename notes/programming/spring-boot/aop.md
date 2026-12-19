# Spring AOP

> **Level:** Advanced · Aspect-Oriented Programming moves cross-cutting concerns (logging, timing, security, transactions, retries) out of business code.

## In one line

Aspect-Oriented Programming moves cross-cutting concerns (logging, timing, security, transactions, retries) out of business code.

## Real-life analogy

Think of Spring Boot as a smart restaurant manager who wires up the waiters, kitchen, and billing counter automatically so you focus only on cooking.

## Why it exists

- **Without it:** Without **Spring AOP**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Aspect-Oriented Programming moves cross-cutting concerns (logging, timing, security, transactions, retries) out of business code.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Around advice**

1. **Controller** → **CGLIB proxy** (`build()`): The injected reference is the proxy.
2. **CGLIB proxy** → **TimingAspect** (`pointcut matches @Timed`): The proxy runs the advice chain for this method.
3. **TimingAspect** (`start = nanoTime()`): Code before proceed().
4. **TimingAspect** → **Tx interceptor** (`proceed() → next advice`): Advice is chained in @Order; the transaction interceptor is another advice.
5. **Tx interceptor** → **ReportService** (`invoke real method`): Business logic runs without knowing about timing.
6. **TimingAspect** → **Logs / metrics** (`finally: log duration`): Cross-cutting behaviour added in one place.
7. **CGLIB proxy** → **Controller** (`Report`): The return value passes back unchanged.

**Not intercepted**

8. **Controller** → **ReportService** (`helper() calls this.build()`): Internal calls use this, not the proxy.
9. **TimingAspect** (`advice skipped`): No timing, no transaction: same rule as @Transactional.

## Small example

```java
// Minimal example: Spring AOP
@Target(ElementType.METHOD) @Retention(RetentionPolicy.RUNTIME)
@interface Timed {}

@Aspect @Component
class TimingAspect {
  @Around("@annotation(com.acme.Timed)")
  Object time(ProceedingJoinPoint pjp) throws Throwable {
    long start = System.nanoTime();
    try { return pjp.proceed(); }
    finally {
      log.info("{} took {} ms", pjp.getSignature().toShortString(), (System.nanoTime() - start) / 1_000_000);
    }
  }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Pointcut expressions

```text
execution(* com.acme.service.*.*(..))     any method in service package
within(com.acme.web..*)                   any method in web package tree
@annotation(com.acme.Timed)               methods with @Timed
bean(*Service)                            beans named ...Service
```

### Complete working example: timing + audit aspect

```java
// 1. custom annotation
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Audited { String action(); }

// 2. the aspect
@Aspect
@Component
@Slf4j
public class AuditAspect {

    @Pointcut("within(com.acme.orders.service..*)")
    void serviceLayer() {}

    @Around("serviceLayer()")
    public Object time(ProceedingJoinPoint pjp) throws Throwable {
        long start = System.nanoTime();
        try {
            return pjp.proceed();                        // call the real method
        } finally {
            log.info("{} took {} ms", pjp.getSignature().toShortString(), (System.nanoTime() - start) / 1_000_000);
        }
    }

    @AfterReturning(pointcut = "@annotation(audited)", returning = "result")
    public void audit(JoinPoint jp, Audited audited, Object result) {
        log.info("AUDIT action={} args={} result={}", audited.action(), Arrays.toString(jp.getArgs()), result);
    }

    @AfterThrowing(pointcut = "serviceLayer()", throwing = "ex")
    public void onError(JoinPoint jp, Exception ex) {
        log.warn("{} failed: {}", jp.getSignature().getName(), ex.getMessage());
    }
}

// 3. use it
@Service
public class OrderService {
    @Audited(action = "CANCEL_ORDER")
    public boolean cancel(long orderId) { /* … */ return true; }
}
```
Dependency: `spring-boot-starter-aop`.

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **Spring AOP** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring AOP** locally.
- Copying a snippet from the internet without checking how **Spring AOP** behaves under real production load.

## Interview corner

<details><summary>JDK proxy vs CGLIB?</summary>
JDK proxies implement the bean's interfaces; CGLIB generates a subclass and works without interfaces (Boot's default). Final classes/methods can't be proxied by CGLIB.
</details>

<details><summary>Which advice can change the return value or skip the method?</summary>
@Around, because it controls whether and how proceed() is called.
</details>

<details><summary>Why doesn't my aspect fire?</summary>
Common causes: self-invocation, non-public method, the class isn't a Spring bean, or the pointcut doesn't match.
</details>

## Quick revision

- **What it is:** Aspect-Oriented Programming moves cross-cutting concerns (logging, timing, security, transactions, retries) out of business code.
- Aspect = pointcut + advice, applied through proxies.
- @Around is the most powerful advice.
- Same proxy limitations as @Transactional.
- Only **public method calls through the proxy** are intercepted: no self-invocation, private or final methods, field access.

<details><summary>Quick comparison table (extra reference)</summary>

| Term | Meaning |
|---|---|
| Aspect | Class holding cross-cutting logic (`@Aspect`) |
| Join point | A point in execution; in Spring AOP always a **method call** |
| Pointcut | Expression selecting join points |
| Advice | Code to run: `@Before`, `@After`, `@AfterReturning`, `@AfterThrowing`, `@Around` |
| Proxy | JDK dynamic proxy (interfaces) or CGLIB subclass (default in Boot) |

</details>
