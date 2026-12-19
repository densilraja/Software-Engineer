# Backend Flows: The Customer Journey

> One order, start to finish, and which backend flow handles each step. Each step has its own page in this folder.

## In one line

Login, browse, add to cart, apply coupon, place order (stock reserved), pay (reservation becomes a sale), staff confirm and pack, rider picks up and delivers, the customer watches it live.

## The journey

| # | What the user does | Endpoint | Page |
| --- | --- | --- | --- |
| 1 | Logs in | `POST /auth/login` | Login, JWT and refresh tokens |
| 2 | Forgot password | `POST /auth/forgot-password`, `/reset-password` | Password reset with OTP |
| 3 | Adds items, applies `WELCOME50` | `POST /cart/items`, `POST /cart/coupon` | Cart and coupons |
| 4 | Taps "Place order" | `POST /orders` + `Idempotency-Key` | Order placement |
| 5 | (Two people want the last unit) | inside step 4 | Stock locking |
| 6 | Pays in Razorpay Checkout | `POST /payments`, `/payments/verify`, webhook | Razorpay payment |
| 7 | Vendor confirms and packs | `PUT /manage/orders/{id}/status` | Order status machine |
| 8 | Admin assigns a rider, rider delivers | `/admin/deliveries`, `/deliveries/me/{id}/status` | Delivery and live tracking |
| 9 | Gets emails at each step | after-commit listeners | Events and notifications |
| 10 | A shop owner wants to sell | `POST /vendors/register`, admin approve | Vendor onboarding |

## The order statuses you will see

```text
PENDING_PAYMENT -> PAYMENT_SUCCESS -> CONFIRMED -> PACKED -> OUT_FOR_DELIVERY -> DELIVERED
       |                 |               |           |
       v                 v               v           v
 PAYMENT_FAILED      CANCELLED  ------------------> REFUNDED (after Razorpay refund)
 (or expired after 15 min)
```

## Things that run on their own

| Job | Every | Does |
| --- | --- | --- |
| `OrderExpiryJob` | 1 minute | Unpaid orders past `payment_due_at` become PAYMENT_FAILED, stock and coupon released |
| `OutboxRelayJob` | 5 seconds | Delivers pending outbox events with retries (max 5 attempts) |
| `RefreshTokenServiceImpl.purgeExpired` | hourly cron `0 17 * * * *` | Deletes refresh tokens expired for over a day |

## Interview corner

<details><summary>Walk me through what happens when a user clicks "Place order".</summary>

The SPA sends `POST /orders` with an address id and an `Idempotency-Key`. The rate limiter allows 10 per minute per IP, the JWT filter identifies the user. In one transaction the service checks the key was not used, loads the cart, checks every product is still purchasable, locks the inventory rows in product-id order and reserves stock, creates the order with price snapshots and a 15 minute payment deadline, redeems the coupon under a row lock, computes totals on the server, clears the cart, records the idempotency key and publishes an `OrderPlacedEvent`. After commit, an async listener sends the email. The response is 201 with the order, status PENDING_PAYMENT.
</details>

## Quick revision

- Journey: login, cart, coupon, place order (reserve), pay (commit), confirm, pack, assign, pick up, deliver.
- Unpaid orders expire after 15 minutes; a job runs every minute.
- Every status change publishes an event: emails and live SSE updates react to it.
