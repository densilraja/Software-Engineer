# Design: Payment System

> **Level:** Advanced · A full design of a payment system like Razorpay or Stripe checkout: idempotency, payment state machine, PSP integration, double-entry ledger, retries and reconciliation.

## In one line

A payment system takes a request to move money, makes sure it happens exactly once even when networks fail, and records it in a ledger that always balances.

## Real-life analogy

A careful accountant at a shop. Every bill gets a unique number, so if the customer hands over the same bill twice it is not charged twice. Every rupee in is written on two pages of the account book (customer owes less, shop has more). At the end of the day the accountant compares the book with the bank statement line by line.

## Why it exists

- **Without it:** a timeout followed by a retry charges the customer twice, money "disappears" because someone updated a balance column, and nobody notices until a customer complains.
- **With it:** every request is idempotent, every state change is recorded, every movement of money has two ledger entries, and a daily reconciliation catches anything that went wrong.
- **Why interviewers love it:** correctness matters more than speed here, so it tests idempotency, state machines, exactly-once effects over at-least-once messaging, and auditability.

## How it works

Each numbered step below matches one move in the animation above.

**Successful charge**

1. **Checkout** → **Payment API** (`POST /payments (Idempotency-Key)`): The checkout sends amount, currency, payment method and a unique idempotency key.
2. **Payment API** → **Payments DB** (`insert CREATED`): A payment row is created in state CREATED. The key is unique, so a retry finds the same row.
3. **Payment API** → **Risk / fraud** (`score`): Fraud checks run: velocity, device, country, amount. Low risk passes.
4. **Payment API** → **Payment executor** (`execute`): The executor calls the payment service provider.
5. **Payment executor** → **PSP / bank** (`authorize + capture`): The PSP talks to the card network or UPI and the bank.
6. **PSP / bank** → **Payment executor** (`SUCCEEDED`): The PSP replies with a reference id.
7. **Payment executor** → **Payments DB** (`state → SUCCEEDED`): The state changes only forward: CREATED → PROCESSING → SUCCEEDED.
8. **Payment executor** → **Ledger** (`debit customer, credit merchant`): Two ledger entries that sum to zero. Money is never just a number that gets updated.
9. **Ledger** → **Merchant balance** (`balance +₹999`): The merchant's balance grows and is paid out later in a batch.

**Timeout and retry**

10. **Payment executor** → **PSP / bank** (`charge`): The executor calls the PSP.
11. **PSP / bank** → **Payment executor** (`timeout`): No reply. We do not know if the card was charged.
12. **Payments DB** (`state stays PROCESSING`): Never mark it failed or charge again blindly.
13. **Payment executor** → **PSP / bank** (`GET status (same key)`): The executor asks the PSP for the status using the same idempotency key. The PSP says it already succeeded, so no second charge happens.
14. **Checkout** → **Payment API** (`client retries POST`): The checkout retries with the same key and gets the stored result, not a new payment.

**Reconciliation**

15. **PSP / bank** → **Reconciliation** (`settlement file`): Every night the PSP sends a file of what it actually settled.
16. **Reconciliation** → **Ledger** (`compare`): Each line is matched with our ledger entries.
17. **Reconciliation** (`mismatch found`): Anything missing on either side is flagged for automatic fix or manual review.

## Small example

Idempotency in its smallest form: a unique key makes a retried request return the first result.

```java
@PostMapping("/payments")
public ResponseEntity<PaymentResponse> create(@RequestHeader("Idempotency-Key") String key,
                                              @RequestBody PaymentRequest req) {
    return payments.findByIdempotencyKey(key)
        .map(p -> ResponseEntity.ok(PaymentResponse.from(p)))             // retry: same answer
        .orElseGet(() -> ResponseEntity.status(201).body(PaymentResponse.from(service.create(key, req))));
}
```

```bash
curl -s -XPOST localhost:8080/payments -H 'Idempotency-Key: ord-1001' -d '{"amount":999}' -H 'Content-Type: application/json'
curl -s -XPOST localhost:8080/payments -H 'Idempotency-Key: ord-1001' -d '{"amount":999}' -H 'Content-Type: application/json'
```

**Expected output:**

