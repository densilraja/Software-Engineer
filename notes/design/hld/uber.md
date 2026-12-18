# Design: Uber (Ride Hailing)

> **Level:** Advanced · A full design of a ride-hailing app: live driver locations, geospatial indexing, matching, trip state, surge pricing and failure handling.

## In one line

A ride-hailing system tracks every driver's location in memory, finds the best nearby available driver for a rider, and moves the trip through a strict state machine until payment.

## Real-life analogy

An auto stand manager with a big map on the wall. Every few seconds each auto driver radios their position and a pin moves on the map. When a passenger walks up, the manager looks only at the pins in the nearby squares, calls the closest free driver, and if they don't answer, calls the next one.

## Why it exists

- **Without it:** you would search a database table of a million drivers with a distance formula on every request, and two riders could be given the same driver.
- **With it:** location updates go to an in-memory geo index split into cells, matching looks only at nearby cells, and a lock makes sure each driver gets one offer at a time.
- **Why interviewers love it:** it combines very high write rates, geospatial search, real-time push and a state machine with money at the end.

## How it works

Each numbered step below matches one move in the animation above.

**Driver locations**

1. **Driver app** → **Location service** (`lat, lng, heading`): Every online driver sends a location ping every few seconds. With 1M drivers that is about 250k writes per second.
2. **Location service** → **Geo index** (`update cell`): The driver is placed in a hexagon cell (H3) in memory. Old pings are simply overwritten; history goes to Kafka for analytics.

**Request and match**

3. **Rider app** → **Trip service** (`POST /trips`): The rider asks for a ride from A to B.
4. **Trip service** → **Pricing** (`quote`): Pricing estimates the fare from distance, time and the surge multiplier for that cell.
5. **Trip service** → **Trips DB** (`trip REQUESTED`): A trip row is created in state REQUESTED.
6. **Trip service** → **Matching service** (`find driver`): The trip is handed to matching.
7. **Matching service** → **Geo index** (`nearby cells`): Matching reads drivers in the rider's cell and its neighbour rings, filtered to available drivers.
8. **Matching service** (`rank by ETA`): Candidates are ranked by road ETA, not straight-line distance.
9. **Matching service** → **Push / socket** (`offer to best driver`): The offer goes to one driver at a time with a 15 second timeout, and the driver is locked so two riders can't get them.
10. **Push / socket** → **Driver app** (`accept?`): The driver accepts. Matching marks them busy.
11. **Matching service** → **Trip service** (`ACCEPTED`): The trip moves to ACCEPTED and the rider sees the car on the map.

**Driver declines**

12. **Matching service** → **Push / socket** (`offer`): The best driver gets the offer.
13. **Driver app** → **Push / socket** (`no answer 15s`): The offer times out. The lock on that driver is released.
14. **Matching service** → **Geo index** (`next candidate`): Matching tries the next driver, widening the search radius if needed.

## Small example

Redis has built-in geo commands that are enough for a first version.

```bash
redis-cli GEOADD drivers:available 77.5946 12.9716 driver:17
redis-cli GEOADD drivers:available 77.6010 12.9750 driver:42
redis-cli GEOADD drivers:available 77.7000 13.0500 driver:99
redis-cli GEOSEARCH drivers:available FROMLONLAT 77.5950 12.9720 BYRADIUS 2 km ASC WITHDIST COUNT 5
```

**Expected output:**

```text
1) 1) "driver:17"
   2) "0.0621"
2) 1) "driver:42"
   2) "0.7309"
```

driver:99 is about 14 km away, so it is outside the 2 km radius and not returned.

## Hands-on: more code and commands

### 1. Requirements

**Functional**
- Drivers go online and share their location.
- Riders see nearby cars, get a fare estimate and request a ride.
- The system matches a driver, tracks the trip live and charges at the end.

**Non-functional**
- Match within a few seconds; location on the rider's map updates every few seconds.
- A driver is never assigned to two trips; a trip is never charged twice.
- High availability per city; a failure in one city should not affect others.

### 2. Estimates

```text
Online drivers at peak: 1M, ping every 4 s      → 250k location writes/s
Rides: 20M/day                                   ≈ 230 trip requests/s (peak ~2k/s)
Location payload: ~100 bytes → 25 MB/s ingest (keep latest in memory, history to Kafka/S3)
Geo index memory: 1M drivers × ~200 bytes        ≈ 200 MB, fits in memory per region
```

### 3. API

```http
POST  /api/drivers/me/location   {"lat": 12.97, "lng": 77.59, "heading": 90, "status": "AVAILABLE"}
GET   /api/estimate?from=12.97,77.59&to=12.93,77.62     → {"fare": 240, "surge": 1.3, "eta": 4}
POST  /api/trips                 {"pickup": {...}, "drop": {...}, "estimateId": "est_91"}
POST  /api/trips/{id}/accept     (driver)
POST  /api/trips/{id}/start | /complete | /cancel
WS    /ws  (live driver position, trip status, offers to drivers)
```

### 4. Geospatial index options

| Option | Idea | Notes |
|---|---|---|
| **Geohash** | Encode lat/lng into a string; nearby places share a prefix | Simple, works with Redis GEO; cell edges need neighbour lookups |
| **Quadtree** | Split the map into 4 squares until each has few drivers | Adapts to dense cities; harder to update at 250k writes/s |
| **H3 hexagons** (Uber) | Fixed hexagon cells at many resolutions | Every neighbour is the same distance away; easy "k rings" search |

