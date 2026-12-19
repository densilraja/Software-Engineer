# Idempotency Keys

> Networks fail after the server has done the work. Idempotency makes "try again" safe.

## In one line

The client sends a unique `Idempotency-Key` with `POST /orders`; the server stores `(user, operation, key) -> order id` in the same transaction as the order, and a repeat returns the stored order instead of creating a new one.

## The service

```java
@Service
@RequiredArgsConstructor
public class IdempotencyService {
  public static final String HEADER = "Idempotency-Key";

  @Transactional(readOnly = true, propagation = Propagation.SUPPORTS)
  public Optional<Long> findExisting(Long userId, String operation, String key) {
    if (key == null || key.isBlank()) return Optional.empty();
    return repository.findByUserIdAndOperationAndIdempotencyKey(userId, operation, key)
        .map(IdempotencyRecord::getResourceId);
  }

  @Transactional(propagation = Propagation.MANDATORY)
  public void record(Long userId, String operation, String key, Long resourceId) {
    if (key == null || key.isBlank()) return;
    repository.save(new IdempotencyRecord(key, userId, operation, resourceId));
  }
}
```

```sql
CREATE TABLE idempotency_records (
  user_id bigint NOT NULL,
  operation varchar(50) NOT NULL,
  idempotency_key varchar(100) NOT NULL,
  resource_id bigint NOT NULL,
  ...
  CONSTRAINT uk_idempotency_user_operation_key UNIQUE (user_id, operation, idempotency_key)
);
```

## Why `record` is MANDATORY

The key must be saved in the same transaction as the order. If the order commits but the key does not, a retry would create a second order. If the key commits but the order does not, a retry would point at nothing.

## Other idempotent spots in the project

| Where | Mechanism |
| --- | --- |
| `POST /payments` | If a payment already exists for the order, return it |
| `/payments/verify` | If already SUCCESS with the same payment id, return it |
| Razorpay webhooks | unique `event_id` + "only if still CREATED" checks |
| `markPaid`, `markPaymentFailed` | ignore orders no longer PENDING_PAYMENT |
| Refund webhook | ignore payments already REFUNDED |
| Advance delivery status | no-op if the order already has that status |
| Flyway | each version applied once |

## Choosing keys on the client

The SPA generates a UUID when the checkout screen opens and reuses it for retries of that one attempt. A new attempt (after changing the cart) gets a new key.

## Interview corner

<details><summary>Which HTTP methods are idempotent by definition?</summary>

GET, PUT, DELETE (and HEAD, OPTIONS) are idempotent: doing them twice leaves the same state. POST is not, which is why order creation needs an explicit key. PUT `/cart/items/7 {quantity: 3}` is naturally idempotent; POST `/cart/items` (add 1 more) is not.
</details>

<details><summary>How long do you keep keys?</summary>

They are small rows tied to a user. Stripe keeps keys 24 hours; a cleanup job deleting records older than a day or a week would be the production addition here.
</details>

## Quick revision

- `Idempotency-Key` header, unique (user, operation, key), saved in the order's transaction.
- Replay returns the same order; concurrent duplicates lose on the unique key.
- Payments, webhooks, status changes are also idempotent by state checks.
