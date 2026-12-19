# Design Decisions and Trade-offs

> "Why did you choose X?" is the most common follow-up. For each decision: what I chose, the alternative, and why.

| Decision | Chosen | Alternative | Why |
| --- | --- | --- | --- |
| Architecture | Modular monolith | Microservices | One transaction for checkout, small team, simpler ops; package boundaries allow later extraction |
| Database | MySQL (InnoDB) | MongoDB | Multi-row ACID transactions and row locks for money and stock |
| Schema changes | Flyway + `ddl-auto: validate` | Hibernate `update` | Reviewed, versioned, repeatable; app refuses to start on drift |
| Stock concurrency | Pessimistic locks (hot rows) | Optimistic `@Version` | Buyers queue for ms instead of failing randomly; optimistic used everywhere else |
| Deadlocks | Lock rows in product id order | Retry on deadlock | Prevents the cycle instead of recovering from it |
| Order retries | Idempotency-Key table | Client-side button disable only | Network retries happen after the server succeeded; only the server can dedupe |
| Auth | Short JWT + rotating refresh cookie | Server sessions | Stateless scaling; refresh rotation gives revocation and theft detection |
| Token storage | Access in memory, refresh HttpOnly cookie | localStorage | XSS cannot read the refresh token |
| Same origin | nginx proxies `/api` | CORS + `SameSite=None` | Strict cookie works, no CORS config in prod |
| Cache | Redis cache-aside, short TTL, evict on write | No cache / write-through | Catalogue is read-heavy; simple and safe invalidation |
| Rate limiting | App filter: Redis fixed window + Bucket4j fallback | Only at gateway | Works with any deployment; edge limits can be added on top |
| Side effects | After-commit async events (+ outbox ready) | Inside the transaction | An email failure must not roll back an order; nothing sent for rolled-back data |
| Live updates | SSE | WebSockets, polling | One-way updates, plain HTTP, auto reconnect |
| Order numbers | `ZPT-yyyyMMdd-ULID` | Auto-increment id | Not guessable, sortable, unique without coordination |
| Errors | RFC 9457 + stable `errorCode` | Custom JSON per endpoint | One format for the frontend, standard fields, trace id |
| Money | `BigDecimal`, scale 2, HALF_EVEN | `double` | No floating point rounding errors |
| Time | Injected `Clock` | `Instant.now()` everywhere | Testable expiry, lockout and OTP logic |
| Tests | Testcontainers MySQL | H2 | Same SQL, locks and constraints as production |
| Packaging | Multi-stage, layered, non-root images | Fat jar on a VM | Small images, fast pushes, safer runtime |

## How to answer "why not microservices?" well

"Checkout updates stock, coupon usage, order rows and the idempotency record together. In one database that is a local ACID transaction. With microservices it becomes a saga across inventory, order, coupon and payment services with compensating actions, plus a message broker and distributed tracing. For one developer and moderate traffic, that is cost without benefit. The code is split by feature with clear interfaces, so payments or notifications are the first candidates to extract when there is a reason, like independent scaling or a separate team."

## How to answer "why pessimistic locking, isn't it slow?"

"Locks are held only for the placement transaction, a few milliseconds of SQL, and never during the payment network call. With optimistic locking, two buyers of a popular item would both read version 5, one would fail, and I would need retry logic that might fail again under load. For hot rows, waiting a few milliseconds is better than failing. Everything that is rarely contended, like product edits, uses optimistic locking."

## Quick revision

- Monolith for one transaction; MySQL for ACID and locks; Flyway for schema.
- Pessimistic on hot rows, optimistic elsewhere; lock in id order.
- JWT + rotating refresh cookie; nginx same origin; Redis cache-aside and shared limits.
- After-commit events; SSE; ULID numbers; RFC 9457; BigDecimal; Clock; Testcontainers.
