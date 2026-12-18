# Design a Movie Ticket Booking System (LLD)

> **Level:** Advanced · The class-level design of BookMyShow: cities, cinemas, screens, shows, seats, a seat lock provider with timeouts, booking states and payment.

## In one line

At class level, movie booking is a show with a seat map, a lock provider that holds seats for one user for a few minutes, and a booking that becomes confirmed only after payment.

## Real-life analogy

A cinema counter with a seat chart under glass. When you point at F7 and F8, the clerk puts a "reserved for 5 min" coin on them. Other customers can see they're taken. If you pay, the coins become printed tickets; if you walk away, the coins are removed.

## Why it exists

- **Without it:** seat state is a boolean on the seat, so the same physical seat is "booked" for every show, and concurrent users double book.
- **With it:** seats belong to the screen, availability belongs to the show, and a lock provider handles temporary holds with timeouts.

## How it works

Each numbered step below matches one move in the animation above.

1. **User** → **Catalog** (`Bengaluru, today`): Movies and shows are listed for the city and date.
2. **User** → **Show** (`seat map`): Available seats = all seats minus booked minus currently locked.
3. **Show** → **SeatLockProvider** (`lock F7, F8 for user`): The lock provider locks all chosen seats or none, with a timeout.
4. **SeatLockProvider** → **Booking** (`booking CREATED`): A booking is created holding the seats.
5. **Booking** → **Payment** (`pay ₹500`): Payment must finish while the lock is still valid.
6. **Payment** → **Booking** (`CONFIRMED`): The booking is confirmed, seats become booked and the locks are released.

## Small example

```java
import java.util.*;

record Seat(String id) {}
record Show(String id, String movie, List<Seat> seats) {}

class SeatLockProvider {
    private record Lock(String user, long expiresAt) {}
    private final Map<String, Lock> locks = new HashMap<>();   // showId:seatId → lock
    private final long ttlMs;
    SeatLockProvider(long ttlMs) { this.ttlMs = ttlMs; }

    synchronized boolean lockAll(Show show, List<Seat> seats, String user, long now) {
        for (Seat s : seats) {
            Lock l = locks.get(show.id() + ":" + s.id());
            if (l != null && l.expiresAt() > now && !l.user().equals(user)) return false;   // all or nothing
        }
        for (Seat s : seats) locks.put(show.id() + ":" + s.id(), new Lock(user, now + ttlMs));
        return true;
    }
    synchronized boolean isValid(Show show, Seat s, String user, long now) {
        Lock l = locks.get(show.id() + ":" + s.id());
        return l != null && l.user().equals(user) && l.expiresAt() > now;
    }
    synchronized void unlock(Show show, Seat s) { locks.remove(show.id() + ":" + s.id()); }
}

class BookingService {
    private final SeatLockProvider locks; private final Map<String, Set<String>> booked = new HashMap<>();
    BookingService(SeatLockProvider locks) { this.locks = locks; }

    String book(Show show, List<Seat> seats, String user, long now) {
        Set<String> taken = booked.computeIfAbsent(show.id(), k -> new HashSet<>());
        if (seats.stream().anyMatch(s -> taken.contains(s.id()))) return "already booked";
        return locks.lockAll(show, seats, user, now) ? "CREATED for " + user : "seats locked by someone else";
    }
    String pay(Show show, List<Seat> seats, String user, long now) {
        if (!seats.stream().allMatch(s -> locks.isValid(show, s, user, now))) return "lock expired";
        seats.forEach(s -> { booked.get(show.id()).add(s.id()); locks.unlock(show, s); });
        return "CONFIRMED " + seats.stream().map(Seat::id).toList();
    }
}

public class Main {
    public static void main(String[] args) {
        Seat f7 = new Seat("F7"), f8 = new Seat("F8");
        Show show = new Show("S1", "Interstellar", List.of(f7, f8));
        BookingService svc = new BookingService(new SeatLockProvider(5 * 60_000));
        System.out.println(svc.book(show, List.of(f7, f8), "asha", 0));
        System.out.println(svc.book(show, List.of(f8), "ravi", 60_000));
        System.out.println(svc.pay(show, List.of(f7, f8), "asha", 120_000));
        System.out.println(svc.book(show, List.of(f8), "ravi", 130_000));
    }
}
```

