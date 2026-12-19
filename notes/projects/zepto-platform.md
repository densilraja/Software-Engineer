# Redis, Security & Reliability: Overview

> Features like orders and payments sit on top of shared machinery: caching, rate limiting, security, retries and monitoring. This folder explains each piece.

## In one line

Redis makes reads fast and limits fair across instances, the security layer keeps tokens, payloads and headers safe, and idempotency, outbox and retries keep the system correct when things fail.

## The pieces

| Concern | Mechanism | Where in code |
| --- | --- | --- |
| Fast reads | Spring Cache on Redis (`categories:visible`, `categories:byId`, `products:byId`), TTL 10 and 5 min | `common/cache` |
| Abuse protection | Fixed window counter in Redis via Lua, Bucket4j token bucket fallback | `security/RateLimit*` |
| Authentication | JWT + rotating refresh tokens | `security`, `auth` |
| Transport privacy | AES-256-GCM request and response envelopes | `common/crypto` |
| Safe retries | `Idempotency-Key` table | `common/idempotency` |
| Reliable side effects | After-commit events, `@Retryable` SMTP, outbox relay | `notification`, `common/outbox` |
| Clear errors | RFC 9457 problems with `errorCode` and `traceId` | `common/web`, `common/exception` |
| Visibility | ECS JSON logs with traceId, Micrometer metrics, Grafana dashboard | `common/logging`, `ops/` |
| DB efficiency | Hikari pool, batch fetch, indexes, no open-in-view | `application.yml`, migrations |

## Design principle: degrade, do not die

Redis is optional. If `REDIS_ENABLED=false` the app uses an in-memory cache and in-memory Bucket4j buckets. If Redis is enabled but goes down, the cache error handler logs and falls back to MySQL, and the rate limiter falls back to the local store. A cache outage makes the app slower, never broken.

## Interview corner

<details><summary>What happens to your app if Redis goes down?</summary>

Nothing breaks. `CacheConfig` registers a `CacheErrorHandler` that logs GET, PUT and EVICT failures and lets the call go to MySQL. `RedisRateLimitStore` catches the exception and uses the in-memory Bucket4j store. Latency goes up and limits become per instance until Redis is back.
</details>

## Quick revision

- Redis: cache + shared rate limits, both optional with fallbacks.
- Security: JWT, refresh rotation, headers, CSP, AES-GCM envelopes, ownership 404s.
- Reliability: idempotency keys, after-commit async events, retries, outbox, expiry job.
- Visibility: traceId everywhere, Prometheus metrics, Grafana dashboard.
