# Idempotency & Keys

> Networks drop responses. An Idempotency-Key lets clients safely retry POST requests (like payments) without charging the customer twice.

## How it works

1. Client generates a UUID `Idempotency-Key` before the first attempt and sends it in a header.
2. Server atomically checks/inserts the key (e.g. Redis `SET NX` or DB unique constraint).
3. If new: run the payment, save the HTTP status + body against the key (TTL 24h), return it.
4. If duplicate: return the **exact saved response** without charging again.

## Runnable example

```sql
CREATE TABLE idempotency_keys (
  key          TEXT PRIMARY KEY,
  request_hash TEXT NOT NULL,
  status_code  INT,
  response     JSONB,
  created_at   TIMESTAMPTZ DEFAULT now()
);
```

## Common pitfalls (watch out)

- **Watch out:** If a client reuses the same Idempotency-Key with a DIFFERENT request body, reject it with 422/409 by comparing request_hash!

## Interview questions

<details><summary>What if two identical retries arrive at the exact same millisecond?</summary>
Use a UNIQUE constraint (or Redis lock) on the idempotency key so only one request proceeds; the second gets 409 Conflict ('request in progress') or waits briefly.
</details>

## Quick recap

- POST is NOT idempotent by default — add Idempotency-Key for payments/orders.
- Store key + request hash + response atomically with a TTL (e.g. 24h).
