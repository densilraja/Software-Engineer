# Deep-dive Stories (STAR)

> When an interviewer says "tell me about a technical challenge", pick one of these. Each follows Situation, Task, Action, Result, and ends with a trade-off.

## Story 1: Overselling the last units

- **Situation**: In a quick-commerce app popular items sell out in seconds. A naive checkout reads the stock, checks it, then updates it, and two requests can both pass the check.
- **Task**: Guarantee we never sell more units than we have, even with many simultaneous checkouts.
- **Action**: I moved stock into `total` and `reserved`, and in the checkout transaction I lock the inventory rows with `@Lock(PESSIMISTIC_WRITE)` (SELECT FOR UPDATE), always in product id order so two orders cannot deadlock, with a 5 second lock timeout. Reserve on order, commit on payment, release on failure or expiry.
- **Result**: I wrote `InventoryConcurrencyIT`: 12 threads released by a `CountDownLatch` against real MySQL, 5 units, and it asserts exactly 5 orders and `reserved = 5`. Trade-off: very hot items serialise on one row, fine at this scale; for flash sales I would add a Redis counter as a gate.

## Story 2: Duplicate orders on double click

- **Situation**: On a slow network users tap "Place order" twice, or the app retries after a timeout even though the server already created the order.
- **Task**: Make order placement safe to retry.
- **Action**: The client sends an `Idempotency-Key` (a UUID per checkout attempt). The server stores `(user, operation, key) -> order id` with a unique constraint, in the same transaction as the order (`Propagation.MANDATORY`). A repeat returns the stored order. Concurrent duplicates lose on the unique key and roll back completely.
- **Result**: No duplicate orders or double reservations, covered by unit and integration tests. Improvement I would make: store a hash of the request body so reusing a key with a different cart returns 409.

## Story 3: Stolen refresh tokens

- **Situation**: The first version used one long JWT stored in localStorage, which cannot be revoked and is readable by any XSS.
- **Task**: Keep users logged in for days without long-lived bearer tokens.
- **Action**: 15 minute HS256 access tokens kept only in memory; 256-bit random refresh tokens in an HttpOnly, Secure, SameSite=Strict cookie scoped to `/api/v1/auth`, stored only as SHA-256 hashes. Every refresh rotates the token within a family; if a revoked token is presented again, I revoke the whole family in a `REQUIRES_NEW` transaction.
- **Result**: A stolen access token dies in 15 minutes and a replayed refresh token logs out every session of that family. Side effect to handle on the frontend: parallel refresh calls would look like reuse, so they are de-duplicated into one shared promise.

## Story 4: Rate limiting across instances

- **Situation**: Login, OTP and order endpoints attract brute force. I started with Bucket4j in memory, which only works per instance.
- **Task**: Make limits correct with several backend instances, without making Redis a single point of failure.
- **Action**: A servlet filter matches rules from YAML (method + path + capacity + period) and keys on `rule:ip`. With Redis on, a Lua script does `INCR`, sets `PEXPIRE` on the first hit and returns the TTL, atomically. On any Redis error it falls back to the Bucket4j store. Responses are 429 with `Retry-After`.
- **Result**: Global limits across instances, one round trip per request, and no outage if Redis fails. Trade-off: fixed window allows a burst at the window edge; acceptable for login protection.

## Story 5: Payments that confirm twice or never

- **Situation**: Razorpay confirms a payment twice: once through the browser callback and once through a webhook, and webhooks are retried.
- **Task**: Mark each payment paid exactly once and never trust the browser for amounts.
- **Action**: The server creates the Razorpay order from the order total (outside any DB transaction, using `TransactionTemplate` around the HTTP call). The verify endpoint checks `HMAC-SHA256(order_id|payment_id)` with constant-time comparison. Webhooks are verified with the webhook secret, stored by unique `event_id`, and only act on payments still in CREATED.
- **Result**: Callback and webhook can arrive in any order, any number of times, with the same result. Cancelling a paid order triggers an async refund; failures stay REFUND_PENDING for an admin retry.

## How to pick

| Question | Story |
| --- | --- |
| "Hardest bug / concurrency" | 1 |
| "Reliability / retries" | 2 or 5 |
| "Security" | 3 |
| "Distributed systems / Redis" | 4 |
| "Third-party integration" | 5 |

## Quick revision

- Stock race: row locks in id order, reserve/commit/release, 12-thread test.
- Double orders: Idempotency-Key + unique constraint in the same transaction.
- Token theft: short JWT + rotating hashed refresh cookie + family revocation.
- Rate limits: Redis Lua fixed window + Bucket4j fallback.
- Payments: server amount, HMAC verify, webhook dedupe, state checks.
