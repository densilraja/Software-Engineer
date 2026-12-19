# Rate Limiting with Redis and Bucket4j

> Login, registration, OTP, order and payment endpoints are limited per client IP. With several instances the counters live in Redis so the limit is global.

## In one line

A servlet filter matches the request to a rule, builds the key `rule:ip`, and asks a store to consume one unit: Redis runs an atomic `INCR` + `PEXPIRE` Lua script (fixed window); without Redis, Bucket4j token buckets in memory.

## The rules (application.yml)

| Rule | Endpoint | Limit |
| --- | --- | --- |
| login | `POST /api/v1/auth/login` | 5 per minute |
| register | `POST /api/v1/auth/register` | 3 per minute |
| vendor-register | `POST /api/v1/vendors/register` | 3 per minute |
| refresh | `POST /api/v1/auth/refresh` | 20 per minute |
| forgot-password | `POST /api/v1/auth/forgot-password` | 3 per minute |
| reset-password | `POST /api/v1/auth/reset-password` | 5 per minute |
| place-order | `POST /api/v1/orders` | 10 per minute |
| create-payment | `POST /api/v1/payments` | 10 per minute |

```yaml
app:
  rate-limit:
    enabled: true
    redis-enabled: ${REDIS_ENABLED:false}
    max-tracked-clients: 10000
    rules:
      - name: login
        method: POST
        path-pattern: /api/v1/auth/login
        capacity: 5
        period: PT1M
```

Rules are a typed `@ConfigurationProperties` record with `@Validated` (`@Positive capacity`, `@NotNull period`), so adding a limit is a config change, not code.

## The filter

```java
protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) {
  Optional<Rule> rule = properties.enabled() ? match(req) : Optional.empty();
  if (rule.isEmpty()) { chain.doFilter(req, res); return; }
  String key = rule.get().name() + ':' + req.getRemoteAddr();      // e.g. login:203.0.113.9
  RateLimitDecision decision = store.tryConsume(key, rule.get());
  if (decision.allowed()) {
    res.setHeader("X-RateLimit-Remaining", String.valueOf(decision.remaining()));
    chain.doFilter(req, res);
    return;
  }
  res.setStatus(429);
  res.setHeader("Retry-After", String.valueOf(decision.retryAfterSeconds()));
  // body: RFC 9457 problem with errorCode RATE_LIMITED
}
```

## The Redis store: one atomic script

```java
private static final DefaultRedisScript<List> CONSUME_SCRIPT = new DefaultRedisScript<>("""
    local current = redis.call('INCR', KEYS[1])
    if current == 1 then
      redis.call('PEXPIRE', KEYS[1], ARGV[1])
    end
    local ttl = redis.call('PTTL', KEYS[1])
    return {current, ttl}
    """, List.class);

public RateLimitDecision tryConsume(String key, Rule rule) {
  long windowMs = Math.max(1000L, rule.period().toMillis());
  try {
    List<Long> r = (List<Long>) redisTemplate.execute(
        CONSUME_SCRIPT, List.of("zepto:ratelimit:" + key), String.valueOf(windowMs));
    long current = r.get(0);
    long pttlMs = Math.max(1000L, r.get(1));
    if (current <= rule.capacity()) {
      return new RateLimitDecision(true, rule.capacity() - current, 0);
    }
    return new RateLimitDecision(false, 0, Math.max(1L, (pttlMs + 999L) / 1000L));
  } catch (RuntimeException ex) {
    log.warn("Redis rate-limit check failed; falling back to local store");
    return fallback.tryConsume(key, rule);
  }
}
```

Why Lua: `INCR` then a separate `EXPIRE` from Java is two round trips, and if the app dies in between the key never expires and the client is blocked forever. Redis runs a script atomically, so increment and expiry happen together.

## The in-memory store: Bucket4j token bucket

```java
Bucket.builder()
    .addLimit(Bandwidth.builder()
        .capacity(rule.capacity())                      // 5 tokens
        .refillGreedy(rule.capacity(), rule.period())   // 5 per minute, trickling in
        .build())
    .build();
```

The buckets live in a `LinkedHashMap` in access order capped at 10,000 clients (`removeEldestEntry`), so a flood of random IPs cannot run the JVM out of memory.

## Fixed window vs token bucket

| | Redis store (fixed window) | Bucket4j (token bucket) |
| --- | --- | --- |
| Shared across instances | yes | no, per JVM |
| Burst at window edge | up to 2x capacity across the boundary | smooth refill |
| Cost | 1 round trip, 1 key per client per rule | in memory, no network |
| Fails when | Redis down (falls back) | never |

## Gotcha: the real client IP

Behind nginx, `getRemoteAddr()` is nginx's IP unless `server.forward-headers-strategy: framework` is set (it is) and nginx sends `X-Forwarded-For` (it does). Without it, every user shares one bucket and the whole site gets 429 after 5 logins.

## Test it

```bash
for i in $(seq 1 7); do
  curl -s -o /dev/null -w "%{http_code}\n" -X POST localhost:3000/api/v1/auth/login \
    -H 'Content-Type: application/json' -d '{"email":"x@example.com","password":"wrong"}'
done
# 401 401 401 401 401 429 429
docker compose exec redis redis-cli GET "zepto:ratelimit:login:172.18.0.1"
```

`RateLimitIT` covers this in the test suite.

## Interview corner

<details><summary>Why rate limit by IP and not by user?</summary>

The limited endpoints (login, register, OTP) are called before the user is authenticated, so the IP is the only identity. For authenticated routes like orders, a user id key would be fairer for users behind one office NAT; the key format makes that a one-line change.
</details>

<details><summary>What is the problem with a fixed window?</summary>

A client can send 5 requests at 0:59 and 5 more at 1:00, so 10 in two seconds. A sliding window log (sorted set of timestamps) or a token bucket smooths that out. For login protection the fixed window is good enough and costs one key per client.
</details>

<details><summary>Where else could rate limiting live?</summary>

At the edge: nginx `limit_req`, an API gateway (Spring Cloud Gateway with the Redis rate limiter), AWS WAF or Cloudflare. Edge limits stop floods before they reach the JVM; app limits know business rules. Real systems use both.
</details>

## Quick revision

- Rules in YAML per method + path; key `rule:ip`; 429 + `Retry-After` + problem body.
- Redis: Lua `INCR` + `PEXPIRE` + `PTTL`, atomic fixed window, key `zepto:ratelimit:...`.
- Fallback: Bucket4j token bucket, bounded LRU map of 10,000 clients.
- Needs forwarded headers behind a proxy.