Keep the index **in memory**, sharded by city or region. Write each ping to the index (overwrite) and also to Kafka for analytics and ETA models.

### 5. Data model

```sql
CREATE TABLE trips (
  id           UUID PRIMARY KEY,
  rider_id     BIGINT NOT NULL,
  driver_id    BIGINT,
  status       VARCHAR(16) NOT NULL,      -- REQUESTED, ACCEPTED, ARRIVED, STARTED, COMPLETED, CANCELLED
  pickup       GEOGRAPHY, dropoff GEOGRAPHY,
  fare_estimate NUMERIC(10,2), surge NUMERIC(3,2),
  version      INT NOT NULL DEFAULT 0,     -- optimistic locking
  created_at   TIMESTAMP NOT NULL
);
-- Live state: Redis   driver:{id} → {status, lat, lng, cell, tripId}
```

### 6. Trip state machine

```java
public enum TripStatus {
    REQUESTED, ACCEPTED, ARRIVED, STARTED, COMPLETED, CANCELLED;

    private static final Map<TripStatus, Set<TripStatus>> NEXT = Map.of(
        REQUESTED, Set.of(ACCEPTED, CANCELLED),
        ACCEPTED,  Set.of(ARRIVED, CANCELLED),
        ARRIVED,   Set.of(STARTED, CANCELLED),
        STARTED,   Set.of(COMPLETED),
        COMPLETED, Set.of(),
        CANCELLED, Set.of());

    public boolean canMoveTo(TripStatus to) { return NEXT.get(this).contains(to); }
}

@Transactional
public Trip accept(UUID tripId, long driverId) {
    Trip t = trips.findById(tripId).orElseThrow();
    if (!t.getStatus().canMoveTo(TripStatus.ACCEPTED)) throw new IllegalStateException("Trip already " + t.getStatus());
    t.setDriverId(driverId);
    t.setStatus(TripStatus.ACCEPTED);
    return t;   // @Version makes a second concurrent accept fail with OptimisticLockException
}
```

### 7. Matching without double assignment

```java
public Optional<Long> offer(UUID tripId, List<Long> candidatesByEta) {
    for (Long driver : candidatesByEta) {
        // lock the driver for this offer only; expires if they don't answer
        Boolean locked = redis.opsForValue().setIfAbsent("lock:driver:" + driver, tripId.toString(), Duration.ofSeconds(15));
        if (!Boolean.TRUE.equals(locked)) continue;          // someone else is offering to them
        push.sendOffer(driver, tripId);
        if (waitForAccept(driver, tripId, Duration.ofSeconds(15))) return Optional.of(driver);
        redis.delete("lock:driver:" + driver);
    }
    return Optional.empty();   // widen radius or tell the rider "no cars"
}
```

### 8. Surge pricing

- Each H3 cell keeps a rolling count of open requests (demand) and available drivers (supply).
- Every minute a job computes `surge = f(demand / supply)` per cell, capped, and smoothed so it doesn't jump around.
- The estimate locks the price for a few minutes (`estimateId`) so the rider pays what they saw.

### 9. Failure modes and trade-offs

- **Location service overloaded:** drop or sample pings (an old location for 8 seconds is fine); never block the driver app.
- **Matching instance dies mid-offer:** the driver lock has a TTL, and a sweeper re-queues trips stuck in REQUESTED.
- **Network loss during the trip:** the driver app records the route locally and uploads it later; the fare is computed from the uploaded route.
- **Region isolation:** each city's matching runs in its own cell of infrastructure, so one city's outage doesn't spread.

## Real project use

The same ideas power food delivery (Swiggy, Zomato rider assignment), quick commerce delivery partners, and "find nearest store" features. A Redis GEO set plus a state machine in Postgres is a solid first production version.

## Common mistakes

- Storing every location ping in a relational database row.
- Searching by straight-line distance only, ignoring roads and ETA.
- Offering one trip to many drivers at once without a lock, so two accept the same ride or one driver gets two rides.
- Letting the trip status jump between any states, which breaks billing.
- One global index for the whole world instead of sharding by region.

## Interview corner

<details><summary>How do you find nearby drivers quickly?</summary>
Bucket drivers into geo cells (geohash or H3) in an in-memory index sharded by region. Look up the rider's cell and its neighbouring rings, filter to available drivers, then rank the few candidates by road ETA.
</details>

<details><summary>How do you handle 250k location updates per second?</summary>
Treat them as overwrites of the latest position in memory, not inserts into a database. Batch and send the history to Kafka for analytics. Accept that some pings are dropped under load.
</details>

<details><summary>How do you stop a driver getting two trips?</summary>
Offer to one driver at a time with a short-lived lock (Redis SET NX with a TTL), and make the accept a state transition guarded by optimistic locking, so only one transition from REQUESTED to ACCEPTED can succeed.
</details>

<details><summary>How does surge pricing work?</summary>
Per cell, compare open requests with available drivers over the last few minutes, map the ratio to a capped multiplier, smooth it over time, and lock the quoted price for the rider for a short window.
</details>

## Quick revision

- **Locations:** pings every few seconds overwrite the latest position in an in-memory geo index.
- **Geo index:** geohash, quadtree or H3 cells; search the rider's cell plus neighbours.
- **Matching:** rank by ETA, offer to one driver at a time with a TTL lock.
- **Trip:** strict state machine with optimistic locking on transitions.
- **Surge:** demand vs supply per cell, capped, smoothed, price locked at estimate time.
- **Resilience:** shard by city, TTLs on locks, sweeper for stuck trips.