```text
{"id":"pay_71","status":"PROCESSING","amount":999}
{"id":"pay_71","status":"PROCESSING","amount":999}
```

Same id both times: the second call did not create a second payment.

## Hands-on: more code and commands

### 1. Requirements

**Functional**
- Merchants create payments (cards, UPI, net banking, wallets) for an order.
- Customers complete payment; merchants get a webhook with the result.
- Refunds, full and partial.
- Merchants are paid out their balance daily.

**Non-functional**
- **Exactly once:** never charge twice, never lose a successful payment.
- Strong consistency and a complete audit trail; every change is traceable.
- High availability, but correctness beats latency.
- Security: PCI DSS; we never store raw card numbers (use the PSP's tokens).

### 2. Estimates

```text
10M payments/day ≈ 115 payments/s, festival sale peak ~2,000/s
Each payment: ~5 state changes + 2 to 4 ledger entries → ~1,000 ledger writes/s average
Storage: small rows, but keep forever (7+ years for audit)
```

Low throughput compared with feeds or chat. The hard part is correctness, not scale.

### 3. API

```http
POST /v1/payments
Idempotency-Key: ord-1001-attempt-1
{"amount": 99900, "currency": "INR", "orderId": "ord-1001", "method": "upi", "vpa": "customer@okbank"}
→ 201 {"id": "pay_71", "status": "PROCESSING"}

GET  /v1/payments/pay_71
POST /v1/payments/pay_71/refunds   Idempotency-Key: ref-1
POST https://merchant.example/webhooks/payments   (we call the merchant, signed with HMAC)
```

Store amounts as **integers in the smallest unit** (paise, cents), never as floating point.

### 4. Data model

```sql
CREATE TABLE payments (
  id               VARCHAR(32) PRIMARY KEY,
  idempotency_key  VARCHAR(64) NOT NULL UNIQUE,
  merchant_id      BIGINT NOT NULL,
  amount_minor     BIGINT NOT NULL,
  currency         CHAR(3) NOT NULL,
  status           VARCHAR(16) NOT NULL,   -- CREATED, PROCESSING, SUCCEEDED, FAILED, REFUNDED
  psp_reference    VARCHAR(64),
  version          INT NOT NULL DEFAULT 0,
  created_at       TIMESTAMP NOT NULL,
  updated_at       TIMESTAMP NOT NULL
);

CREATE TABLE ledger_entries (
  id           BIGSERIAL PRIMARY KEY,
  txn_id       VARCHAR(32) NOT NULL,       -- groups the debit and credit
  account      VARCHAR(64) NOT NULL,       -- e.g. customer_receivable, merchant:42, fees
  direction    CHAR(1) NOT NULL CHECK (direction IN ('D','C')),
  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0),
  created_at   TIMESTAMP NOT NULL
);
-- Ledger rows are append-only: never UPDATE or DELETE. Fix mistakes with new reversing entries.

CREATE TABLE outbox (id BIGSERIAL PRIMARY KEY, topic TEXT, payload JSONB, sent BOOLEAN DEFAULT FALSE);
```

### 5. Payment state machine

```text
CREATED → PROCESSING → SUCCEEDED → (PARTIALLY_)REFUNDED
                     ↘ FAILED
```

Transitions only move forward and are guarded with optimistic locking, so two workers can't both "complete" a payment.

```java
@Transactional
public void markSucceeded(String paymentId, String pspRef) {
    int updated = jdbc.update("""
        UPDATE payments SET status='SUCCEEDED', psp_reference=?, version=version+1, updated_at=now()
        WHERE id=? AND status='PROCESSING'""", pspRef, paymentId);
    if (updated == 0) return;   // already handled: duplicate webhook or retry, do nothing

    Payment p = repo.findById(paymentId).orElseThrow();
    ledger.post(p.getId(), List.of(
        Entry.debit("customer_receivable", p.getAmountMinor()),
        Entry.credit("merchant:" + p.getMerchantId(), p.getAmountMinor())));
    outbox.add("payment-events", new PaymentSucceeded(p.getId()));   // same transaction
}
```

### 6. Double-entry ledger

- Every transaction writes at least two entries whose debits equal credits.
- Balances are computed (or cached) from entries, never stored as a single editable number.
- Check: `SELECT txn_id FROM ledger_entries GROUP BY txn_id HAVING SUM(CASE direction WHEN 'D' THEN amount_minor ELSE -amount_minor END) <> 0;` must return nothing.

### 7. Talking to the PSP safely

- Send our own idempotency key to the PSP too, so a retried call doesn't charge twice.
- On a **timeout**, the result is unknown. Keep the payment in PROCESSING and ask the PSP for the status (or wait for its webhook). Never assume failure and never charge again blindly.
- Retry with exponential backoff and jitter; after N tries, leave it for reconciliation.
- Wrap PSP calls in a circuit breaker; if one PSP is down, route new payments to a backup PSP.

### 8. Events and webhooks

- Use the **outbox pattern**: write the event row in the same DB transaction as the state change, and a relay publishes it to Kafka. No lost or phantom events.
- Merchant webhooks are retried with backoff for up to a few days, signed with HMAC, and carry an event id so merchants can de-duplicate.

### 9. Reconciliation

- Every night, load the PSP's settlement file and match each line with our payments and ledger.
- Mismatches (we say succeeded, PSP says failed, or the other way round) are auto-fixed when the rule is clear, otherwise sent to an ops queue.
- This is the safety net that catches every bug the rest of the design missed.

### 10. Failure modes and trade-offs

- **Client retries after a timeout:** same idempotency key returns the same payment.
- **Duplicate PSP webhook:** the conditional UPDATE makes the second one a no-op.
- **App crashes after PSP success but before DB update:** the status poller or the webhook completes it later.
- **Kafka down:** events wait in the outbox table.
- **Choosing consistency over availability:** if the payments DB is unreachable, reject new payments rather than accept ones you can't record.

## Real project use

Every e-commerce checkout, food delivery app and subscription billing system needs these rules, whether it builds its own payment service or wraps Razorpay, Stripe or PayU. Even when you use a PSP, your side still needs idempotency keys, a state machine, webhook de-duplication and reconciliation.

## Common mistakes

- Storing money as `double`, which gives values like 0.30000000000000004.
- Treating a timeout as a failure and charging again.
- Updating a `balance` column directly instead of writing ledger entries.
- Publishing an event to Kafka outside the DB transaction, so a crash loses or invents events.
- Processing webhooks without checking signatures or de-duplicating.
- Logging full card numbers or CVV.

## Interview corner

<details><summary>How do you make sure a customer is never charged twice?</summary>
An idempotency key on every create request (unique in the DB), the same key passed to the PSP, forward-only state transitions guarded by a conditional update, and de-duplication of webhooks by event or payment id.
</details>

<details><summary>What do you do when the call to the bank times out?</summary>
Treat the result as unknown, keep the payment in PROCESSING, and find out the real result by polling the PSP status API with the same key or waiting for its webhook. Only then move to SUCCEEDED or FAILED.
</details>

<details><summary>Why a double-entry ledger?</summary>
Every movement of money is recorded as equal debits and credits in append-only entries, so the books must always sum to zero. That makes errors visible, gives a full audit trail, and means balances can always be rebuilt.
</details>

<details><summary>How do you publish payment events reliably?</summary>
The outbox pattern: write the event into an outbox table in the same transaction as the payment update, and a separate relay publishes it to Kafka and marks it sent. Consumers must be idempotent because delivery is at least once.
</details>

<details><summary>What is reconciliation and why is it needed?</summary>
A daily comparison of our records with the PSP's and bank's settlement files. It catches bugs, lost webhooks and partial failures that no amount of careful code fully prevents.
</details>

## Quick revision

- **Idempotency:** unique key per request, stored with the payment and passed to the PSP.
- **State machine:** CREATED → PROCESSING → SUCCEEDED or FAILED, forward only, conditional updates.
- **Money:** integers in minor units, never floating point.
- **Ledger:** append-only double-entry; debits always equal credits.
- **Timeouts:** result unknown, so query status instead of retrying the charge.
- **Events:** outbox pattern plus idempotent consumers and signed webhooks.
- **Safety net:** nightly reconciliation against PSP settlement files.
