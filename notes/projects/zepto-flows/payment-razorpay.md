# Razorpay Payment, Verification and Webhooks

> How money moves: the server creates a Razorpay order, the browser pays, the server verifies the signature, and webhooks confirm it even if the browser closes.

## In one line

The amount always comes from the order on the server; payments are confirmed either by the Checkout signature (`HMAC-SHA256(order_id|payment_id)`) or by a signed webhook, and each webhook event is processed once.

## Steps

1. `POST /payments {orderId}` (10 per minute). Checks ownership and that status is PENDING_PAYMENT. If a payment already exists, return it (idempotent).
2. Call Razorpay to create an order for `total_amount` in paise. This call is **outside** any DB transaction.
3. Save a `payments` row with status CREATED and return `razorpayOrderId` + public key id.
4. The SPA opens Razorpay Checkout. The customer pays by UPI or card.
5. Checkout returns `razorpay_payment_id` and `razorpay_signature` to the browser.
6. `POST /payments/verify`. The server recomputes the HMAC with the key secret and compares in constant time.
7. Valid: payment SUCCESS, order PAYMENT_SUCCESS, stock reservation committed, `PaymentSucceededEvent`.
8. Razorpay also sends `payment.captured` to `/payments/webhook`. Signature checked, event id stored, ignored if already processed.

## Why the gateway call is outside the transaction

```java
public PaymentResponse createPayment(Long customerId, Long orderId) {
  PendingPayment pending = transactionTemplate.execute(s -> prepare(customerId, orderId));
  if (pending.existing() != null) return pending.existing();
  String gatewayOrderId = gateway.createOrder(pending.orderNumber(), pending.amountPaise(), "INR");
  return transactionTemplate.execute(s -> {
    Order order = orderService.require(orderId);
    Payment payment = paymentRepository.save(
        new Payment(order, gatewayOrderId, order.getTotalAmount(), "INR"));
    return toResponse(payment);
  });
}
```

A slow HTTP call inside `@Transactional` would hold a DB connection (and any locks) for seconds. `TransactionTemplate` keeps two short transactions around the network call.

## Signature verification

```java
public static boolean matches(String payload, String signature, String secret) {
  byte[] expected = hmacSha256Hex(payload, secret).getBytes(US_ASCII);
  byte[] actual = signature.trim().toLowerCase(Locale.ROOT).getBytes(US_ASCII);
  return MessageDigest.isEqual(expected, actual);   // constant time
}
// Checkout: payload = razorpayOrderId + "|" + razorpayPaymentId, secret = key secret
// Webhook : payload = raw request body,                         secret = webhook secret
```

`MessageDigest.isEqual` takes the same time whether the first or the last byte differs, so an attacker cannot learn the signature byte by byte from response times.

## Webhooks, exactly once

```java
@Transactional
public void handleWebhook(String payload, String signature, String eventId) {
  if (!gateway.isWebhookSignatureValid(payload, signature)) {
    throw new PaymentException(ErrorCode.INVALID_WEBHOOK_SIGNATURE, "Invalid webhook signature");
  }
  JsonNode root = parse(payload);
  String type = root.path("event").asText("");
  String id = eventId == null || eventId.isBlank() ? deriveEventId(root, type) : eventId;
  if (webhookEventRepository.existsByEventId(id)) return;          // duplicate
  webhookEventRepository.save(new PaymentWebhookEvent(id, type, payload, clock.instant()));
  switch (type) {
    case "payment.captured" -> onCaptured(...);   // only if payment still CREATED
    case "payment.failed"   -> onFailed(...);
    case "refund.processed" -> onRefunded(...);
    default -> log.info("Stored webhook {} of unhandled type {}", id, type);
  }
}
```

Two independent guards: the unique `event_id`, and state checks (`filter(p -> p.getStatus() == CREATED)`). Verify and webhook can arrive in any order and the result is the same.

## Payment statuses

```text
CREATED -> SUCCESS -> REFUND_PENDING -> REFUNDED
   \-> FAILED
```

## Refunds

Cancelling a paid order publishes `OrderCancelledEvent(refundRequired = true)`. After commit, `RefundListener` calls Razorpay refund for the full amount and sets REFUND_PENDING. The `refund.processed` webhook sets REFUNDED and moves the order to REFUNDED. If Razorpay fails, the payment stays REFUND_PENDING and an admin retries with `POST /admin/payments/orders/{orderId}/refund`.

## Interview corner

<details><summary>What if the user pays but closes the browser before /verify?</summary>

The `payment.captured` webhook still arrives and marks the payment SUCCESS. If it never arrived, the order would expire after 15 minutes; in production I would add a reconciliation job that asks Razorpay for the status of CREATED payments before expiring them.
</details>

<details><summary>How do you stop someone paying ₹1 for a ₹500 order?</summary>

The client never sends an amount. The Razorpay order is created by the server with `order.getTotalAmount()` in paise, and the signature binds the payment to that Razorpay order id.
</details>

<details><summary>Why `noRollbackFor = PaymentException.class` on verify?</summary>

A bad signature marks the payment FAILED and the order PAYMENT_FAILED, then throws. Without noRollbackFor the exception would roll back those status changes and the stock would stay reserved.
</details>

## Quick revision

- Server computes amount; gateway call outside DB transaction (TransactionTemplate).
- HMAC-SHA256 with constant-time compare for Checkout and webhooks.
- Webhook dedupe by unique event_id plus state checks.
- Cancel paid order: async refund, REFUND_PENDING, then REFUNDED by webhook; admin retry.
