# Database Schema and ER Diagram

> The full MySQL schema of the Zepto clone: tables, relationships, constraints, indexes, and how Flyway evolved it from V1 to V7.

## In one line

About 20 InnoDB tables. Orders snapshot prices and addresses, inventory keeps total and reserved separately, and every table has audit columns plus a `version` for optimistic locking.

## ER diagram

```text
users 1---1 vendors            users 1---1 delivery_partners
users 1---* addresses          users 1---1 cart 1---* cart_items *---1 products
users 1---* orders 1---* order_items *---1 products
users 1---* refresh_tokens     users 1---* password_reset_otps
users 1---* idempotency_records
categories 1---* products 1---* product_images
products 1---1 inventory
vendors 1---* products
orders 1---1 payments          payment_webhook_events (standalone, unique event_id)
orders 1---1 deliveries 1---* delivery_tracking   deliveries *---1 delivery_partners
coupons 1---* coupon_redemptions *---1 orders (unique order_id)
outbox_events (standalone)
```

## Tables

| Table | Key columns | Notes |
| --- | --- | --- |
| `users` | email (unique), phone (unique), password (BCrypt), role, enabled, failed_login_attempts, locked_until | One table for all roles |
| `vendors` | user_id, shop_name, gst_number, pan_number, business_type, status, rejection_reason, approved_by | PENDING, APPROVED, REJECTED, SUSPENDED |
| `categories` | name, description, deleted_at | soft delete |
| `products` | name, description, price, discount_price, brand, unit, active, category_id, vendor_id, deleted_at | FULLTEXT(name, description) |
| `product_images` | product_id, storage_key (unique), url, content_type, size_bytes, sort_order | up to 8 per product |
| `inventory` | product_id, total_quantity, reserved_quantity, low_stock_threshold, warehouse, status | available = total - reserved |
| `cart`, `cart_items` | user_id; cart_id + product_id unique, quantity | one line per product |
| `addresses` | user_id, full_name, phone_number, house_number, street, landmark, city, state, pincode, address_type, default_address, latitude, longitude | GPS added in V5 |
| `coupons` | code, discount_type, discount_value, minimum_order_amount, maximum_discount, expires_at, per_user_limit, total_usage_limit, times_used | locked on redeem |
| `coupon_redemptions` | coupon_id, user_id, order_id (unique), discount_amount | enforces per-user limit |
| `orders` | order_number (unique ULID), user_id, status, subtotal, discount_amount, total_amount, coupon_code, recipient_name, delivery_address, contact_number, delivery_latitude, delivery_longitude, payment_due_at, cancelled_at, delivered_at | snapshot of address and totals |
| `order_items` | order_id, product_id, product_name, vendor_id, quantity, price, total_price | snapshot of name and price |
| `idempotency_records` | user_id + operation + idempotency_key unique, resource_id | replays return the same order |
| `payments` | order_id, razorpay_order_id, razorpay_payment_id, razorpay_signature, amount, currency, status, method, refund_id, paid_at | CREATED, SUCCESS, FAILED, REFUND_PENDING, REFUNDED |
| `payment_webhook_events` | event_id (unique), event_type, payload, received_at | de-duplicates webhooks |
| `refresh_tokens` | user_id, token_hash (unique SHA-256), family_id, expires_at, revoked_at | rotation families |
| `password_reset_otps` | user_id, otp_hash, expires_at, attempts, used_at | 10 min, 5 attempts |
| `delivery_partners`, `deliveries`, `delivery_tracking` | partner per user; one delivery per order; timeline rows | ASSIGNED, PICKED_UP, DELIVERED, CANCELLED |
| `outbox_events` | aggregate_type, aggregate_id, event_type, payload, status, attempts, next_attempt_at | relay polls by (status, next_attempt_at) |

Every table that extends `BaseEntity` also has `created_at`, `updated_at`, `created_by`, `updated_by` and `version`.

## Important constraints

```sql
-- One cart line per product
ALTER TABLE cart_items ADD CONSTRAINT uk_cart_items_cart_product UNIQUE (cart_id, product_id);

-- A key can be used once per user and operation
CONSTRAINT uk_idempotency_user_operation_key UNIQUE (user_id, operation, idempotency_key)

-- A webhook event is processed once
CONSTRAINT uk_payment_webhook_events_event UNIQUE (event_id)

-- A coupon is redeemed at most once per order
CONSTRAINT uk_coupon_redemptions_order UNIQUE (order_id)

-- Coordinates must be real
CHECK (latitude IS NULL OR (latitude >= -90 AND latitude <= 90))
```

V4 added an index on every foreign key and every hot query, plus `CHECK` constraints such as non-negative stock (after repairing bad rows first).

## Inventory: why two quantity columns

```text
total_quantity    = units physically in the warehouse
reserved_quantity = units held by orders waiting for payment
available         = total - reserved

place order   : reserved += q              (after checking available >= q)
payment ok    : reserved -= q, total -= q  (sale is final)
payment fails : reserved -= q              (units go back on sale)
paid + cancel : total += q                 (restock)
```

## Why orders copy data (snapshots)

`order_items` stores `product_name` and `price`, and `orders` stores the address text and coordinates. If a vendor renames a product or raises the price tomorrow, last week's invoice must not change. This is deliberate denormalisation.

## Flyway history

| Version | What |
| --- | --- |
| V1 | Baseline: the schema the original prototype had |
| V2 | Audit and version columns, status renames, merged duplicate cart lines, old delivery table kept as `legacy_delivery` |
| V3 | refresh_tokens, idempotency_records, product_images, coupon_redemptions, payment_webhook_events, delivery tables |
| V4 | Indexes for every FK and hot query, unique keys, CHECK constraints |
| V5 | Latitude and longitude on addresses and orders |
| V6 | password_reset_otps |
| V7 | outbox_events and FULLTEXT index on products |

Rule: never edit a released migration. Add a new `V8__...sql`. Destructive changes (drop column) go in a later migration after the code stops using them.

## Interview corner

<details><summary>Why store `reserved_quantity` instead of just decrementing stock?</summary>

Because an order is not final until it is paid. If we decremented immediately and the user never paid, we would need to add stock back and could oversell or undersell in between. Reserved stock is invisible to other buyers but returns automatically when the order expires.
</details>

<details><summary>Why a numeric id and a separate `order_number`?</summary>

The numeric id is a fast clustered primary key for joins. The public `ZPT-yyyyMMdd-<ULID>` number is unique across instances without coordination, sorts by time, and does not reveal sales volume the way `/orders/1042` would.
</details>

<details><summary>How do you avoid duplicate webhook processing at the database level?</summary>

`payment_webhook_events.event_id` is unique. The service checks it first, and even if two deliveries race, the second insert fails on the unique key and its transaction rolls back.
</details>

## Quick revision

- ~20 tables; snapshots in orders; inventory has total + reserved.
- Uniques: cart line, idempotency key, webhook event id, coupon per order, token hash.
- Every table: audit columns + `version`; soft delete on products, categories, vendors.
- Flyway V1 to V7; never edit old migrations.
