# Bean Scopes & Lifecycle

> **Level:** Intermediate · Every bean goes through instantiate → inject → aware callbacks → BeanPostProcessors → init → ready → destroy.

## In one line

Every bean goes through instantiate → inject → aware callbacks → BeanPostProcessors → init → ready → destroy.

## Real-life analogy

Think of Spring Boot as a smart restaurant manager who wires up the waiters, kitchen, and billing counter automatically so you focus only on cooking.

## Why it exists

- **Without it:** Without **Bean Scopes & Lifecycle**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Every bean goes through instantiate → inject → aware callbacks → BeanPostProcessors → init → ready → destroy.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Singleton lifecycle**

1. **Container** → **1. Constructor** (`new PriceCache()`): The container calls the constructor (with constructor-injected deps).
2. **1. Constructor** → **2. Inject** (`set remaining deps`): Setter/field injection happens next.
3. **2. Inject** → **3. BPP before** (`postProcessBeforeInitialization`): Aware interfaces and before-init processors run.
4. **3. BPP before** → **4. @PostConstruct** (`@PostConstruct`): Your init code runs once dependencies are ready.
5. **4. @PostConstruct** → **5. BPP after** (`postProcessAfterInitialization`): If the bean has @Transactional/@Cacheable, a proxy wraps it here.
6. **5. BPP after** → **6. Ready** (`register proxy`): Other beans receive the proxy, not the raw object.
7. **Container** → **7. @PreDestroy** (`context.close()`): On shutdown, @PreDestroy methods run for singletons.

**Prototype scope**

8. **Container** → **Prototype** (`getBean() #1 → new`): Each request for a prototype bean creates a fresh instance.
9. **Container** → **Prototype** (`getBean() #2 → new`): Another new instance with its own state.
10. **Prototype** (`no @PreDestroy`): Spring doesn't track prototypes after handing them out; you must clean them up.

## Small example

```java
// Minimal example: Bean Scopes & Lifecycle
@Component
class PriceCache {
  private final Map<String, BigDecimal> cache = new ConcurrentHashMap<>();
  @PostConstruct void warmUp() { cache.putAll(loadFromDb()); }
  @PreDestroy  void flush()   { log.info("flushing {} prices", cache.size()); }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Scopes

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

### Lifecycle steps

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

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **Bean Scopes & Lifecycle** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Bean Scopes & Lifecycle** locally.
- Copying a snippet from the internet without checking how **Bean Scopes & Lifecycle** behaves under real production load.

## Interview corner

<details><summary>Are Spring singletons thread-safe?</summary>
No, Spring doesn't make them thread-safe; it only creates one instance. You keep them stateless or use thread-safe structures.
</details>

<details><summary>What is a BeanPostProcessor?</summary>
A hook that can modify or wrap every bean before/after initialization. Spring AOP uses it to return proxies.
</details>

<details><summary>Prototype bean inside a singleton?</summary>
It's injected once, so it behaves like a singleton. Use ObjectProvider, a lookup method or scoped proxies.
</details>

## Quick revision

- **What it is:** Every bean goes through instantiate → inject → aware callbacks → BeanPostProcessors → init → ready → destroy.
- Default scope is singleton; keep it stateless.
- Init hooks: @PostConstruct; cleanup: @PreDestroy.
- Proxies are created in post-processing.
- **Watch out:** Skipping the basics of Bean Scopes & Lifecycle and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Scope | Instances | Use |
|---|---|---|
| **singleton** (default) | One per container | Stateless services, repositories |
| prototype | New one every time it is requested | Stateful helpers, builders |
| request | One per HTTP request | Request context |
| session | One per HTTP session | User session data |
| application | One per ServletContext | Rarely needed |

</details>
