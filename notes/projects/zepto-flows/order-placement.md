# Order Placement (Idempotent Checkout)

> The most important method in the project: `OrderServiceImpl.placeOrder`, one transaction, many guarantees.

## In one line

Check the idempotency key, load cart and address, reserve stock under row locks, create the order with price snapshots, redeem the coupon, compute totals on the server, clear the cart, record the key, publish an event.

## The code

```java
@Transactional
public OrderResponse placeOrder(Long customerId, PlaceOrderRequest request, String idempotencyKey) {
  var previous = idempotencyService.findExisting(customerId, "PLACE_ORDER", idempotencyKey);
  if (previous.isPresent()) {
    return getMine(customerId, previous.get());            // replay: same order back
  }
  Cart cart = cartService.requireNonEmptyCart(customerId);
  Address address = addressService.requireOwned(customerId, request.addressId());
  List<StockLine> lines = cart.getItems().stream().map(OrderServiceImpl::toStockLine).toList();
  cart.getItems().forEach(i -> productService.requirePurchasable(i.getProduct().getId()));
  inventoryService.reserve(lines);                         // SELECT ... FOR UPDATE

  Order order = newOrder(cart.getUser(), address);         // ULID number, due in 15 min
  cart.getItems().forEach(item -> order.addItem(toOrderItem(item)));   // price snapshot
  BigDecimal subtotal = order.getItems().stream()
      .map(OrderItem::getTotalPrice).reduce(MoneyUtils.ZERO, BigDecimal::add);
  orderRepository.save(order);

  BigDecimal discount = MoneyUtils.ZERO;
  String couponCode = request.couponCode() != null ? request.couponCode() : cart.getCouponCode();
  if (couponCode != null && !couponCode.isBlank()) {
    var applied = couponService.redeem(couponCode, customerId, order.getId(), subtotal);
    discount = applied.discount();
    order.setCouponCode(applied.code());
  }
  order.applyTotals(MoneyUtils.normalize(subtotal), discount);
  cart.clear();
  idempotencyService.record(customerId, "PLACE_ORDER", idempotencyKey, order.getId());
  events.publishEvent(new OrderPlacedEvent(order.getId(), order.getOrderNumber(), customerId,
      user.getEmail(), user.getPhone(), order.getTotalAmount()));
  meterRegistry.counter("zepto.orders.placed").increment();
  return orderMapper.toResponse(order);
}
```

## Guarantee by guarantee

| Problem | How it is solved |
| --- | --- |
| Double click or network retry | `Idempotency-Key`; unique `(user_id, operation, key)`; replay returns the first order |
| Two buyers, one unit | Pessimistic lock on inventory rows, product-id order (no deadlock) |
| Client sends a fake price | Prices come from the product rows (`getEffectivePrice()`), never from the request |
| Price changes later | `order_items.price` and `product_name` are copied at order time |
| Coupon over-use | Coupon row locked during redeem |
| Address changes later | Address text and GPS copied into the order |
| Anything fails midway | One transaction: stock, order, coupon, key all roll back together |
| Email fails | Sent after commit by an async listener; cannot roll back the order |
| User never pays | `payment_due_at = now + 15 min`; expiry job releases stock |

## Why `inventoryService.reserve` uses `Propagation.MANDATORY`

It must never run outside a transaction, because a lock without a surrounding transaction is released immediately. MANDATORY throws if there is no active transaction, catching the mistake in tests.

## What happens on a duplicate key with a different body?

Today the key simply maps to the first order: any repeat with that key returns order 42, whatever the body says. The error code `IDEMPOTENCY_KEY_REUSED` (409) exists in `ErrorCode` for the stricter version: store a hash of the request body next to the key and reject a repeat whose hash differs. That is a good "what would you improve" answer. The frontend generates a fresh UUID per checkout attempt, so in practice a key is only reused by real retries.

## Interview corner

<details><summary>Two requests with the same Idempotency-Key arrive at the exact same time. Both see "no record". What happens?</summary>

Both run the checkout, but both try to insert `(user_id, PLACE_ORDER, key)` into `idempotency_records`, which has a unique constraint. The second insert fails, so its whole transaction (stock reservation, order, coupon) rolls back and `GlobalExceptionHandler` maps the `DataIntegrityViolationException` to 409. The client retries and gets the first order. Correctness comes from the unique key, not from the read check.
</details>

<details><summary>Why reserve stock at order time and not at payment time?</summary>

If we only checked at payment time, two customers could both reach the payment screen for the last unit and one would pay for something we cannot deliver. Reserving at order time guarantees that whoever reaches payment has the item; the 15 minute expiry stops abandoned orders from holding stock forever.
</details>

<details><summary>How long are the locks held?</summary>

Only for the placement transaction, a few milliseconds of SQL. The Razorpay call happens later in a separate request, so no lock is held while waiting for a network call.
</details>

## Quick revision

- One `@Transactional` method; replay by idempotency key first.
- Reserve under locks, snapshot prices and address, server-side totals, coupon under lock.
- Clear cart, record key, publish event; email after commit.
- 15 minute payment deadline; duplicate concurrent keys lose on the unique constraint.
