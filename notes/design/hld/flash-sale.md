# Design: Flash Sale

> **Level:** Advanced · 1,000 phones at ₹9,999, 200,000 people pressing Buy at 12:00:00.

## In one line

Keep the hot stock counter in Redis and decrement it atomically, admit buyers through a queue or token gate, create orders asynchronously, hold the item for a few minutes until payment, and release stock on timeout.

## Real-life analogy

A shop that hands out 1,000 numbered tokens at the door. Without a token you can't enter; with a token you have ten minutes at the counter to pay.

## Why it exists

Doing `SELECT stock ... UPDATE stock` in the main database for 200,000 requests in one second causes lock contention, timeouts and overselling. Most requests will fail anyway; failing them fast and cheaply is the goal.

## How it works

- Before the sale: stock loaded into Redis `sale:42:stock = 1000`; static pages and images on CDN; servers pre-scaled.
- Gate: CDN and API gateway rate limit per user and per IP; bot checks; a waiting room can let users in batches.
- Reserve: a Lua script checks the per-user limit and does `DECR stock`; if the result is negative, it increments back and returns SOLD_OUT. It is atomic in Redis.
- Order: a successful reserve publishes `ReserveSucceeded` to Kafka; the order service creates an order with status PENDING_PAYMENT and a 10 minute hold.
- Payment: on success the order is CONFIRMED and the DB stock is decremented (idempotent by order id). On timeout a scheduler cancels the order and increments Redis stock back.
- Results: the client polls `/sale/42/status` or gets a push.

## Small example

At 12:00:00.300 Ravi's request reaches Redis; stock goes 13 to 12. He gets a token, pays in 2 minutes, order confirmed. Priya arrives at 12:00:01.1, stock is 0, she sees "Sold out" in 30 ms without touching the database.

## Hands-on: more code and commands

```lua
-- KEYS[1]=stock key, KEYS[2]=buyers set, ARGV[1]=userId
if redis.call('SISMEMBER', KEYS[2], ARGV[1]) == 1 then return -2 end  -- one per user
local left = redis.call('DECR', KEYS[1])
if left < 0 then
  redis.call('INCR', KEYS[1])
  return -1                                                            -- sold out
end
redis.call('SADD', KEYS[2], ARGV[1])
return left
```

```java
Long left = redis.execute(reserveScript, List.of("sale:42:stock", "sale:42:buyers"), userId);
if (left == -1) return SaleResult.soldOut();
if (left == -2) return SaleResult.alreadyBought();
kafka.send("sale-reservations", new ReserveSucceeded(42L, userId));
return SaleResult.reserved(Duration.ofMinutes(10));
```

## Real project use

- Festival sales, concert tickets, limited sneaker drops.
- The same pattern protects coupon codes with limited redemptions.

## Common mistakes

- Using the main database row as the hot counter.
- Check-then-decrement in two calls (race, oversell).
- Creating the order synchronously in the request.
- Never releasing unpaid holds, so stock looks sold out while phones are unsold.

## Interview corner

<details><summary>How do you prevent overselling?</summary>

An atomic decrement in one place (Redis Lua script or a single-row conditional UPDATE). Anything that reads and then writes separately can oversell.
</details>

<details><summary>What if Redis crashes mid-sale?</summary>

Use Redis with replication and AOF; also reconcile against confirmed orders in the database after the sale. The DB stays the source of truth for confirmed sales.
</details>

## Quick revision

- Pre-load stock to Redis, CDN, pre-scale.
- Rate limit and gate, atomic Lua reserve, async order via Kafka.
- 10 minute hold, release on timeout, reconcile with DB.
