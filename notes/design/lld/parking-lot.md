# Case Study: Parking Lot

> **Level:** Advanced · Design a multi-floor parking lot: spot types, allocation strategy, tickets, pricing, payments and concurrent entry gates.

## In one line

A parking lot system finds a fitting free spot for each vehicle, issues a ticket, and charges the right fee when the vehicle leaves.

## Real-life analogy

A mall parking attendant with a clipboard. They know which spots on each floor are free and what size they are, wave bikes to bike spots and SUVs to large ones, stamp your ticket with the time and charge you on the way out.

## Why it exists

- **Without it:** spot data lives in one big class with `if (vehicle == "car")` everywhere, two gates hand out the same spot, and changing the price rules means editing the core logic.
- **With it:** spots, vehicles, tickets and rules are separate classes, allocation and pricing are swappable strategies, and spot assignment is thread safe.

## How it works

Each numbered step below matches one move in the animation above.

**Park and leave**

1. **Car KA-01-1234** → **Entry gate** (`arrive`): A car arrives at the entry gate.
2. **Entry gate** → **ParkingLot** (`findSpot(CAR)`): The gate asks the lot for a free spot that fits the vehicle type.
3. **ParkingLot** → **SpotStrategy** (`pick spot`): A strategy decides which spot: nearest to the gate, or fill lower floors first.
4. **SpotStrategy** → **Spot F1-C07** (`F1-C07`): The spot is marked occupied atomically so two gates can't give it to two cars.
5. **Entry gate** → **Car KA-01-1234** (`ticket T-981, 10:02`): A ticket records spot and entry time.
6. **Car KA-01-1234** → **Exit gate** (`leave at 13:40`): At the exit the ticket is scanned.
7. **Exit gate** → **Spot F1-C07** (`free spot, ₹80`): A pricing strategy computes the fee (4 started hours × ₹20), payment is taken and the spot is freed.

**Lot full**

8. **Entry gate** → **ParkingLot** (`findSpot(TRUCK)`): A truck arrives.
9. **ParkingLot** → **SpotStrategy** (`no LARGE spot`): No large spot is free. The gate shows FULL for trucks while cars can still enter.

## Small example

```java
import java.util.*;
import java.util.concurrent.*;

enum VehicleType { BIKE, CAR, TRUCK }
enum SpotType { SMALL, COMPACT, LARGE }

record Vehicle(String number, VehicleType type) {}

class Spot {
    final String id; final SpotType type; private Vehicle parked;
    Spot(String id, SpotType type) { this.id = id; this.type = type; }
    boolean fits(VehicleType v) {
        return switch (v) { case BIKE -> true; case CAR -> type != SpotType.SMALL; case TRUCK -> type == SpotType.LARGE; };
    }
    synchronized boolean tryPark(Vehicle v) { if (parked != null || !fits(v.type())) return false; parked = v; return true; }
    synchronized void free() { parked = null; }
}

record Ticket(String id, Vehicle vehicle, Spot spot, long entryMinute) {}

class ParkingLot {
    private final List<Spot> spots = new ArrayList<>();
    private final Map<String, Ticket> active = new ConcurrentHashMap<>();
    private int seq = 0;

    void addSpot(Spot s) { spots.add(s); }

    Optional<Ticket> park(Vehicle v, long minute) {
        for (Spot s : spots) {                    // nearest-first strategy: spots are in distance order
            if (s.tryPark(v)) {
                Ticket t = new Ticket("T" + (++seq), v, s, minute);
                active.put(t.id(), t);
                return Optional.of(t);
            }
        }
        return Optional.empty();
    }

    int exit(String ticketId, long minute) {
        Ticket t = active.remove(ticketId);
        t.spot().free();
        long hours = Math.max(1, (minute - t.entryMinute() + 59) / 60);   // every started hour
        return (int) hours * (t.vehicle().type() == VehicleType.BIKE ? 10 : 20);
    }
}

public class Main {
    public static void main(String[] args) {
        ParkingLot lot = new ParkingLot();
        lot.addSpot(new Spot("F1-S01", SpotType.SMALL));
        lot.addSpot(new Spot("F1-C07", SpotType.COMPACT));
        Ticket t = lot.park(new Vehicle("KA-01-1234", VehicleType.CAR), 0).orElseThrow();
        System.out.println(t.id() + " -> " + t.spot().id);
        System.out.println("truck parked? " + lot.park(new Vehicle("KA-05-9", VehicleType.TRUCK), 5).isPresent());
        System.out.println("fee = " + lot.exit(t.id(), 218));
    }
}
```

