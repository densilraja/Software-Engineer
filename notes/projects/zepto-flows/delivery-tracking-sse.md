# Delivery Assignment and Live Tracking (SSE)

> How a packed order gets a rider, how the rider's updates move the order, and how the customer sees it live without refreshing.

## In one line

Admin assigns a PACKED order to an available rider; the rider marks PICKED_UP and DELIVERED, which moves the order; every status change is pushed to the customer's open page over Server-Sent Events.

## Assignment rules

```java
public DeliveryResponse assign(AssignDeliveryRequest request) {
  Order order = orderRepository.findById(request.orderId()).orElseThrow(...);
  if (order.getStatus() != OrderStatus.PACKED) {
    throw new InvalidStateTransitionException("Only packed orders can be assigned");
  }
  if (deliveryRepository.findByOrderId(order.getId()).isPresent()) {
    throw new ResourceAlreadyExistsException("Order already has a delivery");
  }
  DeliveryPartner partner = partnerRepository.findById(request.partnerId()).orElseThrow(...);
  if (!partner.isAvailable() || !partner.getUser().isEnabled()) {
    throw new BusinessException(ErrorCode.BUSINESS_RULE_VIOLATION, "Delivery partner is not available");
  }
  partner.setAvailable(false);                       // one delivery at a time
  return deliveryMapper.toResponse(deliveryRepository.save(new Delivery(order, partner, now)));
}
```

`deliveries.order_id` is unique, so even a race cannot create two deliveries for one order.

## Rider updates

| Rider marks | Delivery status | Order status | Side effect |
| --- | --- | --- | --- |
| PICKED_UP | PICKED_UP | OUT_FOR_DELIVERY | tracking row "Picked up, on the way" |
| DELIVERED | DELIVERED | DELIVERED | rider available again |

Each change adds a `delivery_tracking` row, which `GET /orders/{id}/tracking` returns as a timeline. A rider can only update their own deliveries (`findByIdAndPartnerId`).

## Live updates with SSE

```java
@GetMapping(value = "/{orderId}/events", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
public SseEmitter streamOrderEvents(@CurrentUser AuthenticatedUser user, @PathVariable Long orderId) {
  OrderResponse order = orderService.getMine(user.id(), orderId);   // ownership check
  return streamService.subscribe(order.id(), order.orderNumber(), order.status().name());
}
```

```java
private final Map<Long, List<SseEmitter>> subscribers = new ConcurrentHashMap<>();

public SseEmitter subscribe(Long orderId, String orderNumber, String status) {
  SseEmitter emitter = new SseEmitter(Duration.ofMinutes(30).toMillis());
  subscribers.computeIfAbsent(orderId, id -> new CopyOnWriteArrayList<>()).add(emitter);
  Runnable cleanup = () -> removeEmitter(orderId, emitter);
  emitter.onCompletion(cleanup);
  emitter.onTimeout(cleanup);
  emitter.onError(ex -> cleanup.run());
  sendToEmitter(orderId, emitter, new OrderStreamEvent(orderId, orderNumber, "connected", status, ...));
  return emitter;
}
```

`OrderStreamListener` listens to `OrderStatusChangedEvent` and `PaymentSucceededEvent` with `@Async @TransactionalEventListener` and calls `publish`, which sends to every open emitter for that order. Broken connections are removed on the first failed send.

## Why SSE and not WebSockets

| | SSE | WebSocket |
| --- | --- | --- |
| Direction | server to client only | both ways |
| Protocol | plain HTTP, works through nginx and proxies | upgrade handshake |
| Reconnect | built into `EventSource` | write it yourself |
| Fit here | status updates only go one way | overkill |

## Interview corner

<details><summary>What breaks with two backend instances?</summary>

Emitters live in one JVM's memory. If the customer's SSE connection is on instance A but the rider's update is processed on B, A never hears about it. Fix: publish status events to Redis pub/sub (or Kafka) and have every instance subscribe and push to its own local emitters. Sticky sessions are a weaker alternative.
</details>

<details><summary>Does each SSE connection hold a thread?</summary>

No. `SseEmitter` uses async servlet support; the request thread returns to the pool and the connection is kept open by the container. It still holds a socket, which is why emitters time out after 30 minutes and are removed on errors.
</details>

## Quick revision

- Assign only PACKED orders to available, enabled riders; one delivery per order.
- PICKED_UP moves order to OUT_FOR_DELIVERY; DELIVERED finishes it and frees the rider.
- SSE: ConcurrentHashMap of order id to CopyOnWriteArrayList of emitters, 30 min timeout.
- Multi-instance needs Redis pub/sub fan-out.
