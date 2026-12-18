# Spring AOP

> **Aspect-Oriented Programming** moves cross-cutting concerns (logging, timing, security, transactions, retries) out of business code. Spring AOP wraps beans in **proxies** that run **advice** at **join points** selected by **pointcuts**.

## Vocabulary
| Term | Meaning |
|---|---|
| Aspect | Class holding cross-cutting logic (`@Aspect`) |
| Join point | A point in execution; in Spring AOP always a **method call** |
| Pointcut | Expression selecting join points |
| Advice | Code to run: `@Before`, `@After`, `@AfterReturning`, `@AfterThrowing`, `@Around` |
| Proxy | JDK dynamic proxy (interfaces) or CGLIB subclass (default in Boot) |

## Example: timing annotated methods
```java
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

@Service class ReportService { @Timed public Report build() { ... } }
```

## Pointcut expressions
```text
execution(* com.acme.service.*.*(..))     any method in service package
within(com.acme.web..*)                   any method in web package tree
@annotation(com.acme.Timed)               methods with @Timed
bean(*Service)                            beans named ...Service
```

## Built on AOP
`@Transactional`, `@Cacheable`, `@Async`, `@PreAuthorize`, `@Retryable`: all are proxies applying advice.

## Limitations
- Only **public method calls through the proxy** are intercepted: no self-invocation, private or final methods, field access.
- Use AspectJ weaving if you truly need those.
- Order multiple aspects with `@Order`.

## Real-world view
Audit logging of admin actions, method timing metrics, tenant context propagation and standard retry policies, all without touching the business methods.

## Complete working example: timing + audit aspect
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

## Interview questions
<details><summary>JDK proxy vs CGLIB?</summary>JDK proxies implement the bean's interfaces; CGLIB generates a subclass and works without interfaces (Boot's default). Final classes/methods can't be proxied by CGLIB.</details>
<details><summary>Which advice can change the return value or skip the method?</summary>@Around, because it controls whether and how proceed() is called.</details>
<details><summary>Why doesn't my aspect fire?</summary>Common causes: self-invocation, non-public method, the class isn't a Spring bean, or the pointcut doesn't match.</details>

## Quick recap
- Aspect = pointcut + advice, applied through proxies.
- @Around is the most powerful advice.
- Same proxy limitations as @Transactional.
