# Webhooks (HMAC, Replay & Retries)

> **Level:** Intermediate · Webhooks are reverse APIs: Razorpay/Stripe calls YOUR server when a payment completes — always verify the HMAC signature, reject old timestamps, and handle duplicates idempotently.

## In one line

Webhooks are reverse APIs: Razorpay/Stripe calls YOUR server when a payment completes — always verify the HMAC signature, reject old timestamps, and handle duplicates idempotently.

## Real-life analogy

Instead of calling the pizza shop every 30 seconds asking 'is it ready?' (polling), you give them your phone number and a secret code word (`HMAC`) so they call you the second it leaves the oven.

## Why it exists

- **Without it:** An attacker sends a fake `POST /webhooks/razorpay` with `{ "status": "PAID" }` and gets free food — or a Razorpay retry credits a wallet twice.
- **With it:** Constant-time HMAC verification rejects fakes, timestamp check stops replay attacks, and storing `event_id` guarantees exactly-once processing.

## How it works

Each numbered step below matches one move in the animation above.

1. **Razorpay** → **Webhook API** (`POST + X-Sig`): Razorpay sends signed payment.captured payload.
2. **Webhook API** (`HMAC OK (<5m)`): Raw body signature matches and timestamp is fresh.
3. **Webhook API** → **webhook_events** (`INSERT event_id`): Unique constraint stops duplicate retries from double-crediting.
4. **Webhook API** → **Order Queue** (`enqueue + 200 OK`): Returns 200 OK in 35ms; worker fulfills order asynchronously.

## Small example

```java
// Verify HMAC-SHA256 on RAW request body bytes using constant-time comparison!
byte[] expected = hmacSha256(rawBodyBytes, webhookSecret);
byte[] actual = HexFormat.of().parseHex(signatureHeader);
if (!MessageDigest.isEqual(expected, actual)) {
  return ResponseEntity.status(401).build(); // reject tampered webhook!
}
// Dedupe by event_id (UNIQUE column) -> enqueue async -> return 200 OK fast
```

**Expected output:** Tampered payloads get `401`; valid events are saved once and acked with `200 OK` in under 100 ms.

## Real project use

In our Zepto/food delivery checkout, Razorpay's `payment.captured` webhook verifies `X-Razorpay-Signature`, inserts `event_id` into `webhook_events`, marks the order PAID, and returns `200 OK` immediately.

## Common mistakes

- Re-serializing parsed JSON before computing HMAC — whitespace/key order changes break the signature! Always verify the **raw request bytes**.
- Using `String.equals()` instead of constant-time `MessageDigest.isEqual()` (vulnerable to timing attacks).
- Doing 10 seconds of slow email/PDF work synchronously inside the webhook handler — providers time out after 3–5s and retry repeatedly!

## Interview corner

<details><summary>Why must a webhook endpoint return `200 OK` fast (under 1–2s)?</summary>
Providers like Stripe and Razorpay time out quickly and assume failure, retrying the webhook for hours. Validate signature, persist the event to DB/queue, and return 200 immediately.
</details>

<details><summary>How do you prevent webhook replay attacks?</summary>
Include a timestamp in the signed payload/header and reject any webhook older than 5 minutes, plus store processed `event_id`s in a unique DB column.
</details>

<details><summary>Why must webhook handlers be idempotent?</summary>
Webhooks guarantee *at-least-once* delivery — network glitches cause duplicate deliveries of the exact same `payment.captured` event.
</details>

## Quick revision

- **Verify raw bytes:** Compute HMAC-SHA256 on the raw HTTP body, never re-serialized JSON.
- **Constant-time compare:** Use `MessageDigest.isEqual()` to prevent timing side-channel attacks.
- **Replay guard:** Reject signed timestamps older than ~5 minutes.
- **Idempotent storage:** Deduplicate using a `UNIQUE(event_id)` constraint so retries are harmless.
- **Respond fast:** Return `200 OK` immediately after persisting/enqueuing; do slow work async.
