# Proxy

> **Level:** Intermediate · A proxy is a stand-in object with the same interface as the real one that controls access to it: creating it lazily, caching results, checking permissions, or forwarding…

## In one line

A proxy is a stand-in object with the same interface as the real one that controls access to it: creating it lazily, caching results, checking permissions, or forwarding…

## Real-life analogy

Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.

## Why it exists

- **Without it:** Without **Proxy**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A proxy is a stand-in object with the same interface as the real one that controls access to it: creating it lazily, caching results, checking permissions, or forwarding…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Protection**

1. **PricingService** → **Permission check** (`setRate() by non-admin`): A protection proxy wraps the write method.
2. **Permission check** → **PricingService** (`AccessDenied`): The real object is never reached: the same idea as @PreAuthorize.

**Cache miss then hit**

3. **PricingService** → **CachingExchangeRates** (`rate(USD, INR)`): The client can't tell it's talking to a proxy.
4. **CachingExchangeRates** → **Cache** (`lookup USDINR → miss`): Nothing cached yet.
5. **CachingExchangeRates** → **HttpExchangeRates** (`forward call`): The proxy calls the real subject.
6. **HttpExchangeRates** → **CachingExchangeRates** (`83.12 (200 ms)`): Slow remote result.
7. **CachingExchangeRates** → **Cache** (`store 60 s`): Cached for later calls.
8. **PricingService** → **CachingExchangeRates** (`rate(USD, INR) again`): A second call within a minute.
9. **Cache** → **PricingService** (`83.12 (0.01 ms)`): Served without touching the real service.

## Small example

```java
// Minimal example: Proxy
ExchangeRates proxy = (ExchangeRates) Proxy.newProxyInstance(
    ExchangeRates.class.getClassLoader(), new Class<?>[]{ExchangeRates.class},
    (p, method, args) -> {
      long t = System.nanoTime();
      try { return method.invoke(real, args); }
      finally { log.info("{} took {} µs", method.getName(), (System.nanoTime() - t) / 1000); }
    });
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Example: caching proxy

```java
interface ExchangeRates { BigDecimal rate(String from, String to); }

class HttpExchangeRates implements ExchangeRates { ... }        // real, slow (200 ms)

class CachingExchangeRates implements ExchangeRates {
  private final ExchangeRates real;
  private final Map<String, CachedRate> cache = new ConcurrentHashMap<>();
  CachingExchangeRates(ExchangeRates real) { this.real = real; }

  public BigDecimal rate(String from, String to) {
    String key = from + to;
    CachedRate c = cache.get(key);
    if (c != null && !c.expired()) return c.value();
    BigDecimal v = real.rate(from, to);
    cache.put(key, new CachedRate(v, Instant.now().plusSeconds(60)));
    return v;
  }
}
```

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Proxy** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Proxy** locally.
- Copying a snippet from the internet without checking how **Proxy** behaves under real production load.

## Interview corner

<details><summary>How does Hibernate lazy loading use proxies?</summary>
It returns a generated subclass of the entity that loads the real data on first method access, inside an open session.
</details>

<details><summary>Proxy vs decorator?</summary>
Same structure, different intent: proxy controls access to the subject; decorator adds behaviour and is usually stackable.
</details>

<details><summary>Explain Proxy in simple words.</summary>
A proxy is a stand-in object with the same interface as the real one that controls access to it: creating it lazily, caching results, checking permissions, or forwarding… Think of it like this: Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.
</details>

## Quick revision

- **What it is:** A proxy is a stand-in object with the same interface as the real one that controls access to it: creating it lazily, caching results, checking permissions, or forwarding…
- Same interface, controls access.
- Virtual, caching, protection, remote, smart reference.
- Spring and Hibernate rely heavily on generated proxies.
- **Watch out:** Skipping the basics of Proxy and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Kind | Does | Example |
|---|---|---|
| **Virtual** | Delays expensive creation until needed | Hibernate lazy-loaded entities |
| **Caching** | Returns stored results | `@Cacheable` |
| **Protection** | Checks permissions | `@PreAuthorize` |
| **Remote** | Hides network calls | Feign clients, gRPC stubs, RMI |
| **Smart reference** | Adds bookkeeping (logging, counting, transactions) | `@Transactional` |

</details>
