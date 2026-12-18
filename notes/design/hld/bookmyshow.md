# Design: BookMyShow (Ticket Booking)

> **Level:** Advanced · A full design of a movie and event ticket booking system: seat maps, temporary holds, preventing double booking, payments and flash-sale traffic.

## In one line

A ticket booking system lets many people look at the same seat map, briefly holds the seats one person picks, and turns that hold into a booking only after payment, so no seat is ever sold twice.

## Real-life analogy

A theatre box office with sticky notes. When you point at seats A7 and A8, the clerk puts your name on them with a sticky note that says "held until 7:10". Anyone else asking for A7 is told it's taken. If you pay, the note becomes a printed ticket. If you walk away, the note is thrown away at 7:10 and the seats are free again.

## Why it exists

- **Without it:** two people pay for the same seat, or seats stay locked forever because someone closed the app during payment.
- **With it:** holds expire on their own, the database makes double booking impossible, and payment problems are cleaned up automatically.
- **Why interviewers love it:** it is a clean test of concurrency control, distributed locks, idempotent payments and handling a huge spike when a big movie opens.

## How it works

Each numbered step below matches one move in the animation above.

**Happy path**

1. **User** → **API gateway** (`GET seat map`): The user opens a show. The seat map is read from the bookings DB plus active holds.
2. **API gateway** → **Catalog / search** (`show details`): Movie, theatre and show times come from a read-heavy catalog with caching.
3. **User** → **Booking service** (`hold A7, A8`): The user selects two seats.
4. **Booking service** → **Seat locks** (`SET NX seat:show:A7 EX 600`): Each seat is locked only if no one else holds it. The lock expires after 10 minutes by itself.
5. **Booking service** → **Payment gateway** (`create payment`): A payment order is created with an idempotency key tied to the hold.
6. **Payment gateway** → **Booking service** (`webhook: success`): The gateway confirms payment through a signed webhook.
7. **Booking service** → **Bookings DB** (`INSERT booking (unique show, seat)`): The booking is committed. A unique constraint on (show_id, seat_id) is the final guard against double booking.
8. **Booking service** → **Notifications** (`send ticket`): The ticket and QR code go out by email, SMS and app.

**Two users, same seat**

9. **User** → **Booking service** (`hold A7 (user 1)`): Two people click A7 within the same second.
10. **Booking service** → **Seat locks** (`SET NX → OK`): The first request wins the lock.
11. **Booking service** → **Seat locks** (`SET NX → nil (user 2)`): The second request fails the NX check and the user is asked to choose another seat. No one pays for a seat they can't get.

**Payment never finishes**

12. **Booking service** → **Payment gateway** (`payment pending`): The user closes the app during payment.
13. **Seat locks** (`TTL expires`): After 10 minutes the lock disappears and the seats become free again.
14. **Payment gateway** → **Booking service** (`late success webhook`): If money arrives after the hold expired and the seat was sold, the system refunds automatically. A reconciliation job catches anything missed.

## Small example

The final guard against double booking is a unique constraint in the database.

```sql
CREATE TABLE booked_seats (
  show_id    BIGINT NOT NULL,
  seat_id    VARCHAR(8) NOT NULL,
  booking_id BIGINT NOT NULL,
  PRIMARY KEY (show_id, seat_id)
);

INSERT INTO booked_seats VALUES (501, 'A7', 9001);   -- user 1
INSERT INTO booked_seats VALUES (501, 'A7', 9002);   -- user 2, same seat
```

**Expected output:**

```text
INSERT 0 1
ERROR:  duplicate key value violates unique constraint "booked_seats_pkey"
DETAIL:  Key (show_id, seat_id)=(501, A7) already exists.
```

## Hands-on: more code and commands

### 1. Requirements

**Functional**
- Browse movies and events by city, see theatres and show times.
- See the seat map with live availability for a show.
- Select seats, hold them for a few minutes, pay, and receive a ticket.
- Cancel and refund within the policy.

**Non-functional**
- No double booking, ever.
- Browsing is very read-heavy and can be slightly stale; booking must be strongly consistent.
- Survive flash sales (a big release or concert) with 50x normal traffic.

### 2. Estimates

```text
Cities: 1,000, screens: 10,000, ~5 shows/day each → 50,000 shows/day × ~200 seats = 10M seats/day
Bookings: ~1.5M tickets/day ≈ 20/s average, but a blockbuster opening can hit 5,000 booking attempts/s
Seat map reads: ~100× bookings
```

### 3. API

```http
GET  /api/cities/{city}/movies
GET  /api/movies/{id}/shows?city=BLR&date=2026-12-20
GET  /api/shows/{showId}/seats                      → seat map with AVAILABLE / HELD / BOOKED
POST /api/shows/{showId}/holds   {"seats": ["A7","A8"]}   → 201 {"holdId": "h_77", "expiresAt": "..."}
POST /api/holds/{holdId}/pay     Idempotency-Key: 4c1f...  → {"paymentUrl": "..."}
POST /api/payments/webhook       (from the payment gateway, signed)
GET  /api/bookings/{id}
```

### 4. Data model

