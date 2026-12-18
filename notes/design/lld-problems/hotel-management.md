# Design a Hotel Management System

> **Level:** Intermediate · Design hotel operations: room types, availability by night, bookings, check-in and check-out, extra services, invoices and housekeeping.

## In one line

A hotel system books rooms night by night without overlaps, tracks guests through check-in and check-out, and builds one bill for the room and every service used.

## Real-life analogy

The front desk register of a small hotel. Each room has a row, each night a column. Booking means writing a name in empty boxes; checkout means adding up the room nights, the minibar and the laundry slips.

## Why it exists

- **Without it:** a room is "occupied" or "free" right now, so future bookings can't be taken, and service charges are on paper slips that get lost.
- **With it:** each room has a calendar of booked nights, and every charge is a line on the booking's invoice.

## How it works

Each numbered step below matches one move in the animation above.

1. **Guest** → **BookingService** (`deluxe, 20-22 Dec`): The guest asks for a room type and dates.
2. **BookingService** → **Room calendar** (`free for each night?`): A room is available if none of the nights is taken.
3. **Room calendar** → **Rooms** (`room 305`): Room 305 is free for both nights.
4. **BookingService** → **Room calendar** (`reserve nights`): Both nights are marked booked in one synchronized step.
5. **Guest** → **Invoice** (`checkout`): At checkout, room charges plus minibar and room service are added.
6. **Invoice** → **Housekeeping** (`room → CLEANING`): The room goes to cleaning and then back to available.

## Small example

```java
import java.time.LocalDate;
import java.util.*;

enum RoomType { STANDARD, DELUXE, SUITE }

class Room {
    final int number; final RoomType type; final int nightly;
    private final Set<LocalDate> bookedNights = new HashSet<>();
    Room(int number, RoomType type, int nightly) { this.number = number; this.type = type; this.nightly = nightly; }

    synchronized boolean book(LocalDate in, LocalDate out) {
        List<LocalDate> nights = in.datesUntil(out).toList();
        if (nights.stream().anyMatch(bookedNights::contains)) return false;
        bookedNights.addAll(nights);
        return true;
    }
}

class Booking {
    final Room room; final LocalDate in, out;
    final List<String> lines = new ArrayList<>(); int total;
    Booking(Room room, LocalDate in, LocalDate out) {
        this.room = room; this.in = in; this.out = out;
        long nights = out.toEpochDay() - in.toEpochDay();
        charge(nights + " nights room " + room.number, (int) nights * room.nightly);
    }
    void charge(String what, int amount) { lines.add(what + " = " + amount); total += amount; }
}

class Hotel {
    final List<Room> rooms = new ArrayList<>();
    Optional<Booking> book(RoomType type, LocalDate in, LocalDate out) {
        for (Room r : rooms) if (r.type == type && r.book(in, out)) return Optional.of(new Booking(r, in, out));
        return Optional.empty();
    }
}

public class Main {
    public static void main(String[] args) {
        Hotel h = new Hotel();
        h.rooms.add(new Room(305, RoomType.DELUXE, 4000));
        LocalDate d20 = LocalDate.of(2026, 12, 20), d22 = LocalDate.of(2026, 12, 22);
        Booking b = h.book(RoomType.DELUXE, d20, d22).orElseThrow();
        System.out.println("second guest 21-23 Dec: " + h.book(RoomType.DELUXE, d20.plusDays(1), d22.plusDays(1)).isPresent());
        b.charge("room service", 650);
        b.charge("laundry", 300);
        int gst = b.total * 12 / 100;
        System.out.println(b.lines + " + GST " + gst + " = " + (b.total + gst));
    }
}
```

**Expected output:**

```text
second guest 21-23 Dec: false
[2 nights room 305 = 8000, room service = 650, laundry = 300] + GST 1074 = 10024
```

## Hands-on: more code and commands

### 1. Requirements

- Room types with rates; search availability by type and dates.
- Book, modify, cancel (policy-based refund); walk-in bookings.
- Check-in with ID proof, assign room; check-out with final bill.
- Add services (food, laundry, spa) to a stay; GST on the bill.
- Housekeeping status per room: CLEAN, DIRTY, IN_MAINTENANCE.

### 2. Classes

```text
Hotel (rooms, bookings)          Room (number, type, floor, rate, housekeepingStatus)
Guest (name, phone, idProof)     Booking (id, guest, room, checkIn, checkOut, status, charges[])
BookingStatus: RESERVED, CHECKED_IN, CHECKED_OUT, CANCELLED
Charge (type, description, amount)        Invoice (lines, tax, total)
PricingStrategy ← SeasonalPricing, WeekendPricing       CancellationPolicy
HousekeepingService (observer of check-out)
```

### 3. Check-out flow

```java
public Invoice checkOut(String bookingId) {
    Booking b = bookings.get(bookingId);
    if (b.status() != BookingStatus.CHECKED_IN) throw new IllegalStateException("not checked in");
    Invoice inv = invoiceBuilder.forBooking(b).withTax(new Gst(12)).build();
    b.setStatus(BookingStatus.CHECKED_OUT);
    events.publish(new GuestCheckedOut(b.room()));      // housekeeping marks room DIRTY
    return inv;
}
```

### 4. Patterns used

- **Strategy:** pricing (season, weekend) and cancellation policies.
- **Builder:** invoices with many optional lines.
- **Observer:** housekeeping and notifications on check-in and check-out.
- **State-like enum:** booking lifecycle.

## Real project use

Hotel PMS software (Oyo, Taj systems), hostel booking, co-living and service apartments use this model. Room-night inventory is the same idea used by booking engines that sync with OTAs.

## Common mistakes

- One `occupied` flag instead of per-night availability.
- Off-by-one on nights (check-out day is not a booked night).
- Charges added directly to a total with no line items.
- Allowing check-out without check-in, or two check-ins.

## Interview corner

<details><summary>How do you check room availability for a date range?</summary>
Store booked nights per room (or reservations with dates) and check that none of the requested nights, from check-in up to but not including check-out, is taken, inside a lock or DB constraint.
</details>

<details><summary>How would you model extra services?</summary>
As charge lines attached to the booking (type, description, amount, time), so the invoice is just the sum of lines plus tax.
</details>

<details><summary>How do room types and rooms differ?</summary>
A room type (Deluxe) defines rate and amenities; rooms are physical units of that type. Guests usually book a type, and a specific room is assigned at check-in.
</details>

## Quick revision

- **Availability:** per-night calendar, check-out day excluded.
- **Lifecycle:** RESERVED → CHECKED_IN → CHECKED_OUT or CANCELLED.
- **Billing:** charge lines + tax, built at check-out.
- **Housekeeping:** observer of check-out events.
- **Patterns:** Strategy, Builder, Observer.
