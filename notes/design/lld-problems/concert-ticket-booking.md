# Design a Concert Ticket Booking System

> **Level:** Intermediate · Design concert ticketing: venues with sections and seats, tiered pricing, seat holds with expiry under heavy contention, payment and ticket issue.

## In one line

A concert booking system lets thousands of fans grab seats at the same time, giving each seat to exactly one fan through atomic holds that expire if unpaid.

## Real-life analogy

A stadium box office on the morning tickets open. Each seat has a tag on a board. The first clerk to flip a tag to "held" gets it for their customer for eight minutes; if the customer doesn't pay, the tag flips back automatically.

## Why it exists

- **Without it:** two fans pay for the same seat, or seats stay "held" forever by people who closed the tab.
- **With it:** compare-and-set gives each seat to one request, holds expire, and only paid holds become tickets.

## How it works

Each numbered step below matches one move in the animation above.

1. **Fan 1** → **BookingService** (`hold A12`): Two fans click the same seat at the same moment.
2. **BookingService** → **Seat GOLD-A12** (`CAS AVAILABLE→HELD`): An atomic compare-and-set lets exactly one request win.
3. **Fan 2** → **BookingService** (`hold A12`): The second request arrives a millisecond later.
4. **BookingService** → **Fan 2** (`seat taken`): The CAS fails, so Fan 2 is asked to pick another seat.
5. **Fan 1** → **BookingService** (`pay within 8 min`): Fan 1 pays.
6. **BookingService** → **Ticket** (`BOOKED + QR`): The seat becomes BOOKED and a ticket is issued.
7. **Expiry sweeper** → **Seat GOLD-A12** (`release expired holds`): Holds that weren't paid in time go back to AVAILABLE.

## Small example

```java
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

enum SeatState { AVAILABLE, HELD, BOOKED }

class Seat {
    final String id; final int price;
    final AtomicReference<SeatState> state = new AtomicReference<>(SeatState.AVAILABLE);
    volatile String holder; volatile long holdUntil;
    Seat(String id, int price) { this.id = id; this.price = price; }

    boolean hold(String fan, long now) {
        if (state.compareAndSet(SeatState.AVAILABLE, SeatState.HELD)) { holder = fan; holdUntil = now + 8 * 60_000; return true; }
        return false;
    }
    boolean confirm(String fan, long now) {
        return fan.equals(holder) && now <= holdUntil && state.compareAndSet(SeatState.HELD, SeatState.BOOKED);
    }
    void releaseIfExpired(long now) {
        if (state.get() == SeatState.HELD && now > holdUntil) { holder = null; state.compareAndSet(SeatState.HELD, SeatState.AVAILABLE); }
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Seat a12 = new Seat("GOLD-A12", 4999);
        ExecutorService pool = Executors.newFixedThreadPool(16);
        AtomicInteger winners = new AtomicInteger();
        for (int i = 0; i < 500; i++) {
            final String fan = "fan" + i;
            pool.submit(() -> { if (a12.hold(fan, 0)) winners.incrementAndGet(); });
        }
        pool.shutdown(); pool.awaitTermination(5, TimeUnit.SECONDS);
        System.out.println("fans who got the hold: " + winners.get());
        String w = a12.holder;
        System.out.println("someone else confirms? " + a12.confirm("fan-x", 1000));
        a12.releaseIfExpired(9 * 60_000);
        System.out.println("after 9 min: " + a12.state.get());
        System.out.println("original winner pays late? " + a12.confirm(w, 9 * 60_000));
    }
}
```

**Expected output:**

```text
fans who got the hold: 1
someone else confirms? false
after 9 min: AVAILABLE
original winner pays late? false
```

## Hands-on: more code and commands

### 1. Requirements

- Venues with sections (GOLD, SILVER, GA) and numbered seats; general admission with only counts.
- Events with tiered prices, sale start time, per-user ticket limit.
- Hold seats for a few minutes, pay, get e-tickets with QR codes.
- Handle huge spikes: thousands of fans for the same seats at sale start.
- Cancellations and refunds per policy.

### 2. Classes

```text
Venue (id, sections)    Section (name, tier, seats | capacity for GA)    Seat (id, row, number)
Event (id, artist, venue, startsAt, saleStartsAt, priceByTier, perUserLimit)
EventSeat (event, seat, state AVAILABLE/HELD/BOOKED, holder, holdUntil)
Hold (id, user, seats, expiresAt)    Booking (id, user, seats, amount, status)    Ticket (booking, seat, qr)
BookingService (hold, confirm, cancel)    HoldSweeper (scheduled)    WaitingRoom (rate limits entry)
```

### 3. Holding several seats all or nothing

```java
List<EventSeat> holdAll(String user, List<EventSeat> wanted, long now) {
    List<EventSeat> got = new ArrayList<>();
    for (EventSeat s : wanted.stream().sorted(Comparator.comparing(EventSeat::id)).toList()) {   // fixed order
        if (s.hold(user, now)) got.add(s);
        else { got.forEach(EventSeat::release); throw new SeatTakenException(s.id()); }
    }
    return got;
}
```

### 4. General admission (no seat numbers)

```java
AtomicInteger remaining = new AtomicInteger(5000);
boolean takeGa(int qty) {
    while (true) {
        int left = remaining.get();
        if (left < qty) return false;
        if (remaining.compareAndSet(left, left - qty)) return true;
    }
}
```

### 5. Patterns used

- **State:** seat AVAILABLE → HELD → BOOKED.
- **Strategy:** pricing tiers and dynamic pricing.
- **Observer:** tickets and reminders sent on booking events.
- **Scheduler:** hold sweeper.

## Real project use

BookMyShow, Ticketmaster, IPL match tickets and limited sneaker drops all face this "many buyers, one item" spike. The database version uses a unique (event_id, seat_id) constraint as the last guard; see [BookMyShow HLD](#lesson=hld/bookmyshow).

## Common mistakes

- Check-then-set without atomicity.
- Holds without expiry.
- Partial multi-seat holds that are never released.
- Confirming a payment after the hold has expired.

## Interview corner

<details><summary>How do you guarantee one seat goes to one fan?</summary>
Make the AVAILABLE → HELD change atomic: compare-and-set in memory, SET NX in Redis, or a conditional UPDATE in the database. Only the request that wins can pay.
</details>

<details><summary>What happens to unpaid holds?</summary>
Each hold has an expiry. A sweeper (or a lazy check on access) moves expired HELD seats back to AVAILABLE, and confirm rejects payment for expired holds, triggering a refund.
</details>

<details><summary>How would you handle 1 lakh users at sale start?</summary>
A virtual waiting room admits users at a controlled rate, seat maps are served from cache, holds use atomic operations in Redis, and the database only sees confirmed bookings.
</details>

## Quick revision

- **Seat states:** AVAILABLE → HELD (expiry) → BOOKED.
- **Atomic hold:** CAS / SET NX / conditional UPDATE.
- **Multi-seat:** fixed order, all or nothing.
- **GA:** atomic counter decrement.
- **Spike:** waiting room, cache, per-user limits.
