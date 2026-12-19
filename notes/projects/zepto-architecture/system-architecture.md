# System Architecture

> How the pieces of the Zepto clone are deployed and how a request moves from the browser to MySQL and back.

## In one line

A modular monolith behind an nginx reverse proxy, with MySQL as the source of truth, Redis for speed, and Razorpay and SMTP as external services.

## Why a modular monolith

- One deployable, one database, one transaction for checkout. No distributed transactions or sagas needed.
- Code is still split by feature (`order`, `payment`, `inventory`...) and features talk through service interfaces and events, never another feature's repository. Any feature can be pulled out into a service later.
- Interview line: "I chose a modular monolith because the team is small and checkout needs strong consistency. The package boundaries mean I could extract payments or notifications into services when scale demands it."

## Context diagram

```text
 Customer  Vendor  Admin  Rider
     \       |      |     /
      +------ Browser ----+
              |  https (one origin)
           [ nginx ]  serves SPA, proxies /api and /uploads
              |
     [ Spring Boot backend :8080 ]  metrics on :8081
      |        |         |        |          |
   MySQL     Redis    Razorpay   SMTP    Disk / S3
  (orders,  (cache,  (payments, (emails)  (product
   stock)   limits)   webhooks)            images)
```

## Containers (docker-compose.yml)

| Service | Image | Port | Notes |
| --- | --- | --- | --- |
| mysql | mysql:8.4.7 | 127.0.0.1:3306 | volume `mysql-data`, health check `mysqladmin ping` |
| redis | redis:7.4-alpine | 127.0.0.1:6379 | persistence off (`--save ''`, `--appendonly no`), pure cache |
| mailpit | axllent/mailpit | 8025 UI, 1025 SMTP | catches all mail locally |
| backend | built from `zepto-backend/` | 8080 API, 8081 management (internal only) | waits for healthy MySQL and Redis |
| frontend | built from `Zepto-Frontend/` | 3000 -> 8080 | nginx, waits for healthy backend |
| prometheus, grafana | profile `monitoring` | 9090, 3001 | optional |

## Why the same-origin nginx proxy matters

The refresh token lives in a cookie with `SameSite=Strict` and `Path=/api/v1/auth`. The browser only sends a strict cookie to the same site. Because nginx serves both the SPA and `/api`, the cookie works, and CORS is not needed in production at all.

```nginx
location /api/ {
    proxy_pass ${BACKEND_URL};
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_read_timeout 30s;
}
location / {
    try_files $uri /index.html;   # SPA routing
}
```

The backend has `server.forward-headers-strategy: framework`, so `request.getRemoteAddr()` returns the real client IP from `X-Forwarded-For`. Rate limiting depends on that.

## Synchronous vs asynchronous work

| Synchronous (inside the request) | Asynchronous (after commit) |
| --- | --- |
| Validate, authorise, lock stock, write order | Emails (order placed, status change, payment, OTP) |
| Create Razorpay order, verify signature | Refund call to Razorpay when a paid order is cancelled |
| Update status | Push SSE events to the customer's open tracking page |
| | Expire unpaid orders every minute (scheduled job) |
| | Outbox relay every 5 seconds (retry up to 5 times) |

## Scaling path

1. Run 2+ backend containers behind nginx or an ALB. Stateless JWT means any instance can serve any request.
2. Turn on Redis (`REDIS_ENABLED=true`) so cache and rate limits are shared, not per instance.
3. Move images to S3 (`STORAGE_TYPE=S3`), so instances do not depend on local disk.
4. Use RDS MySQL with a read replica for analytics queries.
5. SSE subscribers are kept in memory per instance; with many instances, publish status changes through Redis pub/sub so every instance can push to its own subscribers.

## Interview corner

<details><summary>Why not microservices?</summary>

Checkout updates stock, coupon usage, order and idempotency record atomically. In one database that is a single local transaction. Split into services, it becomes a saga with compensations and eventual consistency, which is a lot of complexity for a small team. The code is already split by feature so extraction is possible later.
</details>

<details><summary>What breaks first when traffic grows 10x?</summary>

Hot products: every buyer of the same item waits on the same inventory row lock. Next is the DB connection pool (10, or 20 in prod). Fixes: shorter transactions, Redis-based stock pre-check or reservation tokens for flash sales, more instances with a bigger pool, read replicas for reads.
</details>

## Quick revision

- Modular monolith, package by feature, one MySQL transaction for checkout.
- nginx serves the SPA and proxies `/api`, so the strict refresh cookie works and CORS is not needed in prod.
- Async after commit: emails, refunds, SSE pushes; scheduled: order expiry, outbox relay, token cleanup.
- Scale out: stateless JWT, Redis shared state, S3 images, read replicas.
