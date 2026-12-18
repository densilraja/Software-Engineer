# Design a Ride-Sharing Service like Uber (LLD)

> **Level:** Advanced · The class-level design of Uber: riders, drivers, vehicles, ride state machine, matching and fare strategies, concurrency on drivers, ratings and payments.

## In one line

At class level, Uber is a RideService that uses a matching strategy to reserve one driver, moves a Ride through strict states, and uses a fare strategy to price it.

## Real-life analogy

A taxi stand manager with a notebook. They know which drivers are free and where, pick the closest one for each customer, write down when the trip starts and ends, and use the rate card to compute the fare.

## Why it exists

- **Without it:** matching, pricing and state changes live in one method; two requests get the same driver; changing surge rules means editing booking code.
- **With it:** matching and pricing are strategies, the driver is reserved atomically, and the ride's state machine rejects invalid transitions.

## How it works

Each numbered step below matches one move in the animation above.

1. **Rider** → **RideService** (`request(pickup, drop, SEDAN)`): The rider requests a ride type.
2. **RideService** → **MatchingStrategy** (`find driver`): A matching strategy picks a driver; it can be swapped for rating-based or batch matching.
3. **MatchingStrategy** → **Driver** (`nearest SEDAN`): The driver is reserved atomically so no other ride gets them.
4. **RideService** → **Ride** (`REQUESTED → ACCEPTED`): The ride moves through allowed states only.
5. **Ride** → **FareStrategy** (`COMPLETED: 12 km, 28 min`): At completion, a fare strategy computes the price (with surge if any).
6. **FareStrategy** → **Rider** (`₹318`): The rider pays and both rate each other; the driver becomes AVAILABLE again.

## Small example

```java
import java.util.*;
import java.util.concurrent.atomic.AtomicReference;

enum DriverStatus { AVAILABLE, ON_TRIP }
enum RideStatus { REQUESTED, ACCEPTED, STARTED, COMPLETED, CANCELLED }

record Location(double x, double y) { double dist(Location o) { return Math.hypot(x - o.x, y - o.y); } }

class Driver {
    final String name; final Location loc;
    final AtomicReference<DriverStatus> status = new AtomicReference<>(DriverStatus.AVAILABLE);
    Driver(String name, Location loc) { this.name = name; this.loc = loc; }
    boolean reserve() { return status.compareAndSet(DriverStatus.AVAILABLE, DriverStatus.ON_TRIP); }
}

interface MatchingStrategy { Optional<Driver> match(Location pickup, List<Driver> drivers); }
class NearestDriver implements MatchingStrategy {
    public Optional<Driver> match(Location p, List<Driver> ds) {
        return ds.stream().filter(d -> d.status.get() == DriverStatus.AVAILABLE)
                 .sorted(Comparator.comparingDouble(d -> d.loc.dist(p)))
                 .filter(Driver::reserve).findFirst();          // reserve atomically, skip if taken
    }
}

interface FareStrategy { int fare(double km, int minutes); }
class StandardFare implements FareStrategy {
    private final double surge; StandardFare(double surge) { this.surge = surge; }
    public int fare(double km, int minutes) { return (int) Math.round((50 + 12 * km + 2 * minutes) * surge); }
}

class Ride {
    RideStatus status = RideStatus.REQUESTED; final Driver driver;
    Ride(Driver d) { driver = d; status = RideStatus.ACCEPTED; }
    void moveTo(RideStatus next) {
        boolean ok = switch (status) {
            case ACCEPTED -> next == RideStatus.STARTED || next == RideStatus.CANCELLED;
            case STARTED -> next == RideStatus.COMPLETED;
            default -> false;
        };
        if (!ok) throw new IllegalStateException(status + " -> " + next);
        status = next;
        if (next == RideStatus.COMPLETED || next == RideStatus.CANCELLED) driver.status.set(DriverStatus.AVAILABLE);
    }
}

public class Main {
    public static void main(String[] args) {
        List<Driver> drivers = List.of(new Driver("Raju", new Location(2, 2)), new Driver("Imran", new Location(1, 0)));
        MatchingStrategy m = new NearestDriver();
        Ride r1 = new Ride(m.match(new Location(0, 0), drivers).orElseThrow());
        Ride r2 = new Ride(m.match(new Location(0, 0), drivers).orElseThrow());
        System.out.println("ride 1: " + r1.driver.name + ", ride 2: " + r2.driver.name);
        System.out.println("third rider matched? " + m.match(new Location(0, 0), drivers).isPresent());
        r1.moveTo(RideStatus.STARTED); r1.moveTo(RideStatus.COMPLETED);
        System.out.println("fare " + new StandardFare(1.2).fare(12, 28) + ", " + r1.driver.name + " is " + r1.driver.status.get());
        try { r2.moveTo(RideStatus.COMPLETED); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }
    }
}
```

