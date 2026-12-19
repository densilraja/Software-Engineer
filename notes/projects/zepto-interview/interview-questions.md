# Interview Questions and Answers

> Read the question, answer out loud, then open the answer. Every answer refers to how the Zepto clone actually works.

## Project and architecture

<details><summary>Why did you choose a modular monolith over microservices?</summary>

Checkout must update stock, coupons, order and idempotency record atomically; in one DB that is a local transaction. Microservices would need a saga and a broker. Package-by-feature keeps the option to extract services later.
</details>

<details><summary>How is your code organised?</summary>

Package by feature (`order`, `payment`, `inventory`...). Each has controller, dto (records), entity, mapper (MapStruct), repository and service interface + impl. Features call each other's service interfaces or react to events, never another feature's repository.
</details>

<details><summary>What happens end to end when a user places an order?</summary>

Rate limit filter, JWT filter, controller validation, then one transaction: idempotency check, cart and address checks, lock and reserve stock, create order with price snapshots and a 15 minute deadline, redeem coupon under lock, totals, clear cart, save key, publish event. After commit: async email and SSE push.
</details>

<details><summary>How does the frontend talk to the backend?</summary>

Through nginx on the same origin. Access token in memory sent as a bearer header; refresh token in an HttpOnly strict cookie. A 401 triggers one shared refresh and a retry.
</details>

## Spring Boot and JPA

<details><summary>What does `@Transactional(readOnly = true)` do for you?</summary>

Hibernate skips dirty checking and flushing, the JDBC connection can be marked read-only, and it documents intent. Used on all list and get methods.
</details>

<details><summary>Where did you use transaction propagation other than REQUIRED?</summary>

