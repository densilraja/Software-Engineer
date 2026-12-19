# Code Structure: Package by Feature

> The backend is split by business feature, not by technical layer, and every feature follows the same internal shape.

## In one line

`com.zepto.order` holds everything about orders (controller, service, entity, repository, DTOs, mapper, events), so a change to orders stays in one folder.

## The packages

| Package | Responsibility |
| --- | --- |
| `auth` | Register, login, refresh, logout, refresh-token store with rotation and reuse detection, password reset OTP |
| `user` | Profile, change password, admin search and enable/disable |
| `vendor` | Vendor applications and the admin approval workflow |
| `category`, `product`, `productimage` | Catalogue, search specifications, image upload to local disk or S3 |
| `inventory` | Stock, reservations with pessimistic locks, low-stock status |
| `cart`, `coupon` | Cart, coupon evaluation and redemption limits |
| `order` | Order placement (idempotent), status machine, expiry job, SSE stream |
| `payment` | Razorpay orders, signature verification, webhooks, refunds |
| `delivery` | Delivery partners, assignment, tracking timeline |
| `notification` | Email templates and SMS port, sent after commit |
| `analytics` | Sales summaries and top products for admins and vendors |
| `security` | JWT filter, `@CurrentUser`, rate limiting, headers |
| `common` | Base entity, error codes, problem details, logging, money, cache, outbox, idempotency, crypto |
| `config` | Clock, OpenAPI, async, scheduling, admin bootstrap |

## Inside one feature

```text
order/
  controller/   OrderController, StaffOrderController     (HTTP only)
  dto/          PlaceOrderRequest, OrderResponse ...       (Java records)
  entity/       Order, OrderItem, OrderStatus              (JPA)
  event/        OrderPlacedEvent, OrderCancelledEvent ...  (records)
  mapper/       OrderMapper                                 (MapStruct)
  repository/   OrderRepository                             (Spring Data)
  service/      OrderService (interface) + impl/OrderServiceImpl, OrderExpiryJob
  stream/       SSE controller, listener, emitter registry
```

## The rules

1. **Controllers are thin.** Bean Validation on the request, `@PreAuthorize` for the role, then exactly one service call.
2. **Entities never leave the service layer.** MapStruct maps them to `record` DTOs. No lazy-loading surprises in JSON.
3. **Features talk through service interfaces or events**, never another feature's repository. `OrderServiceImpl` calls `InventoryService.reserve()`, not `InventoryRepository`.
4. **Ownership checked in the service**, again, even after `@PreAuthorize`. Someone else's order returns 404, not 403, so ids cannot be probed.
5. **Money is `BigDecimal`** with scale 2 and `HALF_EVEN`. **Time is `Instant`** from an injected `Clock`, so tests can freeze time.
6. **Every error is an RFC 9457 problem** with a stable `errorCode`.
7. **Schema changes are Flyway migrations only.**

## A thin controller

```java
@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
@PreAuthorize(Roles.USER)
public class OrderController {
  private final OrderService orderService;

  @PostMapping
  public ResponseEntity<ApiResponse<OrderResponse>> place(
      @CurrentUser AuthenticatedUser user,
      @RequestHeader(name = IdempotencyService.HEADER, required = false)
          @Size(max = IdempotencyService.MAX_KEY_LENGTH) String idempotencyKey,
      @Valid @RequestBody PlaceOrderRequest request) {
    OrderResponse order = orderService.placeOrder(user.id(), request, idempotencyKey);
    return ResponseEntity.created(URI.create("/api/v1/orders/" + order.id()))
        .body(ApiResponse.ok("Order placed successfully", order));
  }
}
```

## The base entity

```java
@MappedSuperclass
@EntityListeners(AuditingEntityListener.class)
public abstract class BaseEntity {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @CreatedDate private Instant createdAt;
  @LastModifiedDate private Instant updatedAt;
  @CreatedBy private String createdBy;
  @LastModifiedBy private String updatedBy;
  @Version private long version;   // optimistic locking everywhere
}
```

Every table has audit columns and a `version` column, so two admins editing the same product cannot silently overwrite each other: the second save fails with an optimistic lock error.

## Interview corner

<details><summary>Package by feature vs package by layer?</summary>

By layer (`controllers/`, `services/`, `repositories/`) spreads one feature across the whole tree and invites any service to use any repository. By feature keeps related code together, lets you make classes package-private, and maps cleanly to future microservices. ADR 0003 records this decision.
</details>

<details><summary>Why an interface plus impl for every service?</summary>

Features depend on the interface, so tests can mock it and the implementation can change without touching callers. It also makes the boundary between features explicit: the interface is the public API of that feature.
</details>

<details><summary>Why inject a `Clock`?</summary>

Order expiry, token expiry, lockout and OTP validity all depend on "now". With `Clock.fixed(...)` in tests you can check that an order expires after exactly 15 minutes without sleeping.
</details>

## Quick revision

- 15 feature packages; each has controller, dto, entity, mapper, repository, service (+ impl).
- Thin controllers, records as DTOs, MapStruct, ownership checks in services, 404 for others' data.
- `BaseEntity`: audit columns plus `@Version` optimistic locking.
- `BigDecimal` money, injected `Clock`, Flyway-only schema.
