# Design a Car Rental System

> **Level:** Intermediate · Design a Zoomcar-style car rental: search by location and dates, reservation without overlaps, pricing rules, pickup and return, damage and late fees.

## In one line

A car rental system shows cars that are free for the requested dates at a location, reserves one without double booking, and bills by days plus extras.

## Real-life analogy

A self-drive car shop with a wall calendar for each car. Before giving you a car for 12 to 15 January, the clerk checks that car's calendar for any overlapping booking, writes your name in, and charges you per day plus fuel and late fees on return.

## Why it exists

- **Without it:** availability is a single "available" flag, so a car booked for next week can't be rented today, or two people get the same car for overlapping dates.
- **With it:** each car has a list of reservations, and availability is a date-overlap check under a lock.

## How it works

Each numbered step below matches one move in the animation above.

1. **Customer** → **SearchService** (`SUV, Goa, 12-15 Jan`): Search filters by location and type.
2. **SearchService** → **Reservations** (`overlap check`): A car is free if no reservation overlaps: existing.start < new.end and new.start < existing.end.
3. **Reservations** → **Car KA-05** (`KA-05 free`): Only cars with no overlapping booking are shown.
4. **Customer** → **Pricing** (`quote`): 3 days × daily rate + insurance + weekend surcharge (pricing strategy).
5. **Pricing** → **Payment** (`pay deposit`): The deposit is taken.
6. **Payment** → **Reservations** (`confirm (locked check)`): The overlap check is repeated under a lock per car when saving, so two people can't book the same dates.

## Small example

```java
import java.time.LocalDate;
import java.util.*;

record Reservation(String customer, LocalDate start, LocalDate end) {   // end exclusive
    boolean overlaps(LocalDate s, LocalDate e) { return start.isBefore(e) && s.isBefore(end); }
}

class Car {
    final String plate; final String type; final int dailyRate;
    private final List<Reservation> reservations = new ArrayList<>();
    Car(String plate, String type, int dailyRate) { this.plate = plate; this.type = type; this.dailyRate = dailyRate; }

    synchronized boolean isFree(LocalDate s, LocalDate e) { return reservations.stream().noneMatch(r -> r.overlaps(s, e)); }

    synchronized Optional<Reservation> reserve(String who, LocalDate s, LocalDate e) {
        if (!isFree(s, e)) return Optional.empty();       // re-check under the same lock
        Reservation r = new Reservation(who, s, e);
        reservations.add(r);
        return Optional.of(r);
    }
}

public class Main {
    public static void main(String[] args) {
        Car suv = new Car("GA-07-1111", "SUV", 3000);
        LocalDate d12 = LocalDate.of(2027, 1, 12), d15 = LocalDate.of(2027, 1, 15);
        var r = suv.reserve("asha", d12, d15).orElseThrow();
        long days = r.end().toEpochDay() - r.start().toEpochDay();
        System.out.println("asha booked " + days + " days, Rs " + days * suv.dailyRate);
        System.out.println("ravi 14-16 Jan: " + suv.reserve("ravi", LocalDate.of(2027, 1, 14), LocalDate.of(2027, 1, 16)).isPresent());
        System.out.println("ravi 15-17 Jan: " + suv.reserve("ravi", d15, LocalDate.of(2027, 1, 17)).isPresent());
    }
}
```

**Expected output:**

```text
asha booked 3 days, Rs 9000
ravi 14-16 Jan: false
ravi 15-17 Jan: true
```

15 January is free for Ravi because Asha returns it that morning (end is exclusive).

## Hands-on: more code and commands

### 1. Requirements

- Branches/locations with cars of types (hatchback, sedan, SUV), each with daily rate.
- Search by location, dates and type; show only cars free for the whole period.
- Reserve, modify, cancel (with policy); pick up and return, possibly at another branch.
- Price: days × rate + insurance + extras (GPS, child seat) + late fee + damage.
- Driver licence check; deposit on booking.

### 2. Classes

```text
Branch (id, city, cars)          Car (plate, model, type, dailyRate, branch, status)
Customer (id, name, licence)     Reservation (id, car, customer, start, end, status, extras)
ReservationStatus: CONFIRMED, PICKED_UP, RETURNED, CANCELLED
PricingStrategy ← DailyPricing, WeekendPricing, LongRentalDiscount
Invoice (lines, total)           Payment (deposit, final, refund)
```

### 3. Pricing strategy and return

```java
interface PricingStrategy { int price(Car car, LocalDate start, LocalDate end, Set<Extra> extras); }

class WeekendPricing implements PricingStrategy {
    public int price(Car car, LocalDate s, LocalDate e, Set<Extra> extras) {
        int total = 0;
        for (LocalDate d = s; d.isBefore(e); d = d.plusDays(1)) {
            boolean weekend = d.getDayOfWeek().getValue() >= 6;
            total += weekend ? car.dailyRate * 12 / 10 : car.dailyRate;   // +20% on weekends
        }
        return total + extras.stream().mapToInt(x -> x.perDay() * (int) (e.toEpochDay() - s.toEpochDay())).sum();
    }
}

int lateFee(Reservation r, LocalDateTime returnedAt) {
    long hoursLate = Math.max(0, Duration.between(r.end().atTime(10, 0), returnedAt).toHours());
    return (int) hoursLate * 200;
}
```

### 4. Patterns used

- **Strategy:** pricing and cancellation policies.
- **State-like enum:** reservation lifecycle.
- **Observer:** reminders before pickup, alerts for late return.
- **Repository/Facade:** search and booking services.

## Real project use

Zoomcar, Revv, airport car hire and bike rentals use this model, and the same "resource + date range + overlap check" applies to meeting room booking, equipment rental and doctor appointments.

## Common mistakes

- A single `available` boolean instead of date-range reservations.
- Wrong overlap condition (forgetting the exclusive end, or using `<=`).
- Checking availability and saving in separate steps without a lock or DB constraint.
- Pricing hard-coded in the booking method.

## Interview corner

<details><summary>How do you check if two date ranges overlap?</summary>
With half-open ranges [start, end), two ranges overlap if a.start &lt; b.end and b.start &lt; a.end. Back-to-back bookings (one ends the day the other starts) don't overlap.
</details>

<details><summary>How do you prevent double booking with concurrent users?</summary>
Re-check overlap and insert inside one lock per car, or in the database use an exclusion constraint (PostgreSQL daterange with EXCLUDE USING gist) or a serializable transaction.
</details>

<details><summary>How would you support one-way rentals?</summary>
Store pickup and drop branch on the reservation, move the car's branch on return, and add a one-way fee through the pricing strategy. Availability search uses the car's expected branch on the pickup date.
</details>

## Quick revision

- **Availability:** list of reservations per car + overlap check.
- **Overlap:** `a.start < b.end && b.start < a.end` (end exclusive).
- **Concurrency:** check and insert under one lock or DB constraint.
- **Pricing:** Strategy (daily, weekend, long-rental, extras, late fee).
- **Lifecycle:** CONFIRMED → PICKED_UP → RETURNED or CANCELLED.