`MANDATORY` for stock reserve/commit/release and idempotency record (must join the caller's transaction). `REQUIRES_NEW` to revoke a refresh token family so it commits even when the outer call throws. `SUPPORTS` for the idempotency lookup.
</details>

<details><summary>Why `noRollbackFor` on some methods?</summary>

Login, payment verify and password reset throw after recording something that must persist: failed attempt counters, FAILED payment status, OTP attempts. Without it the exception would roll those writes back.
</details>

<details><summary>Why is `open-in-view` off?</summary>

So lazy loading cannot happen during JSON rendering outside the service transaction. It forces all loading in the service, frees DB connections sooner and exposes N+1 queries.
</details>

<details><summary>How did you avoid N+1 queries?</summary>

`@EntityGraph` on queries that need associations, `default_batch_fetch_size: 50` for collections, and mapping to DTOs inside the transaction.
</details>

<details><summary>How do you map entities to DTOs?</summary>

MapStruct generates mappers at compile time into Java records. Entities never leave the service layer.
</details>

<details><summary>How do you handle configuration and secrets?</summary>

Typed `@ConfigurationProperties` records with `@Validated`; secrets only from environment variables; startup fails if a required secret is missing or too short.
</details>

## Database

<details><summary>Explain your schema for orders.</summary>

`orders` (number, user, status, subtotal, discount, total, coupon code, address snapshot, coordinates, payment due, cancelled and delivered times) and `order_items` (product, name and price snapshot, vendor id, quantity, line total). Payments, deliveries and coupon redemptions reference the order.
</details>

<details><summary>Why snapshot product name and price into order items?</summary>

So past orders and invoices never change when a vendor edits a product. It is deliberate denormalisation for history.
</details>

<details><summary>What indexes did you add and why?</summary>

Every foreign key, plus composites for hot queries: `(user_id, created_at)` for my orders, `(order_status, payment_due_at)` for the expiry job, `(category_id, active, deleted_at)` for the shop, `(coupon_id, user_id)` for coupon limits, and FULLTEXT on product name and description.
</details>

<details><summary>How do you manage schema changes?</summary>

Flyway migrations V1 to V7, never edited after release; Hibernate only validates. Destructive changes go in a later migration after the code stops using the column.
</details>

<details><summary>What is the difference between `reserved_quantity` and `total_quantity`?</summary>

Total is physically in stock; reserved is held by unpaid orders. Available = total minus reserved. Payment moves reserved into sold; failure or expiry releases it.
</details>

## Concurrency

<details><summary>How do you prevent overselling?</summary>

`SELECT ... FOR UPDATE` on inventory rows in product id order, inside the checkout transaction, with a 5 s lock timeout. Proven with a 12-thread Testcontainers test.
</details>

<details><summary>How do you prevent deadlocks?</summary>

All transactions lock inventory rows in the same order (by product id) in one query, so no circular wait can form.
</details>

<details><summary>Where do you use optimistic locking?</summary>

Every entity has a `@Version` column. Concurrent edits to products, vendors or orders fail with 409 `CONCURRENT_MODIFICATION`. The expiry job catches `OptimisticLockingFailureException` and retries on its next run.
</details>

<details><summary>What if the payment success and the expiry job hit the same order at the same time?</summary>

Both check the status is still PENDING_PAYMENT and the version column makes one of them fail. If payment wins, expiry skips it; if expiry wins, the late payment is ignored for that order and would need a refund in a reconciliation step.
</details>

## Security

<details><summary>Explain your authentication.</summary>

15 minute HS256 JWT with subject, role, email, issuer, audience and id; kept in memory. 7 day random refresh token in an HttpOnly, Secure, SameSite=Strict cookie on `/api/v1/auth`, stored as SHA-256, rotated on each use with family revocation on reuse.
</details>

<details><summary>How do you protect against brute force?</summary>

Rate limit 5 logins per minute per IP, account lockout after 5 failures for 15 minutes, dummy BCrypt for unknown emails so timing does not leak, BCrypt strength 12.
</details>

<details><summary>How do you stop users seeing other users' data?</summary>

Ownership in every service query (`findByIdAndUserId`), 404 instead of 403, non-guessable order numbers.
</details>

<details><summary>Why is CSRF disabled?</summary>

Authentication uses a bearer header that browsers never add automatically; the only cookie is SameSite=Strict and path-scoped.
</details>

<details><summary>How do you secure file uploads?</summary>

Type checked by magic bytes, 5 MB and 8 per product limits, generated storage keys, served through a fixed path.
</details>

<details><summary>What does the payload encryption add?</summary>

AES-256-GCM envelopes hide request and response JSON from devtools, logs and TLS-inspecting proxies. Since the key is in the SPA, it is obfuscation, not a trust boundary; HTTPS is the real protection.
</details>

## Redis and caching

<details><summary>What do you cache and for how long?</summary>

Visible categories and categories by id for 10 minutes, products by id for 5 minutes, as JSON DTOs with keys prefixed `zepto:`. Evicted on every write.
</details>

<details><summary>What if Redis goes down?</summary>

`CacheErrorHandler` logs and falls through to MySQL; the rate limiter falls back to in-memory Bucket4j. Slower, not broken.
</details>

<details><summary>How does your Redis rate limiter work?</summary>

A Lua script runs `INCR`, sets `PEXPIRE` on the first hit, returns count and TTL, atomically. Over capacity returns 429 with Retry-After computed from the TTL.
</details>

<details><summary>Why Lua instead of two Redis calls?</summary>

Atomicity and one round trip. If the app died between INCR and EXPIRE, the key would never expire and the client would be blocked forever.
</details>

## Payments

<details><summary>How do you verify a Razorpay payment?</summary>

Recompute HMAC-SHA256 of `order_id|payment_id` with the key secret and compare to the signature using `MessageDigest.isEqual` (constant time).
</details>

<details><summary>How do you handle duplicate webhooks?</summary>

Verify the signature with the webhook secret, store the event id in a unique column, skip if seen, and only update payments still in CREATED.
</details>

<details><summary>Why is the Razorpay call outside the transaction?</summary>

So a slow HTTP call never holds a DB connection or locks. `TransactionTemplate` wraps a short transaction before and after the call.
</details>

<details><summary>How do refunds work?</summary>

Cancelling a paid order publishes an event; after commit an async listener requests a full refund and sets REFUND_PENDING; the `refund.processed` webhook sets REFUNDED. Failures can be retried by an admin.
</details>

## Reliability and operations

<details><summary>How do you send emails without slowing down requests?</summary>

`@Async @TransactionalEventListener` after commit, on a dedicated pool that copies the MDC; SMTP calls retry 3 times with exponential backoff.
</details>

<details><summary>What is the outbox for?</summary>

Guaranteed at-least-once side effects: write the intent in the same transaction, a relay processes it with retries and dead-letter. The table, relay and handlers exist; wiring more flows to it is the next step.
</details>

<details><summary>How do you trace a request across logs?</summary>

`CorrelationIdFilter` sets a traceId in the MDC (or reuses `X-Request-Id`), every log line and error body includes it, and async threads copy it.
</details>

<details><summary>What metrics do you track?</summary>

HTTP rate and latency histograms, Hikari connections, orders placed and cancelled, payments succeeded and failed, reservation failures, email failures, outbox processed and dead-letter.
</details>

## Docker, CI and testing

<details><summary>Describe your Dockerfile.</summary>

Multi-stage: JDK build with cached dependencies, layered jar extraction, JRE alpine runtime as user 10001, heap at 75% of container memory, liveness health check.
</details>

<details><summary>What does your CI pipeline do?</summary>

`./mvnw verify`: Spotless, Checkstyle, PMD, SpotBugs, unit and Testcontainers integration tests, JaCoCo 80/70 with 90% on critical packages. Frontend: format, lint, typecheck, Vitest coverage, build. Tags publish images to GHCR.
</details>

<details><summary>Why Testcontainers instead of H2?</summary>

Locks, Flyway SQL, CHECK constraints and FULLTEXT behave differently in H2. Testing on MySQL 8.4 catches production bugs.
</details>

<details><summary>How would you deploy it?</summary>

Start with Docker Compose on one EC2 with TLS in front and backups to S3; then ALB + ECS + RDS + ElastiCache + S3 by changing configuration only.
</details>

## Quick revision

- Know the end-to-end order flow cold.
- Concurrency: FOR UPDATE in id order + @Version elsewhere.
- Security: JWT + rotating refresh, lockout, ownership 404.
- Redis: cache-aside + Lua rate limiter + fallbacks.
- Payments: HMAC, webhook dedupe, call outside transaction.
