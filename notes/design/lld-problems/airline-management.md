# Design an Airline Management System

> **Level:** Intermediate · Design an airline system: aircraft, flight schedules and instances, seat maps, search, seat holds, bookings (PNR), check-in and crew assignment.

## In one line

An airline system turns schedules into daily flights, sells seats on them without double booking, and tracks passengers from booking to boarding.

## Real-life analogy

A bus company's booking office, but stricter. The route "Bengaluru to Delhi at 6 AM" runs every day (schedule). Each day's departure is its own trip (flight instance) with its own seat chart, and the clerk holds your chosen seat for a few minutes while you pay.

## Why it exists

- **Without it:** the route and a specific day's flight are the same object, so seats booked for Monday appear taken on Tuesday, and two agents sell 12C at once.
- **With it:** Flight (route) and FlightInstance (date) are separate, each instance has its own seat map, and seat holds are atomic with expiry.

## How it works

Each numbered step below matches one move in the animation above.

1. **Passenger** → **FlightSearch** (`BLR → DEL, 24 Dec`): Search returns flight instances for that date (a schedule creates daily flights).
2. **FlightSearch** → **Flight 6E-201** (`6E-201 ₹5,400`): Fare depends on fare class and seats left.
3. **Passenger** → **Seat 12C** (`hold 12C`): The seat is held for the passenger with an expiry, under a per-flight lock.
4. **Passenger** → **Payment** (`pay`): Payment within the hold time.
5. **Payment** → **Booking PNR** (`PNR ABC123`): The booking (PNR) is created and the seat becomes BOOKED.
6. **Seat 12C** (`hold expired`): If payment doesn't finish in time, the hold is released for others.

## Small example

```java
import java.time.*;
import java.util.*;

enum SeatStatus { AVAILABLE, HELD, BOOKED }

class Seat {
    final String no; SeatStatus status = SeatStatus.AVAILABLE; Instant holdExpiry; String heldBy;
    Seat(String no) { this.no = no; }
}

class FlightInstance {
    final String code; final LocalDate date; final Map<String, Seat> seats = new LinkedHashMap<>();
    FlightInstance(String code, LocalDate date, String... seatNos) {
        this.code = code; this.date = date;
        for (String s : seatNos) seats.put(s, new Seat(s));
    }

    synchronized boolean hold(String seatNo, String pax, Instant now) {
        Seat s = seats.get(seatNo);
        if (s.status == SeatStatus.HELD && now.isAfter(s.holdExpiry)) s.status = SeatStatus.AVAILABLE;   // lazy expiry
        if (s.status != SeatStatus.AVAILABLE) return false;
        s.status = SeatStatus.HELD; s.heldBy = pax; s.holdExpiry = now.plus(Duration.ofMinutes(10));
        return true;
    }

    synchronized String confirm(String seatNo, String pax, Instant now) {
        Seat s = seats.get(seatNo);
        if (s.status != SeatStatus.HELD || !pax.equals(s.heldBy) || now.isAfter(s.holdExpiry)) return "hold expired";
        s.status = SeatStatus.BOOKED;
        return "PNR-" + code + "-" + seatNo;
    }
}

public class Main {
    public static void main(String[] args) {
        Instant t0 = Instant.parse("2026-12-20T08:00:00Z");
        FlightInstance f = new FlightInstance("6E201", LocalDate.of(2026, 12, 24), "12A", "12B", "12C");
        System.out.println("asha holds 12C: " + f.hold("12C", "asha", t0));
        System.out.println("ravi holds 12C: " + f.hold("12C", "ravi", t0.plusSeconds(60)));
        System.out.println("asha pays: " + f.confirm("12C", "asha", t0.plusSeconds(300)));
        System.out.println("ravi holds 12B: " + f.hold("12B", "ravi", t0));
        System.out.println("ravi pays late: " + f.confirm("12B", "ravi", t0.plusSeconds(900)));
    }
}
```

**Expected output:**

```text
asha holds 12C: true
ravi holds 12C: false
asha pays: PNR-6E201-12C
ravi holds 12B: true
ravi pays late: hold expired
```

## Hands-on: more code and commands

### 1. Requirements

- Airports, aircraft (with seat layouts), routes and weekly schedules.
- Search flights by origin, destination and date; fares by class.
- Choose seats, hold, pay and get a PNR covering several passengers.
- Web check-in, boarding pass, cancellation and refunds.
- Assign crew (pilots, cabin crew) to flight instances; handle delays and cancellations.

### 2. Classes

```text
Airport (code, city)       Aircraft (reg, model, seatLayout)
Flight (code, from, to, departureTime, duration, daysOfWeek)   ── generates ──▶ FlightInstance (flight, date, aircraft, status, seats)
Seat (number, class ECONOMY/BUSINESS, type WINDOW/AISLE/MIDDLE, status)
Passenger (name, idProof)  Booking/PNR (id, passengers, seats, status, payment)
Crew (id, role)            CrewAssignment (instance, crew)
FareStrategy ← DynamicFare (seats left, days to departure)
```

### 3. Fare that rises as seats fill

```java
interface FareStrategy { int fare(FlightInstance f, SeatClass c, LocalDate today); }
class DynamicFare implements FareStrategy {
    public int fare(FlightInstance f, SeatClass c, LocalDate today) {
        int base = c == SeatClass.BUSINESS ? 15000 : 4000;
        double load = 1 - (double) f.availableSeats() / f.totalSeats();
        long daysLeft = ChronoUnit.DAYS.between(today, f.date());
        double mult = 1 + load + (daysLeft < 7 ? 0.5 : 0);
        return (int) Math.round(base * mult / 10) * 10;
    }
}
```

### 4. Patterns used

- **Factory:** generate flight instances from schedules.
- **Strategy:** fare rules.
- **State-like enums:** seat status, booking status, flight status (SCHEDULED, DELAYED, DEPARTED, CANCELLED).
- **Observer:** notify passengers on delay or gate change.

## Real project use

Airline reservation systems (Navitaire for IndiGo, Amadeus), train and bus booking, and cinema seating share the schedule-to-instance and seat-hold design. See [BookMyShow HLD](#lesson=hld/bookmyshow) for the system side of seat holds.

## Common mistakes

- No split between Flight (route) and FlightInstance (date).
- Seat booking without a hold and expiry, or without a lock.
- Storing passenger details on the seat instead of the booking.
- Fares hard-coded instead of a strategy.

## Interview corner

<details><summary>Why separate Flight and FlightInstance?</summary>
A flight code describes a recurring route and time. Each date's departure has its own aircraft, crew, status and seat map. Without the split, bookings on one day would affect another.
</details>

<details><summary>How do you stop two agents booking the same seat?</summary>
Hold the seat atomically (lock per flight instance or compare-and-set on the seat) with an expiry, and confirm only if the hold is still valid and owned by the same passenger.
</details>

<details><summary>How do you handle a flight cancellation?</summary>
Set the instance status to CANCELLED, notify booked passengers, and offer rebooking or refund through the booking service; the seats on the new flight go through the normal hold and confirm flow.
</details>

## Quick revision

- **Flight vs instance:** route schedule vs dated departure with its own seats.
- **Seats:** AVAILABLE → HELD (with expiry) → BOOKED.
- **Booking/PNR:** many passengers and seats, one payment.
- **Fares:** Strategy based on load and days left.
- **Patterns:** Factory, Strategy, Observer, State enums.
