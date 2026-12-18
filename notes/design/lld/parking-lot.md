# Case Study: Parking Lot

> **Level:** Advanced · A classic LLD interview: design a parking lot system.

## In one line

A classic LLD interview: design a parking lot system.

## Real-life analogy

Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.

## Why it exists

- **Without it:** Without **Case Study: Parking Lot**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A classic LLD interview: design a parking lot system.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Car KA-01-1234** → **EntryGate** (`arrives`): The vehicle type determines which spot types fit.
2. **EntryGate** → **ParkingLot** (`park(car)`): The gate asks the lot to park the vehicle.
3. **ParkingLot** → **SpotAllocationStrategy** (`find(CAR)`): Allocation rules are a pluggable strategy.
4. **SpotAllocationStrategy** → **Spot F1-C07** (`F1-C07 free`): The spot is claimed atomically so two gates can't take it.
5. **Spot F1-C07** → **DisplayBoard** (`CAR free: 41 → 40`): Observers update the display board.
6. **ParkingLot** → **Ticket #T88** (`issue ticket`): Ticket records vehicle, spot and entry time.

## Small example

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

**Expected output:** Runs cleanly and confirms the expected behaviour for Case Study: Parking Lot.

## Hands-on: more code and commands

### 3. Key code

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

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Case Study: Parking Lot** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Case Study: Parking Lot** locally.
- Copying a snippet from the internet without checking how **Case Study: Parking Lot** behaves under real production load.

## Interview corner

<details><summary>Explain Case Study: Parking Lot in simple words.</summary>
A classic LLD interview: design a parking lot system. Think of it like this: Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.
</details>

<details><summary>When would you use Case Study: Parking Lot in a real backend project?</summary>
In a real feature PR (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes. Use it when the trade-off clearly beats a simpler approach.
</details>

<details><summary>What is one common mistake teams make with Case Study: Parking Lot?</summary>
Skipping the basics of Case Study: Parking Lot and jumping straight into advanced tuning before measuring. Always test the happy path and the failure path before shipping.
</details>

## Quick revision

- **What it is:** A classic LLD interview: design a parking lot system.
- Requirements → entities → relationships → core flows.
- Strategy for allocation/pricing, Observer for boards, State for tickets.
- Handle concurrent gates safely.
- Multiple **floors**, each with spots of types **BIKE, CAR, LARGE** (bus/truck), plus EV charging spots.

<details><summary>Quick comparison table (extra reference)</summary>

| Need | Choice |
|---|---|
| Different allocation rules | **Strategy** (SpotAllocationStrategy) |
| Different pricing / payment methods | **Strategy** |
| Display boards update when spots change | **Observer** |
| Create vehicle/spot objects | **Factory** |
| One lot instance | **Singleton** (or a single Spring bean) |
| Ticket lifecycle ACTIVE → PAID → CLOSED | **State** / enum |
| Extensible vehicle types | OCP via new subclasses + config |

</details>