**Expected output:**

```text
CREATED for asha
seats locked by someone else
CONFIRMED [F7, F8]
already booked
```

## Hands-on: more code and commands

### 1. Requirements

- Cities → cinemas → screens → seats (with types: REGULAR, PREMIUM, RECLINER).
- Movies and shows (movie + screen + start time); price per seat type per show.
- Browse movies by city and date, see the seat map, select seats.
- Lock seats for a few minutes, pay, confirm; release on timeout or failure.
- Cancel with refund policy; offers and coupons.

### 2. Classes

```text
City (cinemas)  Cinema (screens)  Screen (seats)  Seat (id, row, type)
Movie (id, title, language, duration)        Show (id, movie, screen, startTime, prices)
Booking (id, user, show, seats, amount, status CREATED/CONFIRMED/CANCELLED/EXPIRED, payment)
SeatLockProvider (interface) ← InMemorySeatLockProvider, RedisSeatLockProvider
PricingStrategy ← SeatTypePricing, WeekendPricing    CouponService
MovieService, ShowService, BookingService, PaymentService
```

### 3. Why the lock provider is an interface

```java
interface SeatLockProvider {
    boolean lockAll(Show show, List<Seat> seats, String user);
    boolean isValid(Show show, Seat seat, String user);
    void unlock(Show show, Seat seat);
    List<Seat> lockedSeats(Show show);
}
```

The in-memory version works for one server. For many servers, a Redis implementation uses `SET key user NX PX 300000` per seat (with a Lua script for all-or-nothing). The booking service doesn't change: that's the Dependency Inversion principle.

### 4. Available seats

```java
List<Seat> available(Show show) {
    Set<String> booked = bookingRepo.bookedSeatIds(show.id());
    Set<String> locked = lockProvider.lockedSeats(show).stream().map(Seat::id).collect(toSet());
    return show.screen().seats().stream().filter(s -> !booked.contains(s.id()) && !locked.contains(s.id())).toList();
}
```

### 5. Patterns used

- **Strategy:** pricing; lock provider implementations.
- **State-like enum:** booking status.
- **Observer:** notifications (ticket, reminder).
- **Dependency inversion:** BookingService depends on the SeatLockProvider interface.

## Real project use

BookMyShow, PVR and INOX apps follow this structure. For the system-level design (waiting rooms, Redis holds, DB unique constraint, payments), see [BookMyShow HLD](#lesson=hld/bookmyshow).

## Common mistakes

- Seat availability stored on the Seat (physical) instead of per Show.
- Partial locks when one of several seats is taken.
- Confirming payment without checking the lock is still valid and owned by the user.
- Tying BookingService to an in-memory lock, so it can't scale to multiple servers.

## Interview corner

<details><summary>Why is seat availability tied to Show and not Seat?</summary>
A seat is a physical chair in a screen and exists for every show. Whether it's free depends on the specific show, so bookings and locks are keyed by (show, seat).
</details>

<details><summary>How does the seat lock work?</summary>
All chosen seats are locked together for one user with a timeout. Payment confirmation checks the locks are still valid for that user, then marks seats booked and releases the locks. Expired locks free seats automatically.
</details>

<details><summary>How would you run this on many servers?</summary>
Swap the in-memory SeatLockProvider for a Redis-based one (SET NX with TTL, Lua for multi-seat), and keep a unique (show_id, seat_id) constraint on bookings in the database as the final guard.
</details>

## Quick revision

- **Hierarchy:** City → Cinema → Screen → Seat; Movie + Screen + time = Show.
- **Availability:** per show: all seats − booked − locked.
- **Lock:** all-or-nothing, per user, with TTL.
- **Booking:** CREATED → CONFIRMED (or EXPIRED, CANCELLED).
- **Scale:** Redis lock provider + DB unique constraint.