**Expected output:**

```text
ride 1: Imran, ride 2: Raju
third rider matched? false
fare 300, Imran is AVAILABLE
ACCEPTED -> COMPLETED
```

## Hands-on: more code and commands

### 1. Requirements

- Riders request rides by type (auto, mini, sedan) from pickup to drop.
- Drivers go online/offline and update location; each has a vehicle.
- Match a nearby available driver; driver accepts or declines.
- Ride states with start OTP, live tracking, cancel with fee rules.
- Fare by distance, time, type and surge; payment by cash, card or UPI; two-way ratings.

### 2. Classes

```text
Rider (id, name, rating, paymentMethods)    Driver (id, name, vehicle, location, status, rating)
Vehicle (number, type AUTO/MINI/SEDAN/SUV)  Location (lat, lng)
Ride (id, rider, driver, pickup, drop, type, status, otp, startedAt, endedAt, fare)
RideStatus: REQUESTED, ACCEPTED, ARRIVED, STARTED, COMPLETED, CANCELLED
MatchingStrategy ← NearestDriver, HighestRated, BatchedMatching
FareStrategy ← StandardFare, SurgeFare, PoolFare      CancellationPolicy
RideService (request, accept, start, complete, cancel)   PaymentService   RatingService
```

### 3. Start with OTP and cancel fee

```java
void start(Ride ride, String otp) {
    if (!ride.otp().equals(otp)) throw new IllegalArgumentException("wrong OTP");
    ride.moveTo(RideStatus.STARTED);
}

int cancellationFee(Ride ride, Instant now) {
    if (ride.status() == RideStatus.REQUESTED) return 0;
    long mins = Duration.between(ride.acceptedAt(), now).toMinutes();
    return mins < 3 ? 0 : 50;            // free within 3 minutes of acceptance
}
```

### 4. Patterns used

- **Strategy:** matching, fare, cancellation policies.
- **State:** ride lifecycle (enum transitions or State classes).
- **Observer:** notify rider and driver on every state change.
- **Factory:** vehicle types and fare strategies per city.

## Real project use

Ola, Uber, Rapido and delivery-partner assignment in Swiggy and Zepto use this core. For geo indexing, surge and scale see the [Uber HLD](#lesson=hld/uber) lesson.

## Common mistakes

- Picking the nearest driver without atomically reserving them.
- Ride status as a free string with no transition rules.
- Fare and matching logic hard-coded inside RideService.
- Forgetting to make the driver available again after completion or cancel.

## Interview corner

<details><summary>How do you stop two riders getting the same driver?</summary>
Reserve the driver atomically, for example compareAndSet on the driver's status (or SET NX in Redis, or a conditional UPDATE). If the reserve fails, try the next candidate.
</details>

<details><summary>Where do design patterns fit in this design?</summary>
Strategy for matching, fares and cancellation; State for the ride lifecycle; Observer for notifications; Factory for vehicle types. Each can change without touching RideService.
</details>

<details><summary>How is the LLD different from the HLD version?</summary>
The LLD focuses on classes, states and concurrency inside one service. The HLD covers geo indexing at 250k location updates per second, sharding by city, real-time push and surge computation across many services.
</details>

## Quick revision

- **Core:** Rider, Driver, Vehicle, Ride, RideService.
- **Matching:** Strategy + atomic driver reserve.
- **Ride states:** REQUESTED → ACCEPTED → STARTED → COMPLETED / CANCELLED.
- **Fare:** Strategy (distance, time, type, surge).
- **Free driver:** on completion or cancel.
