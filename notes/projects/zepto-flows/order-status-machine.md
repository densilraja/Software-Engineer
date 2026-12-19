# Order Status Machine, Expiry and Cancellation

> Orders move through a fixed set of states, the enum itself enforces which moves are legal, and roles restrict who can make each move.

## In one line

`OrderStatus.nextStatuses()` lists the legal next states; `Order.transitionTo()` throws `INVALID_STATE_TRANSITION` for anything else; an expiry job fails unpaid orders after 15 minutes.

## The enum

```java
public Set<OrderStatus> nextStatuses() {
  return switch (this) {
    case PENDING_PAYMENT  -> EnumSet.of(PAYMENT_SUCCESS, PAYMENT_FAILED, CANCELLED);
    case PAYMENT_SUCCESS  -> EnumSet.of(CONFIRMED, CANCELLED);
    case CONFIRMED        -> EnumSet.of(PACKED, CANCELLED);
    case PACKED           -> EnumSet.of(OUT_FOR_DELIVERY, CANCELLED);
    case OUT_FOR_DELIVERY -> EnumSet.of(DELIVERED);
    case CANCELLED        -> EnumSet.of(REFUNDED);
    case PAYMENT_FAILED, DELIVERED, REFUNDED -> EnumSet.noneOf(OrderStatus.class);
  };
}
public boolean isPaid() { return this == PAYMENT_SUCCESS || this == CONFIRMED || this == PACKED; }
```

```java
public void transitionTo(OrderStatus next, Instant now) {
  if (!status.canTransitionTo(next)) {
    throw new InvalidStateTransitionException(
        "Order " + orderNumber + " cannot move from " + status + " to " + next);
  }
  status = next;
  if (next == CANCELLED) cancelledAt = now;
  else if (next == DELIVERED) deliveredAt = now;
}
```

The rule lives in the domain (entity + enum), not scattered in controllers. Concurrent changes are caught by the `@Version` column.

## Who may do what

| Actor | Allowed targets |
| --- | --- |
| Payment flow | PAYMENT_SUCCESS, PAYMENT_FAILED |
| Vendor | CONFIRMED, PACKED (only orders containing their products) |
| Admin | CONFIRMED, PACKED, OUT_FOR_DELIVERY, DELIVERED, CANCELLED |
| Rider (via delivery) | OUT_FOR_DELIVERY (picked up), DELIVERED |
| Customer | CANCELLED (own order, while still allowed) |
| Refund webhook | REFUNDED |

## Cancellation

```java
private void cancel(Order order, String reason) {
  OrderStatus previous = order.getStatus();
  boolean paid = previous.isPaid();
  order.cancel(reason, clock.instant());
  if (paid) inventoryService.restock(stockLines(order));   // sold units come back
  else      inventoryService.release(stockLines(order));   // reservation dropped
  couponService.releaseRedemption(order.getId());
  publishStatusChange(order, previous);
  events.publishEvent(new OrderCancelledEvent(order.getId(), paid));   // refund if paid
}
```

Once OUT_FOR_DELIVERY, cancel is not allowed: the enum has no CANCELLED from there.

## Expiry job

```java
@Scheduled(fixedDelayString = "${app.orders.expiry-interval:PT1M}")
public void expire() {
  try {
    orderService.expireUnpaidOrders();   // batches of 100 where payment_due_at < now
  } catch (OptimisticLockingFailureException ex) {
    log.info("Order expiry raced with another update; will retry on the next run");
  }
}
```

Each expired order goes through `markPaymentFailed`: release stock, release coupon, status PAYMENT_FAILED. If a payment arrives at the same moment, one of them loses on the version check and the job simply retries next minute; `markPaid` and `markPaymentFailed` both ignore orders that are no longer PENDING_PAYMENT.

## Interview corner

<details><summary>Why put transitions in an enum instead of if-else in the service?</summary>

One place defines the whole state machine, it is easy to unit test every pair, and any code path (vendor, admin, payment, delivery) is forced through the same check. Adding a state means the compiler forces you to handle it in the switch.
</details>

<details><summary>With two backend instances, does the expiry job run twice?</summary>

Yes, today both would run it. It is still safe because each order update is guarded by status checks and optimistic locking, so an order is only expired once. In production I would add ShedLock (a lock row in the DB) so only one instance runs the job.
</details>

## Quick revision

- Legal moves defined in `OrderStatus.nextStatuses()`; enforced in `Order.transitionTo()`.
- Roles restrict targets: vendor CONFIRMED/PACKED, admin more, rider pick up/deliver.
- Cancel: restock if paid, release if not, free coupon, refund event if paid.
- Expiry every minute, batch 100, safe under races via status checks + @Version.
