# API Reference

> Every endpoint under `/api/v1`, who can call it, and the conventions all of them share.

## In one line

About 80 REST endpoints split into public, customer, vendor and admin (`/manage/**` for staff, `/admin/**` for admins only), documented live in Swagger.

## Conventions

| Topic | Rule |
| --- | --- |
| Auth | `Authorization: Bearer <access token>`; refresh token only in the `zepto_refresh` HttpOnly cookie |
| Money | JSON numbers in rupees with 2 decimals, e.g. `449.00` |
| Time | ISO-8601 UTC instants |
| Paging | `page` (0-based), `size` (max 100), `sort=field,asc`; response `{content, page, size, totalElements, totalPages, first, last}` |
| Success body | `{ "success": true, "message": "Order placed successfully", "data": { ... } }` (`ApiResponse<T>` record) |
| Errors | RFC 9457 problem with `errorCode` and `traceId` |
| Idempotency | `POST /orders` accepts `Idempotency-Key` (max 100 chars) |
| Tracing | Every response has `X-Request-Id` |
| Rate limits | 429 with `Retry-After` and `X-RateLimit-Remaining` on limited routes |

## Public

| Method | Path | What |
| --- | --- | --- |
| POST | `/auth/register` | Register a customer |
| POST | `/auth/login` | Log in, returns access token and sets refresh cookie |
| POST | `/auth/refresh` | New access token from the cookie (rotates it) |
| POST | `/auth/logout` | Revoke the refresh token family |
| POST | `/auth/forgot-password` | Email a 6 digit OTP |
| POST | `/auth/reset-password` | Reset with email + OTP + new password |
| POST | `/vendors/register` | Apply as a vendor |
| GET | `/categories`, `/categories/{id}` | Catalogue (cached) |
| GET | `/products`, `/products/{id}` | Search with filters and paging; product by id (cached) |
| POST | `/payments/webhook` | Razorpay webhook (signature checked) |

## Customer (`USER`)

| Method | Path | What |
| --- | --- | --- |
| GET, PUT | `/users/me`, `/users/me/password` | Profile, change password |
| CRUD | `/addresses`, `PUT /addresses/{id}/default` | Delivery addresses |
| GET, DELETE | `/cart` | Get or empty cart |
| POST, PUT, DELETE | `/cart/items`, `/cart/items/{productId}` | Add, change quantity, remove |
| POST, DELETE | `/cart/coupon` | Apply or remove a coupon |
| GET | `/coupons` | Available coupons |
| POST | `/orders` | Place order (Idempotency-Key) |
| GET | `/orders`, `/orders/{id}` | My orders |
| POST | `/orders/{id}/cancel` | Cancel (refund if paid) |
| GET | `/orders/{id}/tracking` | Delivery timeline |
| GET | `/orders/{id}/events` | Live status stream (SSE) |
| POST | `/payments` | Start payment, returns Razorpay order id + key id |
| POST | `/payments/verify` | Verify Checkout signature |
| GET | `/payments/orders/{orderId}` | Payment of my order |

## Vendor and admin (`/manage`)

| Method | Path | What |
| --- | --- | --- |
| CRUD | `/manage/products` | Own products (admin: all) |
| POST, DELETE | `/manage/products/{id}/images` | Upload (JPEG, PNG, WebP, magic bytes checked) |
| GET, PUT | `/manage/inventory`, `/manage/inventory/products/{id}` | Stock |
| GET, PUT | `/manage/orders`, `/manage/orders/{id}/status` | Orders with my products; vendor may move to CONFIRMED or PACKED |
| GET | `/vendors/me/analytics/overview`, `/sales`, `/top-products` | My sales |

## Admin only (`/admin`)

Users (search, enable/disable), vendors (approve, reject, suspend, delete), categories, coupons, payments (list, retry refund), delivery partners and assignment, analytics (overview, daily sales, top products).

## Delivery partner

| Method | Path | What |
| --- | --- | --- |
| GET | `/deliveries/me` | My deliveries |
| PUT | `/deliveries/me/{id}/status` | Mark PICKED_UP or DELIVERED |

## Try it with curl

```bash
# login, keep the refresh cookie in a jar
curl -c jar.txt -H 'Content-Type: application/json' \
  -d '{"email":"user@example.com","password":"Secret@123"}' \
  http://localhost:3000/api/v1/auth/login

# place an order safely (same key = same order)
curl -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: 7c0e2a51-checkout-1' \
  -d '{"addressId":12,"couponCode":"WELCOME50"}' \
  http://localhost:3000/api/v1/orders

# follow live status
curl -N -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/v1/orders/42/events
```

With payload encryption on, JSON bodies must be wrapped as `{"payload":"<base64 AES-GCM>"}`; turn it off locally with `PAYLOAD_ENCRYPTION_ENABLED=false` to use plain curl.

## Interview corner

<details><summary>How did you version the API?</summary>

URI versioning with `/api/v1`. It is explicit, easy to route in nginx, and visible in logs. A breaking change would ship as `/api/v2` alongside v1 until clients move.
</details>

<details><summary>Why return 404 instead of 403 for someone else's order?</summary>

403 confirms the order exists, which lets an attacker enumerate ids. 404 reveals nothing. Ownership is checked in the service with queries like `findByIdAndUserId`.
</details>

## Quick revision

- `/api/v1`, public + customer + `/manage` (vendor, admin) + `/admin` + rider routes.
- Paging capped at 100, problem details with `errorCode`, `X-Request-Id` everywhere.
- `Idempotency-Key` on orders; SSE at `/orders/{id}/events`; webhook is public but signed.
