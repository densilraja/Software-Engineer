# Domain Events, Async Emails and Retries

> Side effects such as emails, refunds and live updates never run inside the business transaction. They react to events after the commit.

## In one line

Services publish small event records; `@Async @TransactionalEventListener` methods run them on a separate thread pool only if the transaction committed.

## The events

| Event | Published by | Reacted to by |
| --- | --- | --- |
| `OrderPlacedEvent` | order placement | order placed email |
| `OrderStatusChangedEvent` | every transition | status email, SSE push |
| `OrderCancelledEvent(refundRequired)` | cancel | `RefundListener` (Razorpay refund) |
| `PaymentSucceededEvent` | payment success | payment email, SSE push |
| `VendorStatusChangedEvent` | approve, reject, suspend | vendor emails |
| `PasswordResetOtpEvent` | forgot password | OTP email |

## A listener

```java
@Component
@RequiredArgsConstructor
public class NotificationListener {
  private final NotificationService notificationService;

  @Async
  @TransactionalEventListener          // default phase AFTER_COMMIT
  public void on(OrderPlacedEvent event) {
    notificationService.orderPlaced(event);
  }

  @Async
  @TransactionalEventListener
  public void on(PaymentSucceededEvent event) {
    notificationService.paymentSucceeded(event);
  }
}
```

Why both annotations:

- `@TransactionalEventListener`: if the order rolls back, no email about a non-existent order.
- `@Async`: the HTTP response does not wait for SMTP, and an SMTP failure cannot affect the order.

## The async pool keeps the trace id

`AsyncConfig` builds the executor with thread prefix `zepto-async-` and a task decorator that copies the MDC (traceId, userId) to the worker thread, so the email log lines still carry the request's trace id.

## Emails

- HTML and text templates per mail in `resources/templates/email/` (order placed, status changed, payment successful, OTP, vendor approved, rejected, suspended), sharing a base layout.
- `SmtpEmailSender` sends via Spring Mail with `@Retryable(maxAttempts = 3, backoff = @Backoff(delay = 500, multiplier = 2))`: tries at 0, 0.5 s and 1.5 s. Final failures count `zepto.notifications.email.failures`.
- SMS is a port (`SmsSender`) with a logging implementation, ready for a real provider.

## The outbox (at-least-once)

After-commit listeners are simple but an event can be lost if the JVM dies between commit and send. The project also has a transactional outbox: an `outbox_events` table and `OutboxRelayJob` that polls every 5 seconds, calls the handler for each event type (`ORDER_REFUND_REQUESTED`, `PAYMENT_SUCCEEDED_EMAIL`) and retries up to 5 times before DEAD_LETTER. See the Outbox page in the Reliability folder.

## Interview corner

<details><summary>What is the difference between `@EventListener` and `@TransactionalEventListener`?</summary>

`@EventListener` runs immediately when the event is published, inside the publisher's transaction. If the listener fails, it can roll back the business operation; if the business operation later rolls back, the side effect already happened. `@TransactionalEventListener` waits for a transaction phase, by default AFTER_COMMIT.
</details>

<details><summary>Inside an AFTER_COMMIT listener, can you write to the database?</summary>

Not in the original transaction, it is already committed. You need `@Transactional(propagation = REQUIRES_NEW)` on what you call, or run it `@Async` so it gets a fresh transaction on another thread, which is what this project does.
</details>

## Quick revision

- Events are records; publishers do not know who listens.
- `@Async @TransactionalEventListener`: only after commit, on a separate pool, MDC copied.
- Emails from templates, SMTP with retry, failure metric; SMS port.
- Outbox for at-least-once delivery when losing an event is not acceptable.
