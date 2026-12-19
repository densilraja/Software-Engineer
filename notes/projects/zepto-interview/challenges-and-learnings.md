# Challenges and Learnings

> "What was difficult?" and "what did you learn?" need honest, specific answers. These come from the project's history.

## 1. Moving from a prototype to production quality

The first version used Hibernate `ddl-auto: update`, long-lived JWTs and no tests. Moving to Flyway meant writing V1 as a baseline of the existing schema and V2 as a non-destructive upgrade: adding audit and version columns, renaming statuses (`SHIPPED` to `OUT_FOR_DELIVERY`), merging duplicate cart lines and keeping the old delivery table as `legacy_delivery`.

**Learning**: migrations must work on existing data, not just empty databases. Repair bad rows before adding constraints (V4 does this before its CHECK constraints).

## 2. Secrets committed early

Early commits contained a database password, a JWT key and Razorpay test keys. I moved every secret to environment variables, made the app refuse to start without them, added `.env.example` with placeholders, and documented in `SECURITY.md` which keys must be rotated because they remain in git history.

**Learning**: deleting a secret in a new commit does not remove it from history. Rotate it, and prevent it next time with `.gitignore` and secret scanning.

## 3. Flaky CI

The Maven wrapper download sometimes failed on GitHub runners, turning builds red for no code reason. I added a retry loop (5 attempts with growing sleeps). OWASP Dependency-Check needs an NVD API key, so it skips cleanly until the secret is configured instead of failing every build.

**Learning**: a flaky pipeline trains people to ignore red builds. Fix flakiness at the root or isolate it.

## 4. Refresh token rotation vs parallel requests

Rotation creates a trap: when the access token expires, several API calls get 401 at once, and if each called `/auth/refresh` with the same cookie, the second call would look like token reuse and revoke the family, logging the user out for no reason. The frontend therefore shares one in-flight refresh promise between all callers (ADR 0005 records this).

**Learning**: security features change client behaviour; design them together.

## 5. Proving concurrency is correct

Manual testing never showed overselling. Only a test that starts 12 threads at the same instant (`CountDownLatch`) against real MySQL made the race visible, and then proved the lock fixed it. H2 would not have behaved the same way.

**Learning**: concurrency bugs need tests designed to provoke them, on the real database engine.

## 6. Keeping the gateway call out of the transaction

Creating the Razorpay order inside `@Transactional` would hold a DB connection during an HTTP call. Under load that exhausts the Hikari pool. I split it into two short transactions with `TransactionTemplate`.

**Learning**: never do network I/O inside a database transaction.

## 7. Broken image URLs in seed data

Sample products pointed at image URLs on a domain that does not serve images, so the shop looked broken. The frontend got a `ProductImage` component with a graceful fallback, and real images are uploaded through the API.

**Learning**: design for missing data in the UI, not just in the API.

## How to tell these in an interview

Pick one, use STAR, and end with the learning. Do not blame tools; show what you changed so it cannot happen again.

## Quick revision

- Prototype to production: Flyway baseline + non-destructive upgrade migrations.
- Secrets: env vars, startup checks, rotate leaked keys.
- CI flakiness: retry Maven download, OWASP skip without key.
- Refresh rotation + parallel 401s: one shared refresh on the client.
- Concurrency: provoke races in tests on real MySQL; no network calls inside transactions.
