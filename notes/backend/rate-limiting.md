# Rate Limiting

> **Level:** Beginner · protect services from overload and abuse.

## In one line

protect services from overload and abuse.

## Real-life analogy

Rate limiting is the bouncer outside a popular café counting how many people can enter per minute so the kitchen doesn't collapse.

## Why it exists

- **Without it:** Without **Rate Limiting**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** protect services from overload and abuse.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Allowed request**

1. **search client** → **API Gateway** (`GET /search?q=biryani`): Ravi searches for biryani. Every request passes the limiter first.
2. **Rules** → **API Gateway** (`20 burst, 10 per second`): The limit for logged in users.
3. **API Gateway** → **Redis** (`EVAL token_bucket.lua`): One Lua script refills tokens based on time passed, takes one, and saves the result, all atomically.
4. **Refill** → **Redis** (`refill on read`): No background timer needed.
5. **Redis** → **API Gateway** (`allowed, 17 left`): Ravi is well within his budget.
6. **API Gateway** → **search-service** (`forward`): search-service only sees traffic within limits.
7. **search-service** → **search client** (`200, X-RateLimit-Remaining 17`): Results load, and the headers tell the app its budget.

**Scraper burst**

8. **search client** → **API Gateway** (`25 requests in 1 s`): A competitor's script scrapes restaurant prices.
9. **API Gateway** → **Redis** (`EVAL x 25`): The first 20 use up the bucket.
10. **Redis** → **API Gateway** (`tokens = 0`): Empty.
11. **API Gateway** → **429 handler** (`deny`): The extra 5 are rejected straight away instead of queued.
12. **429 handler** → **search client** (`429, Retry-After: 1`): Real clients back off with jitter.
13. **Gateway #2** → **Redis** (`same key on gateway 2`): The second gateway instance shares the same Redis counter, so the scraper cannot get double the limit by hitting both.

## Small example

```nginx
# Minimal example: Rate Limiting
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
server {
  location /api/ {
    limit_req zone=api burst=20 nodelay;
    limit_req_status 429;
  }
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Rate Limiting.

## Hands-on: more code and commands

### 3. Token bucket in Java (single instance)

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

### 4. Distributed rate limiting with Redis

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

### 6. Response contract

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 2
RateLimit-Limit: 100
RateLimit-Remaining: 0
RateLimit-Reset: 2
```
Clients should honour `Retry-After` and use **exponential backoff with jitter**.

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- **Throttling** (slow down) vs **rate limiting** (reject) vs **load shedding** (drop low-priority work when the system is saturated) vs **circuit breaking** (stop calling a failing dependency).
- Skipping the basics of **Rate Limiting** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Rate Limiting** locally.

## Interview corner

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

## Quick revision

- **What it is:** protect services from overload and abuse.
- Prevent abuse (brute-force login, scraping, DDoS amplification).
- Protect shared resources and keep latency stable for everyone (fairness).
- Enforce business plans (free: 100 req/min, pro: 10k).
- Control costs of downstream paid APIs.

<details><summary>Quick comparison table (extra reference)</summary>

| Algorithm | How it works | Pros | Cons |
|---|---|---|---|
| **Token bucket** | Bucket holds up to *capacity* tokens, refilled at *rate*/s; each request takes one | Allows controlled bursts; memory O(1); widely used (AWS, Stripe) | Two parameters to tune |
| **Leaky bucket** | Requests enter a queue that drains at a constant rate | Smooth, constant output | Bursts queue up (latency) or get dropped |
| **Fixed window counter** | Count per key per window (`user:1:12:05`) | Simplest, O(1) | **Boundary burst**: 2× limit across a window edge |
| **Sliding window log** | Store each request timestamp (sorted set), count those within the window | Exact | Memory O(requests) per key |
| **Sliding window counter** | Weighted mix of current and previous window counts | Good accuracy, O(1) memory | Approximate |

</details>
