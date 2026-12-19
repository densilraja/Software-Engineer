# Caching with @Cacheable and Redis

> **Level:** Intermediate · Serve the menu from Redis in 2 ms instead of the database in 40 ms, with three annotations.

## In one line

`@EnableCaching` turns on a proxy; `@Cacheable` returns a cached value or calls the method and stores the result; `@CachePut` updates it; `@CacheEvict` removes it. With `spring-boot-starter-data-redis` the cache lives in Redis with a TTL.

## Real-life analogy

The waiter memorises today's specials after asking the kitchen once. When the chef changes a dish, the waiter is told to forget that one.

## Why it exists

Hot reads (menu, product details, config) hit the database thousands of times per second with the same answer. Caching by hand clutters every service method.

## How it works

```yaml
spring:
  cache:
    type: redis
    redis:
      time-to-live: 10m
      cache-null-values: false
  data:
    redis:
      host: localhost
      port: 6379
```

- Default key = method parameters; set your own with SpEL: `key = "#restaurantId"`.
- `unless = "#result == null"` skips caching empty results.
- `@CacheEvict(allEntries = true)` clears a whole cache; use sparingly.
- Because it is proxy based, calling a @Cacheable method from the same class (this.method()) skips the cache.
- Values are serialized; use JSON (GenericJackson2JsonRedisSerializer) so other services and humans can read them.

## Small example

```java
@Service
class MenuService {
    @Cacheable(cacheNames = "menu", key = "#restaurantId")
    public MenuDto menu(long restaurantId) {
        return repo.loadMenu(restaurantId);                  // only on a miss
    }

    @CacheEvict(cacheNames = "menu", key = "#cmd.restaurantId()")
    public void updatePrice(UpdatePrice cmd) {
        repo.updatePrice(cmd.dishId(), cmd.price());
    }
}
```

## Hands-on: more code and commands

```java
@Configuration
@EnableCaching
class CacheConfig {
    @Bean
    RedisCacheManagerBuilderCustomizer ttls() {
        var json = RedisSerializationContext.SerializationPair
            .fromSerializer(new GenericJackson2JsonRedisSerializer());
        return b -> b
            .withCacheConfiguration("menu", RedisCacheConfiguration.defaultCacheConfig()
                .entryTtl(Duration.ofMinutes(10)).serializeValuesWith(json))
            .withCacheConfiguration("restaurant", RedisCacheConfiguration.defaultCacheConfig()
                .entryTtl(Duration.ofHours(1)).serializeValuesWith(json));
    }
}

// Avoid a stampede when a hot key expires: only one thread loads it per JVM
@Cacheable(cacheNames = "menu", key = "#id", sync = true)
public MenuDto menuSync(long id) { ... }
```

```bash
redis-cli KEYS 'menu::*'          # never in production, use SCAN
redis-cli --scan --pattern 'menu::*' | head
redis-cli TTL 'menu::42'
redis-cli GET 'menu::42'
```

## Real project use

- Menus, product pages, feature config, user permissions.
- Local Caffeine cache in front of Redis for very hot keys (two-level cache).

## Common mistakes

- No TTL, so stale data lives forever.
- Caching entities with lazy collections (serialization errors).
- Self-invocation bypassing the proxy.
- Evicting before the DB transaction commits, so another request re-caches old data (evict after commit, or use a short TTL).
- Using KEYS in production.

## Interview corner

<details><summary>What pattern does @Cacheable implement?</summary>

Cache-aside (lazy loading): read the cache, on a miss call the method (database) and put the result in the cache.
</details>

<details><summary>How do you keep the cache consistent with the database?</summary>

Evict or update on write (@CacheEvict/@CachePut), set a TTL as a safety net, and for multi-service writes publish an event that evicts the key everywhere.
</details>

## Quick revision

- @EnableCaching, @Cacheable, @CachePut, @CacheEvict.
- Redis cache manager with per-cache TTL and JSON values.
- sync = true against stampedes; watch self-invocation.
