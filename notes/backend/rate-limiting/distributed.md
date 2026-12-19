# Distributed Rate Limiting

> **Level:** Advanced · With 20 API servers behind a load balancer, per-server limits don't add up to a correct global limit.

## In one line

With 20 API servers behind a load balancer, per-server limits don't add up to a correct global limit.

## Real-life analogy

Think of rate limiting like a ticket counter giving out 100 tokens an hour so the crowd stays orderly and the staff don't burn out.

## Why it exists

- **Without it:** Without **Distributed Rate Limiting**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** With 20 API servers behind a load balancer, per-server limits don't add up to a correct global limit.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Race (not atomic)**

1. **Load balancer** → **otp server 1** (`Ravi's request A`): The limit is 100 OTPs per hour per phone (a test value).
2. **Load balancer** → **otp server 2** (`request B at the same moment`): The load balancer sends the next one to the other server.
3. **otp server 1** → **Redis** (`GET, 99`): Both servers read 99...
4. **otp server 2** → **Redis** (`GET, 99`): ...at the same time.
5. **Redis** (`both allow, count 101`): Read then write from two servers goes over the limit.

**Atomic Lua**

6. **otp server 1** → **Redis** (`EVALSHA limiter, 1`): The script reads, checks and increments in one step.
7. **otp server 2** → **Redis** (`EVALSHA limiter, 0`): The second request sees 100 and is rejected.
8. **otp server 2** → **Client** (`429 Retry-After`): Ravi waits.
9. **otp server 1** → **Local fallback** (`Redis down: local limit`): If Redis is down, each server uses its own in memory limit (fail open) so login does not break.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- **Fail open vs closed** if Redis is down: usually fail open (allow) with a local fallback limiter, to avoid an outage caused by the limiter.
- Skipping the basics of **Distributed Rate Limiting** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Distributed Rate Limiting** locally.

## Interview corner

<details><summary>Design a rate limiter for a distributed API.</summary>
Identify the key (API key), pick an algorithm (token bucket or sliding window counter), store state in Redis with atomic Lua scripts, enforce at the gateway, return 429 with headers, fail open with local fallback, and monitor rejections.
</details>

<details><summary>Why use Lua for Redis rate limiting?</summary>
The read-check-update must be atomic across concurrent servers; a Lua script runs as one operation, avoiding races and extra round trips.
</details>

<details><summary>Explain Distributed Rate Limiting in simple words.</summary>
With 20 API servers behind a load balancer, per-server limits don't add up to a correct global limit. Think of it like this: Think of rate limiting like a ticket counter giving out 100 tokens an hour so the crowd stays orderly and the staff don't burn out.
</details>

## Quick revision

- **What it is:** With 20 API servers behind a load balancer, per-server limits don't add up to a correct global limit.
- **Key**: user id, API key, IP, or combination (per endpoint).
- **Fail open vs closed** if Redis is down: usually fail open (allow) with a local fallback limiter, to avoid an outage caused by the limiter.
- **Latency**: one Redis round trip per request (~0.5 ms); use pipelining or local pre-check for very hot paths.
- **Hot keys**: one huge customer on one Redis shard → shard by key, or use local token buckets with periodic sync (approximate).

<details><summary>Quick comparison table (extra reference)</summary>

| Layer | Examples | Good for |
|---|---|---|
| Edge / CDN / WAF | Cloudflare, AWS WAF rate rules | IP floods, bots |
| API gateway | Kong, AWS API Gateway usage plans, Envoy global RL, Spring Cloud Gateway | Per API key / plan quotas |
| Service | Bucket4j/Resilience4j + Redis | Business limits (5 OTPs per hour per phone) |
| Client side | Throttle outgoing calls | Respect partner limits |

</details>
