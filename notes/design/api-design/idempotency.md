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

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Ravi's app** → **Payments API** (`POST /payments (key 7f3a)`): Ravi taps Pay. The app makes a unique key for this attempt.
2. **Payments API** → **UPI / card gateway** (`charge ₹598`): The money is taken. The response is saved under key 7f3a.
3. **Payments API** → **Ravi's app** (`connection drops`): Ravi enters a lift and never sees the success screen.
4. **Ravi's app** → **Payments API** (`retry, same key 7f3a`): The app retries automatically with the same key.
5. **Payments API** → **Idem Store** (`key exists`): The saved response is returned. No second charge. Ravi sees "Paid".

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
- POST is NOT idempotent by default: add Idempotency-Key for payments/orders.
- Store key + request hash + response atomically with a TTL (e.g. 24h).
- If a client reuses the same Idempotency-Key with a DIFFERENT request body, reject it with 422/409 by comparing request_hash!
- **Watch out:** Skipping the basics of Idempotency & Keys and jumping straight into advanced tuning before measuring.
