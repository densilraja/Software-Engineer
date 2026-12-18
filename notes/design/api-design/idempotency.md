# Idempotency & Keys

> **Level:** Intermediate · Networks drop responses.

## In one line

Networks drop responses.

## Real-life analogy

An idempotency key is like a unique coupon number on a payment. If your network blinks and you click 'Pay' twice, the shop sees the same coupon number and only charges you once.

## Why it exists

- **Without it:** Without **Idempotency & Keys**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Networks drop responses.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Client** → **Payments API** (`POST charge (uuid-1)`): First attempt.
2. **Payments API** → **Card Gateway** (`charge $50`): Card is charged $50; response saved under uuid-1.
3. **Payments API** → **Client** (`network drop!`): Client never sees the 200 OK.
4. **Client** → **Payments API** (`retry (uuid-1)`): Client retries with the SAME key.
5. **Payments API** → **Idem Store** (`key exists!`): Cached 200 OK returned immediately — no double charge!

## Small example

```sql
-- Minimal example: Idempotency & Keys
CREATE TABLE idempotency_keys (
  key          TEXT PRIMARY KEY,
  request_hash TEXT NOT NULL,
  status_code  INT,
  response     JSONB,
  created_at   TIMESTAMPTZ DEFAULT now()
);
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Skipping the basics of **Idempotency & Keys** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Idempotency & Keys** locally.
- Copying a snippet from the internet without checking how **Idempotency & Keys** behaves under real production load.

## Interview corner

<details><summary>What if two identical retries arrive at the exact same millisecond?</summary>
Use a UNIQUE constraint (or Redis lock) on the idempotency key so only one request proceeds; the second gets 409 Conflict ('request in progress') or waits briefly.
</details>

<details><summary>Explain Idempotency & Keys in simple words.</summary>
Networks drop responses. Think of it like this: An idempotency key is like a unique coupon number on a payment.
</details>

<details><summary>When would you use Idempotency & Keys in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Networks drop responses.
- POST is NOT idempotent by default — add Idempotency-Key for payments/orders.
- Store key + request hash + response atomically with a TTL (e.g. 24h).
- If a client reuses the same Idempotency-Key with a DIFFERENT request body, reject it with 422/409 by comparing request_hash!
- **Watch out:** Skipping the basics of Idempotency & Keys and jumping straight into advanced tuning before measuring.
