# Proxy

> A **proxy** is a stand-in object with the **same interface** as the real one that **controls access** to it: creating it lazily, caching results, checking permissions, or forwarding calls over the network.

## Kinds of proxies
| Kind | Does | Example |
|---|---|---|
| **Virtual** | Delays expensive creation until needed | Hibernate lazy-loaded entities |
| **Caching** | Returns stored results | `@Cacheable` |
| **Protection** | Checks permissions | `@PreAuthorize` |
| **Remote** | Hides network calls | Feign clients, gRPC stubs, RMI |
| **Smart reference** | Adds bookkeeping (logging, counting, transactions) | `@Transactional` |

## Example: caching proxy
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

## Dynamic proxies in Java
```java
ExchangeRates proxy = (ExchangeRates) Proxy.newProxyInstance(
    ExchangeRates.class.getClassLoader(), new Class<?>[]{ExchangeRates.class},
    (p, method, args) -> {
      long t = System.nanoTime();
      try { return method.invoke(real, args); }
      finally { log.info("{} took {} µs", method.getName(), (System.nanoTime() - t) / 1000); }
    });
```
Spring AOP builds JDK dynamic proxies (interfaces) or CGLIB subclasses automatically.

## Proxy vs decorator
Structurally identical (wrap + same interface). **Intent differs**: proxy manages access/lifecycle of the subject (often creates it itself); decorator adds features and is composed by the client.

## Interview questions
<details><summary>How does Hibernate lazy loading use proxies?</summary>It returns a generated subclass of the entity that loads the real data on first method access, inside an open session.</details>
<details><summary>Proxy vs decorator?</summary>Same structure, different intent: proxy controls access to the subject; decorator adds behaviour and is usually stackable.</details>

## Quick recap
- Same interface, controls access.
- Virtual, caching, protection, remote, smart reference.
- Spring and Hibernate rely heavily on generated proxies.
