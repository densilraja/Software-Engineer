# Rate Limiting

> **Goal:** protect services from overload and abuse. Know the algorithms and their trade-offs, implement a distributed limiter with Redis, and design where limits live.

## 1. Why rate limit
- Prevent abuse (brute-force login, scraping, DDoS amplification).
- Protect shared resources and keep latency stable for everyone (fairness).
- Enforce business plans (free: 100 req/min, pro: 10k).
- Control costs of downstream paid APIs.

## 2. Algorithms
| Algorithm | How it works | Pros | Cons |
|---|---|---|---|
| **Token bucket** | Bucket holds up to *capacity* tokens, refilled at *rate*/s; each request takes one | Allows controlled bursts; memory O(1); widely used (AWS, Stripe) | Two parameters to tune |
| **Leaky bucket** | Requests enter a queue that drains at a constant rate | Smooth, constant output | Bursts queue up (latency) or get dropped |
| **Fixed window counter** | Count per key per window (`user:1:12:05`) | Simplest, O(1) | **Boundary burst**: 2× limit across a window edge |
| **Sliding window log** | Store each request timestamp (sorted set), count those within the window | Exact | Memory O(requests) per key |
| **Sliding window counter** | Weighted mix of current and previous window counts | Good accuracy, O(1) memory | Approximate |

### Fixed-window boundary problem
Limit 100/min: 100 requests at 12:00:59 and 100 at 12:01:00 → 200 requests in 2 seconds, both windows "ok".

### Sliding window counter formula
`estimated = current_count + previous_count × (1 − elapsed_in_current / window)`
e.g. previous minute 80, current 30, 25% into the window → 30 + 80 × 0.75 = 90.

## 3. Token bucket in Java (single instance)
```java
final class TokenBucket {
    private final long capacity;
    private final double refillPerNano;
    private double tokens;
    private long last = System.nanoTime();

    TokenBucket(long capacity, double perSecond) {
        this.capacity = capacity;
        this.refillPerNano = perSecond / 1_000_000_000.0;
        this.tokens = capacity;
    }

    synchronized boolean tryAcquire() {
        long now = System.nanoTime();
        tokens = Math.min(capacity, tokens + (now - last) * refillPerNano);   // lazy refill
        last = now;
        if (tokens >= 1) { tokens -= 1; return true; }
        return false;
    }
}
```
Libraries: **Bucket4j** (with Redis/Hazelcast backends), Resilience4j `RateLimiter`, Guava `RateLimiter` (smooth leaky style).

## 4. Distributed rate limiting with Redis
With many gateway/app instances, a per-instance limit multiplies by instance count. Use a shared store and make check-and-update **atomic** with Lua.

```lua
-- token_bucket.lua  KEYS[1]=bucket key  ARGV: capacity, refill_per_sec, now_ms, cost
local cap    = tonumber(ARGV[1])
local rate   = tonumber(ARGV[2])
local now    = tonumber(ARGV[3])
local cost   = tonumber(ARGV[4])
local b      = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
local tokens = tonumber(b[1]) or cap
local ts     = tonumber(b[2]) or now
tokens = math.min(cap, tokens + (now - ts) / 1000 * rate)
local allowed = 0
if tokens >= cost then tokens = tokens - cost; allowed = 1 end
redis.call('HSET', KEYS[1], 'tokens', tokens, 'ts', now)
redis.call('PEXPIRE', KEYS[1], math.ceil(cap / rate * 1000) * 2)
return { allowed, math.floor(tokens) }
```
Sliding window log with a sorted set:
```text
MULTI
ZREMRANGEBYSCORE rl:user:1 0 (now - 60000)   -- drop old entries
ZADD rl:user:1 now now-uuid
ZCARD rl:user:1                              -- requests in the last 60 s
PEXPIRE rl:user:1 60000
EXEC
```
Considerations: Redis latency added to every request (keep it in the same AZ, use pipelining), **fail open vs fail closed** if Redis is down, hot keys for very popular tenants, clock source (use Redis `TIME` or the app clock consistently).

## 5. Where to enforce
| Layer | Examples | Good for |
|---|---|---|
| Edge / CDN / WAF | Cloudflare, AWS WAF | IP-based abuse, DDoS |
| **API gateway** | Kong, NGINX `limit_req`, Spring Cloud Gateway `RequestRateLimiter`, AWS API Gateway usage plans | Per API key / user / route limits |
| Service | Bucket4j, Resilience4j | Business-specific limits, protecting a dependency |
| Client side | Throttling, backoff | Being a good citizen with third-party APIs |

Choose the **key** carefully: user id or API key (fair), IP (shared NATs!), route, tenant, or a combination. Apply stricter limits to expensive endpoints (login, search, exports).

```nginx
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
server {
  location /api/ {
    limit_req zone=api burst=20 nodelay;
    limit_req_status 429;
  }
}
```

## 6. Response contract
```http
HTTP/1.1 429 Too Many Requests
Retry-After: 2
RateLimit-Limit: 100
RateLimit-Remaining: 0
RateLimit-Reset: 2
```
Clients should honour `Retry-After` and use **exponential backoff with jitter**.

## 7. Related concepts
- **Throttling** (slow down) vs **rate limiting** (reject) vs **load shedding** (drop low-priority work when the system is saturated) vs **circuit breaking** (stop calling a failing dependency).
- **Quotas:** long-period budgets (per day/month).
- **Concurrency limiting:** cap in-flight requests (bulkhead) rather than rate.
- Adaptive limits based on latency (Netflix concurrency-limits).

## 8. System design: rate limiter service
Requirements: per-user and per-API limits, low latency (< 5 ms), distributed, configurable rules, accurate enough. Design: rules in a config store cached in gateways → gateway middleware calls Redis Lua (token bucket) keyed by `rule:user` → allowed requests forwarded, others get 429 with headers → metrics for rejected counts → Redis Cluster for scale, local in-memory pre-check for extreme hot keys, fail-open policy with alerts.

## 9. Real-world workflow (matches the animation)
Client → gateway → rules loaded (10 req/s, burst 20) → Lua script on Redis lazily refills and takes a token atomically → allowed → backend → 200 with remaining-count headers. A burst of 25 drains the bucket: the first 20 pass, the rest get 429 + Retry-After. A second gateway shares the same Redis key, so the limit is global.

## 10. Interview questions
<details><summary>Token bucket vs leaky bucket?</summary>
Token bucket allows bursts up to capacity while enforcing an average rate. Leaky bucket outputs at a constant rate, smoothing bursts by queueing or dropping.
</details>
<details><summary>Why not a simple fixed window counter?</summary>
It allows up to 2× the limit around window boundaries. Sliding window variants or token bucket avoid that.
</details>
<details><summary>How do you make it work across many servers?</summary>
Shared state in Redis with atomic Lua scripts (or INCR + EXPIRE for fixed windows), or approximate per-node limits (global / N) with periodic sync when exactness isn't needed.
</details>
<details><summary>What if Redis is down?</summary>
Decide by risk: fail open (serve traffic, maybe with a local fallback limiter) for availability, or fail closed for security-sensitive endpoints like login. Alert either way.
</details>
<details><summary>Which status code and headers?</summary>
429 Too Many Requests with Retry-After and RateLimit-* headers.
</details>

## Resources
- Stripe engineering blog "Scaling your API with rate limiters", *System Design Interview* ch. 4 (Alex Xu), bucket4j.com