**Expected output:**

```text
T1 -> F1-C07
truck parked? false
fee = 80
```

## Hands-on: more code and commands

### 1. Requirements

- Multiple floors, each with SMALL (bikes), COMPACT (cars) and LARGE (trucks, buses) spots.
- Multiple entry and exit gates working at the same time.
- Ticket on entry; fee on exit by duration and vehicle type; pay by cash, card or UPI.
- Display free spots per floor and type.

### 2. Classes

```text
ParkingLot 1──* Floor 1──* Spot (id, SpotType, occupied)
EntryGate / ExitGate ── use ParkingLot
Vehicle (number, VehicleType)          Ticket (id, vehicle, spot, entryTime)
SpotAllocationStrategy  ← NearestFirst, LowestFloorFirst
PricingStrategy         ← HourlyPricing, WeekendPricing
Payment                 ← Cash, Card, Upi
DisplayBoard observes spot changes (Observer)
```

### 3. Strategies

```java
interface SpotAllocationStrategy { Optional<Spot> find(List<Floor> floors, VehicleType type); }
interface PricingStrategy { int fee(Ticket t, Instant exit); }

class HourlyPricing implements PricingStrategy {
    private final Map<VehicleType, Integer> perHour = Map.of(VehicleType.BIKE, 10, VehicleType.CAR, 20, VehicleType.TRUCK, 50);
    public int fee(Ticket t, Instant exit) {
        long minutes = Duration.between(t.entryTime(), exit).toMinutes();
        long hours = Math.max(1, (minutes + 59) / 60);
        return (int) hours * perHour.get(t.vehicle().type());
    }
}
```

### 4. Concurrency

Two gates may pick the same free spot at the same moment. Make "take this spot" atomic: `synchronized tryPark`, an `AtomicBoolean.compareAndSet(false, true)` per spot, or per-type queues of free spots (`ConcurrentLinkedQueue.poll()` gives each spot to exactly one caller).

```java
class FloorSpots {
    private final Map<SpotType, Queue<Spot>> free = new EnumMap<>(SpotType.class);
    Spot take(SpotType t) { return free.get(t).poll(); }        // atomic, O(1)
    void release(Spot s) { free.get(s.type).offer(s); }
}
```

### 5. Extensions

- Reserved and EV charging spots (new SpotType + strategy rule).
- Monthly passes (pricing strategy that returns 0 for pass holders).
- Lost ticket fee, overstay alerts (Observer + scheduler).

## Real project use

Mall and airport parking apps, office parking reservations, and the same allocate-a-slot pattern in warehouse bin allocation and cloud resource scheduling.

## Common mistakes

- `if/else` on vehicle type everywhere instead of `fits()` on the spot or a rule table.
- Hard-coded pricing inside the exit method.
- No thread safety on spot assignment.
- Forgetting the minimum charge and "every started hour" rounding.

## Interview corner

<details><summary>How do you stop two gates assigning the same spot?</summary>
Make taking a spot atomic: a synchronized or compare-and-set tryPark on the spot, or keep free spots in a concurrent queue per type so poll() hands each spot to one caller only.
</details>

<details><summary>Which design patterns fit here?</summary>
Strategy for spot allocation and pricing, Factory for vehicles or spots, Observer for display boards, and Singleton (or a single Spring bean) for the lot.
</details>

<details><summary>How would you add EV charging spots?</summary>
Add an EV spot type with a charger, let the allocation strategy prefer it for electric vehicles, and add a pricing rule for charging time. Existing classes don't change.
</details>

## Quick revision

- **Entities:** ParkingLot, Floor, Spot, Vehicle, Ticket, Gate, Payment.
- **Strategies:** spot allocation and pricing are swappable.
- **Fit rule:** bike anywhere, car in compact or large, truck only in large.
- **Concurrency:** atomic tryPark or concurrent free-spot queues.
- **Fee:** every started hour, minimum one hour, rate by vehicle type.
