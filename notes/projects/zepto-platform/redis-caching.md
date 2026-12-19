# Redis Caching with Spring Cache

> The catalogue is read far more than it changes, so category lists and product details are cached in Redis with short TTLs and evicted on every write.

## In one line

`@Cacheable` on reads, `@CacheEvict` on writes, a `RedisCacheManager` with per-cache TTLs and JSON values, and an error handler that falls back to MySQL.

## What is cached

| Cache | Key | TTL | Evicted when |
| --- | --- | --- | --- |
| `categories:visible` | (single entry) | 10 min | any category create, update, delete |
| `categories:byId` | category id | 10 min | any category write (all entries) |
| `products:byId` | product id | 5 min | any product create, update, delete (all entries) |

In Redis the keys look like `zepto:products:byId::42` (prefix `zepto:` from `prefixCacheNameWith`).

## The service side

```java
@Cacheable(value = CacheNames.PRODUCT_BY_ID, key = "#productId")
@Transactional(readOnly = true)
public ProductResponse getVisible(Long productId) { ... }

@CacheEvict(value = CacheNames.PRODUCT_BY_ID, allEntries = true)
@Transactional
public ProductResponse update(AuthenticatedUser actor, Long productId, ProductRequest req) { ... }

@Caching(evict = {
    @CacheEvict(value = CacheNames.CATEGORIES_VISIBLE, allEntries = true),
    @CacheEvict(value = CacheNames.CATEGORY_BY_ID, allEntries = true)})
public CategoryResponse create(CategoryRequest request) { ... }
```

We cache DTOs (records), never JPA entities: entities carry lazy proxies and Hibernate state that do not serialise well.

## The cache manager

```java
@Bean
public CacheManager cacheManager(CacheProperties props,
    ObjectProvider<RedisConnectionFactory> factoryProvider) {
  RedisConnectionFactory factory = factoryProvider.getIfAvailable();
  if (!props.redisEnabled() || factory == null) {
    return new ConcurrentMapCacheManager(CATEGORIES_VISIBLE, CATEGORY_BY_ID, PRODUCT_BY_ID);
  }
  RedisCacheConfiguration base = RedisCacheConfiguration.defaultCacheConfig()
      .disableCachingNullValues()
      .prefixCacheNameWith("zepto:")
      .serializeValuesWith(SerializationPair.fromSerializer(
          new GenericJackson2JsonRedisSerializer(redisMapper)));   // JSON + type info
  return RedisCacheManager.builder(factory)
      .cacheDefaults(base.entryTtl(props.productsTtl()))
      .withInitialCacheConfigurations(Map.of(
          CATEGORIES_VISIBLE, base.entryTtl(props.categoriesTtl()),
          CATEGORY_BY_ID, base.entryTtl(props.categoriesTtl()),
          PRODUCT_BY_ID, base.entryTtl(props.productsTtl())))
      .build();
}
```

## Fallback when Redis fails

```java
@Override
public CacheErrorHandler errorHandler() {
  return new CacheErrorHandler() {
    public void handleCacheGetError(RuntimeException ex, Cache cache, Object key) {
      log.warn("Cache GET failed for {}:{}; falling back to DB", cache.getName(), key);
    }
    // PUT, EVICT and CLEAR failures are logged and ignored too
  };
}
```

Without this, a Redis timeout would bubble up as a 500 on every product page.

## Redis in Docker

```yaml
redis:
  image: redis:7.4-alpine
  command: ['redis-server', '--save', '', '--appendonly', 'no']   # pure cache, no disk
  healthcheck:
    test: ['CMD', 'redis-cli', 'ping']
```

## Useful redis-cli commands

```bash
docker compose exec redis redis-cli
KEYS zepto:*                       # fine locally, use SCAN in production
GET "zepto:products:byId::42"
TTL "zepto:products:byId::42"      # seconds left
MONITOR                            # watch every command live
INFO stats                         # keyspace_hits vs keyspace_misses
```

## Why short TTLs and evict-all

- Prices and stock badges must not be stale for long. 5 minutes is a safety net even if an eviction is missed.
- `allEntries = true` is simple and safe: product writes are rare compared with reads.
- Stock (`available`) is deliberately not trusted from the cache at checkout: the order path always locks the inventory row in MySQL.

## Interview corner

<details><summary>Which caching pattern is this?</summary>

Cache-aside (lazy loading): on a read, check the cache; on a miss, load from MySQL and put it in the cache. On a write, update MySQL and evict the cache entry. Spring's `@Cacheable` and `@CacheEvict` implement exactly that.
</details>

<details><summary>What is a cache stampede and does this project handle it?</summary>

When a hot key expires, hundreds of requests miss at once and all hit the database. For product pages the load is small, so it is acceptable. For a real hot key I would use `@Cacheable(sync = true)` (one loader per key per instance), add random jitter to TTLs, or refresh ahead of expiry.
</details>

<details><summary>Why not cache the cart or orders?</summary>

They are per user, change often, and must be exact. Caching them adds invalidation bugs for little gain. Cache what is read-heavy, shared and tolerant of a few minutes of staleness.
</details>

## Quick revision

- Cache-aside with `@Cacheable` / `@CacheEvict`; DTOs not entities.
- `categories:*` 10 min, `products:byId` 5 min; keys prefixed `zepto:`; JSON values; no nulls.
- In-memory fallback when Redis is off; error handler when Redis is down.
- Checkout never trusts cached stock.
