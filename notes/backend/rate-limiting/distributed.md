# Distributed Rate Limiting

> With 20 API servers behind a load balancer, per-server limits don't add up to a correct global limit. A **shared store** (usually Redis) or a **gateway** keeps the counters, and atomic operations prevent race conditions.

## Where to enforce
| Layer | Examples | Good for |
|---|---|---|
| Edge / CDN / WAF | Cloudflare, AWS WAF rate rules | IP floods, bots |
| API gateway | Kong, AWS API Gateway usage plans, Envoy global RL, Spring Cloud Gateway | Per API key / plan quotas |
| Service | Bucket4j/Resilience4j + Redis | Business limits (5 OTPs per hour per phone) |
| Client side | Throttle outgoing calls | Respect partner limits |

## Race condition
Two servers read count = 99, both allow, both write 100 → 101 requests. Fix: **atomic** operations — `INCR`, or a **Lua script** that reads, decides and writes in one step.

## Spring Cloud Gateway (Redis token bucket)
```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: orders
          uri: lb://orders
          predicates: [Path=/api/orders/**]
          filters:
            - name: RequestRateLimiter
              args:
                redis-rate-limiter.replenishRate: 10
                redis-rate-limiter.burstCapacity: 20
                key-resolver: "#{@apiKeyResolver}"
```

## Design choices
- **Key**: user id, API key, IP, or combination (per endpoint).
- **Fail open vs closed** if Redis is down: usually fail open (allow) with a local fallback limiter, to avoid an outage caused by the limiter.
- **Latency**: one Redis round trip per request (~0.5 ms); use pipelining or local pre-check for very hot paths.
- **Hot keys**: one huge customer on one Redis shard → shard by key, or use local token buckets with periodic sync (approximate).
- **Multi-region**: per-region limits, or async counter sync (accept slight overshoot).

## Interview questions
<details><summary>Design a rate limiter for a distributed API.</summary>Identify the key (API key), pick an algorithm (token bucket or sliding window counter), store state in Redis with atomic Lua scripts, enforce at the gateway, return 429 with headers, fail open with local fallback, and monitor rejections.</details>
<details><summary>Why use Lua for Redis rate limiting?</summary>The read-check-update must be atomic across concurrent servers; a Lua script runs as one operation, avoiding races and extra round trips.</details>

## Quick recap
Global limits need shared atomic state (Redis + Lua) or a gateway. Choose key, algorithm, fail-open policy and placement layer.
