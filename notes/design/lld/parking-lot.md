# Case Study: Parking Lot

> A classic LLD interview: design a parking lot system. The goal is to show requirement gathering, clean classes, SOLID, and the right patterns, not to write every line.

## 1. Clarify requirements
- Multiple **floors**, each with spots of types **BIKE, CAR, LARGE** (bus/truck), plus EV charging spots.
- Vehicles get a **ticket** at the entry gate; pay at exit by **hourly rate** per vehicle type.
- Show free spots per floor/type on a display board.
- Multiple entry/exit gates operating concurrently.
- Out of scope (say so): reservations, valet, license plate recognition.

## 2. Core entities
```text
ParkingLot (singleton per site) ── floors: List<Floor>
Floor ── spots: Map<SpotType, List<Spot>>, DisplayBoard
Spot { id, type, occupiedBy: Vehicle? }
Vehicle (abstract) → Bike, Car, Truck   { plate, type }
Ticket { id, vehicle, spot, entryTime, exitTime, status }
EntryGate, ExitGate
SpotAllocationStrategy (interface) → NearestFirst, FloorByFloor, EVPreferred
PricingStrategy (interface) → HourlyPricing, WeekendPricing
Payment { ticket, amount, method, status }
```

## 3. Key code
```java
enum SpotType { BIKE, CAR, LARGE }

interface SpotAllocationStrategy { Optional<Spot> find(List<Floor> floors, VehicleType t); }

class ParkingLot {
  private final List<Floor> floors;
  private final SpotAllocationStrategy allocator;
  private final PricingStrategy pricing;

  public synchronized Ticket park(Vehicle v) {               // or per-floor locks / CAS on spot
    Spot spot = allocator.find(floors, v.type()).orElseThrow(LotFullException::new);
    spot.assign(v);
    return Ticket.issue(v, spot, Instant.now());
  }
  public Receipt exit(Ticket t, PaymentMethod method) {
    Money due = pricing.price(t, Instant.now());
    method.pay(due);                                         // strategy for UPI/card/cash
    t.spot().release();
    return t.close(due);
  }
}

class HourlyPricing implements PricingStrategy {
  private final Map<VehicleType, Money> perHour = Map.of(BIKE, inr(20), CAR, inr(50), LARGE, inr(100));
  public Money price(Ticket t, Instant exit) {
    long hours = Math.max(1, (long) Math.ceil(Duration.between(t.entryTime(), exit).toMinutes() / 60.0));
    return perHour.get(t.vehicle().type()).times(hours);
  }
}
```

## 4. Patterns and principles used
| Need | Choice |
|---|---|
| Different allocation rules | **Strategy** (SpotAllocationStrategy) |
| Different pricing / payment methods | **Strategy** |
| Display boards update when spots change | **Observer** |
| Create vehicle/spot objects | **Factory** |
| One lot instance | **Singleton** (or a single Spring bean) |
| Ticket lifecycle ACTIVE → PAID → CLOSED | **State** / enum |
| Extensible vehicle types | OCP via new subclasses + config |

## 5. Concurrency
Two gates must not assign the same spot: lock per spot type/floor, `AtomicBoolean` compare-and-set on `spot.occupied`, or a DB row update `WHERE occupied = false`.

## 6. Extensions to discuss
EV charging spots, reservations, monthly passes, sensors updating occupancy, persistence schema (tickets, spots, payments), scaling to many lots (a service per site + central reporting).

## Interview tips
Ask questions first, list entities, draw the class diagram, code the core flows (park, exit, pricing), then talk about concurrency and extensibility.

## Quick recap
- Requirements → entities → relationships → core flows.
- Strategy for allocation/pricing, Observer for boards, State for tickets.
- Handle concurrent gates safely.
