# Bean Scopes & Lifecycle

> Every bean goes through **instantiate → inject → aware callbacks → BeanPostProcessors → init → ready → destroy**. Its **scope** decides how many instances exist and how long they live.

## Scopes
| Scope | Instances | Use |
|---|---|---|
| **singleton** (default) | One per container | Stateless services, repositories |
| prototype | New one every time it is requested | Stateful helpers, builders |
| request | One per HTTP request | Request context |
| session | One per HTTP session | User session data |
| application | One per ServletContext | Rarely needed |

Singletons must be **thread-safe**: many request threads use the same instance, so keep them stateless.

```java
@Component @Scope("prototype")
class ReportBuilder { private final List<String> lines = new ArrayList<>(); }
```
Injecting a prototype into a singleton gives you **one** instance forever; use `ObjectProvider<ReportBuilder>` to get a fresh one each time.

## Lifecycle steps
```text
1. Instantiate (constructor)
2. Populate properties (setter/field injection)
3. Aware callbacks (BeanNameAware, ApplicationContextAware)
4. BeanPostProcessor.postProcessBeforeInitialization
5. @PostConstruct → InitializingBean.afterPropertiesSet → @Bean(initMethod)
6. BeanPostProcessor.postProcessAfterInitialization   ← proxies (@Transactional, @Async) created here
7. Ready for use
8. On shutdown: @PreDestroy → DisposableBean.destroy → @Bean(destroyMethod)
```

```java
@Component
class PriceCache {
  private final Map<String, BigDecimal> cache = new ConcurrentHashMap<>();
  @PostConstruct void warmUp() { cache.putAll(loadFromDb()); }
  @PreDestroy  void flush()   { log.info("flushing {} prices", cache.size()); }
}
```

## Lazy vs eager
Singletons are created **eagerly** at startup (fail fast on bad config). `@Lazy` delays creation until first use; `spring.main.lazy-initialization=true` makes all beans lazy (faster startup, later errors).

## Real-world view
`@PostConstruct` warms caches or validates config; `@PreDestroy` closes connections or flushes buffers during graceful shutdown (`server.shutdown=graceful`). Proxies for transactions, caching and security are applied in the post-processor step, which is why `this.method()` calls bypass them.

## Interview questions
<details><summary>Are Spring singletons thread-safe?</summary>No, Spring doesn't make them thread-safe; it only creates one instance. You keep them stateless or use thread-safe structures.</details>
<details><summary>What is a BeanPostProcessor?</summary>A hook that can modify or wrap every bean before/after initialization. Spring AOP uses it to return proxies.</details>
<details><summary>Prototype bean inside a singleton?</summary>It's injected once, so it behaves like a singleton. Use ObjectProvider, a lookup method or scoped proxies.</details>

## Quick recap
- Default scope is singleton; keep it stateless.
- Init hooks: @PostConstruct; cleanup: @PreDestroy.
- Proxies are created in post-processing.