```text
movies(id, title, language, duration)                     catalog DB, heavily cached, also indexed in Elasticsearch
theatres(id, city, name) screens(id, theatre_id, layout)
shows(id, movie_id, screen_id, starts_at, price_map)
seats(screen_id, seat_id, row, col, category)
holds    Redis: seat:{showId}:{seatId} → holdId   (SET NX EX 600)
bookings(id, user_id, show_id, status, amount, payment_id, created_at)
booked_seats(show_id, seat_id, booking_id)  PRIMARY KEY (show_id, seat_id)
```

### 5. Holding seats: three ways

| Approach | How | Trade-off |
|---|---|---|
| **Pessimistic lock** | `SELECT ... FOR UPDATE` on seat rows inside a transaction | Simple and safe, but holds DB locks while users think, so it doesn't scale |
| **Optimistic lock** | `UPDATE show_seats SET status='HELD', version=version+1 WHERE status='AVAILABLE' AND version=?` | No long locks; losers retry; good default inside one DB |
| **Redis hold with TTL** | `SET seat:501:A7 h_77 NX EX 600` for each seat | Very fast, expires by itself; DB unique constraint is still the final guard |

Many real systems use the Redis hold for speed plus the unique constraint for safety.

```java
public Hold hold(long showId, List<String> seats, long userId) {
    String holdId = "h_" + UUID.randomUUID();
    List<String> locked = new ArrayList<>();
    for (String seat : seats) {
        Boolean ok = redis.opsForValue().setIfAbsent(
            "seat:" + showId + ":" + seat, holdId, Duration.ofMinutes(10));
        if (!Boolean.TRUE.equals(ok)) {
            locked.forEach(s -> redis.delete("seat:" + showId + ":" + s));   // all or nothing
            throw new SeatUnavailableException(seat);
        }
        locked.add(seat);
    }
    return holds.save(new Hold(holdId, showId, seats, userId, Instant.now().plus(10, MINUTES)));
}
```

A Lua script can do the whole multi-seat check-and-set atomically in one round trip.

### 6. Confirming after payment

```java
@Transactional
public Booking confirm(String holdId, String paymentId) {
    Hold h = holds.findById(holdId).orElseThrow();
    Booking b = bookings.save(Booking.confirmed(h, paymentId));
    for (String seat : h.seats()) {
        bookedSeats.insert(h.showId(), seat, b.getId());   // unique (show_id, seat_id)
    }
    return b;   // a DuplicateKeyException rolls everything back → refund flow
}
```

The webhook handler must be **idempotent**: the gateway may send the same webhook several times, so look up the payment id first and return the existing booking if it is already confirmed.

### 7. Flash sales

- Put a **virtual waiting room** at the gateway: let users in at a controlled rate with a queue token.
- Serve seat maps from a cache refreshed every second or two; the hold step is the real check.
- Rate-limit holds per user and cap seats per booking.
- Pre-scale booking and payment services before announced releases.

### 8. Failure modes and trade-offs

- **User leaves during payment:** the hold TTL frees seats after 10 minutes.
- **Payment succeeds after the hold expired and the seat was resold:** the unique constraint fails, and the system refunds automatically.
- **Webhook lost:** a job polls the gateway for payments stuck in PENDING and reconciles.
- **Redis node lost:** holds may be lost (seats look free); the DB constraint still stops double booking.

## Real project use

The same pattern is used for flight and train seats (IRCTC Tatkal), hotel rooms, doctor appointment slots, and limited-stock flash sales in e-commerce. Wherever "only one person can have this item" and "people need a few minutes to pay" both apply, you need a hold with an expiry and a hard database guarantee.

## Common mistakes

- Locking seat rows with `SELECT ... FOR UPDATE` and keeping the transaction open while the user is on the payment page.
- Relying only on Redis locks, with no database constraint as the final guard.
- Forgetting the hold expiry, so abandoned carts block seats forever.
- Non-idempotent payment webhooks that create two bookings for one payment.
- Serving the live seat map straight from the primary database during a flash sale.

## Interview corner

<details><summary>How do you prevent double booking?</summary>
Hold seats with an atomic check-and-set (Redis SET NX with TTL, or an optimistic UPDATE with a version column), and when confirming, insert into a table with a unique key on (show_id, seat_id). Even if a lock fails, the database rejects the second booking.
</details>

<details><summary>Why not use SELECT FOR UPDATE for the whole booking?</summary>
The user may take minutes to pay, and holding database row locks that long blocks other transactions and exhausts connections. Use a short hold record with an expiry instead, and keep database transactions short.
</details>

<details><summary>What happens if payment succeeds but the hold already expired?</summary>
Try to confirm; if the seats are still free, book them. If someone else booked them, the unique constraint fails and the system triggers an automatic refund and tells the user.
</details>

<details><summary>How do you handle a blockbuster opening with 50x traffic?</summary>
A virtual waiting room to admit users at a fixed rate, cached seat maps, fast Redis holds, rate limits per user, and pre-scaled services. The database only sees confirmed bookings, which is a much smaller number.
</details>

## Quick revision

- **Hold:** atomic SET NX with a 10 minute TTL per seat, all or nothing for multiple seats.
- **Final guard:** unique key on (show_id, seat_id) in the bookings database.
- **Payment:** idempotency key on create, idempotent signed webhook on confirm.
- **Expiry:** TTL frees abandoned seats; late payment on a resold seat is refunded.
- **Reads:** catalog and seat maps cached; booking path is strongly consistent.
- **Flash sale:** waiting room, rate limits and pre-scaling.
