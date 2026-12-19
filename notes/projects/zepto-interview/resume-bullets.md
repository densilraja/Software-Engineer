# Resume Bullets

> Short, measurable lines for your resume, each one something you can defend in depth.

## Project title line

**Zepto Clone: Quick-Commerce Platform** | Java 21, Spring Boot 3.5, MySQL 8.4, Redis, Razorpay, React, Docker, GitHub Actions

## Bullets (pick 4 to 6)

- Built a quick-commerce backend with 15 feature modules (auth, catalogue, cart, orders, payments, delivery, notifications) and about 80 REST endpoints for customers, vendors, admins and delivery partners.
- Prevented overselling under concurrent checkouts with pessimistic row locks acquired in a fixed order; verified with a Testcontainers test where 12 parallel buyers compete for 5 units and exactly 5 orders succeed.
- Made order placement safe to retry with Idempotency-Key handling backed by a unique constraint, eliminating duplicate orders from double clicks and network retries.
- Integrated Razorpay with server-side amount calculation, HMAC-SHA256 signature verification, de-duplicated webhooks and asynchronous refunds on cancellation.
- Implemented stateless JWT authentication with 15-minute access tokens and rotating, hashed refresh tokens in HttpOnly cookies with reuse detection, plus account lockout and OTP password reset.
- Added Redis caching for catalogue reads and distributed rate limiting with an atomic Lua script, with automatic fallback to in-memory Bucket4j when Redis is unavailable.
- Delivered live order tracking with Server-Sent Events and after-commit domain events for email notifications with retry and backoff.
- Containerised the stack with multi-stage, non-root Docker images and Docker Compose (MySQL, Redis, nginx, Mailpit, Prometheus, Grafana) and set up GitHub Actions CI with static analysis and 80% coverage gates.

## One-line version (for a crowded resume)

- Built a Spring Boot + MySQL + Redis quick-commerce platform with lock-based stock reservation, idempotent checkout, Razorpay webhooks, rotating JWT refresh tokens, Redis rate limiting and Dockerised CI/CD.

## Rules for project bullets

- Start with a strong verb: built, designed, prevented, reduced, integrated, automated.
- Each bullet = what + how + result (a number if possible).
- Only claim what you can explain for five minutes.
- Keep tool names where they matter for ATS keyword matching (Spring Boot, Redis, Docker, Kafka if used).

## Be ready for "explain this line"

| Bullet keyword | Page to revise |
| --- | --- |
| row locks, 12 buyers | Backend Flows > Stock Locking |
| Idempotency-Key | Reliability > Idempotency Keys |
| HMAC, webhooks | Backend Flows > Razorpay Payment |
| rotating refresh tokens | Backend Flows > Login, JWT and Refresh Tokens |
| Lua, Bucket4j | Reliability > Rate Limiting |
| SSE | Backend Flows > Delivery and Live Tracking |
| multi-stage, coverage gates | DevOps > Dockerfiles, Testing Strategy |

## Quick revision

- Title line with the stack; 4 to 6 bullets of what + how + result.
- Strongest bullets: stock locking with the 12/5 test, idempotency, Razorpay, token rotation, Redis.
- Revise the linked page for every keyword you put on the resume.
