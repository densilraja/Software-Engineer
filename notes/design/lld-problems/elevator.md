# Design an Elevator System

> **Level:** Intermediate · Design elevators for a building: hall and car calls, a dispatcher that picks the best car, LOOK scheduling within a car, states and safety.

## In one line

An elevator system assigns each floor request to the most suitable car and lets each car serve its stops in one direction before turning around.

## Real-life analogy

A lift operator in an old office building. People on different floors press buttons; the operator doesn't zig-zag between them in the order they were pressed. They go up serving every requested floor on the way, then come down serving the rest.

## Why it exists

- **Without it:** requests are served first-come-first-served, the car zig-zags between floors, and every car rushes to the same call.
- **With it:** a dispatcher sends one car per call based on cost, and each car sweeps in one direction (LOOK), which cuts travel and waiting time.

## How it works

Each numbered step below matches one move in the animation above.

1. **Hall call** → **Dispatcher** (`request(7, UP)`): Someone on floor 7 wants to go up.
2. **Dispatcher** → **Elevator 2** (`cost: wrong direction`): Elevator 2 is moving down, away from the request: high cost.
3. **Dispatcher** → **Elevator 1** (`assign`): Elevator 1 is below 7 and already going up: lowest cost.
4. **Elevator 1** → **Stops (sorted)** (`add 7`): The stop is added to the up-set, kept sorted.
5. **Car call** → **Elevator 1** (`press 10`): Inside the car, a passenger presses 10.
6. **Elevator 1** → **Stops (sorted)** (`serve 5 → 7 → 10`): LOOK algorithm: serve all stops in the current direction, then reverse. No zig-zagging.

## Small example

```java
import java.util.*;

enum Direction { UP, DOWN, IDLE }

class Elevator {
    final int id; int floor; Direction dir = Direction.IDLE;
    final TreeSet<Integer> up = new TreeSet<>(), down = new TreeSet<>();
    Elevator(int id, int floor) { this.id = id; this.floor = floor; }

    void addStop(int f) { if (f > floor) up.add(f); else if (f < floor) down.add(f); }

    List<Integer> runAll() {                          // LOOK: finish current direction, then reverse
        List<Integer> served = new ArrayList<>();
        if (dir == Direction.IDLE) dir = !up.isEmpty() ? Direction.UP : Direction.DOWN;
        while (!up.isEmpty() || !down.isEmpty()) {
            if (dir == Direction.UP && !up.isEmpty()) { floor = up.pollFirst(); served.add(floor); }
            else if (dir == Direction.DOWN && !down.isEmpty()) { floor = down.pollLast(); served.add(floor); }
            else dir = dir == Direction.UP ? Direction.DOWN : Direction.UP;
        }
        dir = Direction.IDLE;
        return served;
    }

    int cost(int requestFloor, Direction want) {
        int dist = Math.abs(floor - requestFloor);
        boolean onTheWay = (dir == Direction.UP && want == Direction.UP && requestFloor >= floor)
                        || (dir == Direction.DOWN && want == Direction.DOWN && requestFloor <= floor);
        return dir == Direction.IDLE || onTheWay ? dist : dist + 20;   // penalty for wrong direction
    }
}

class Dispatcher {
    final List<Elevator> cars;
    Dispatcher(List<Elevator> cars) { this.cars = cars; }
    Elevator assign(int floor, Direction want) {
        Elevator best = cars.stream().min(Comparator.comparingInt(e -> e.cost(floor, want))).orElseThrow();
        best.addStop(floor);
        return best;
    }
}

public class Main {
    public static void main(String[] args) {
        Elevator e1 = new Elevator(1, 3), e2 = new Elevator(2, 9);
        e1.dir = Direction.UP; e2.dir = Direction.DOWN;
        Dispatcher d = new Dispatcher(List.of(e1, e2));
        System.out.println("call 7 UP -> elevator " + d.assign(7, Direction.UP).id);
        e1.addStop(5); e1.addStop(10); e1.addStop(1);
        System.out.println("elevator 1 serves " + e1.runAll());
    }
}
```

**Expected output:**

```text
call 7 UP -> elevator 1
elevator 1 serves [5, 7, 10, 1]
```

## Hands-on: more code and commands

### 1. Requirements

- N elevators, M floors; hall calls (floor + direction) and car calls (destination inside the car).
- Pick the best elevator per hall call; serve stops efficiently.
- Capacity/weight limit, door open/close, emergency stop, maintenance mode.
- Display current floor and direction.

### 2. Classes

```text
Building (floors, elevators, dispatcher)
ElevatorCar (id, currentFloor, direction, state, upStops, downStops, capacity)
ElevatorState: IDLE, MOVING_UP, MOVING_DOWN, DOORS_OPEN, MAINTENANCE
Request (floor, direction, type HALL/CAR)
Dispatcher ── DispatchStrategy ← NearestCar, LeastLoaded, ZoneBased
Door, Display, Button (hall and car panels)
```

### 3. Scheduling algorithms

| Algorithm | Idea | Problem |
|---|---|---|
| FCFS | serve in arrival order | zig-zags, slow |
| SSTF | nearest stop next | far floors can starve |
| SCAN | go to the end, then reverse | travels to the top even if no one is there |
| **LOOK** | reverse after the last stop in this direction | good balance; used here |

### 4. Running each car on its own thread

```java
class ElevatorWorker implements Runnable {
    private final ElevatorCar car;
    public void run() {
        while (true) {
            Integer next;
            synchronized (car) {
                while ((next = car.nextStop()) == null) car.wait();   // idle until a stop is added
            }
            car.moveTo(next);        // one floor per tick, updating display
            car.openDoors();         // dwell, then close
        }
    }
}
// Dispatcher calls car.addStop(f) inside synchronized(car) and then car.notifyAll().
```

### 5. Patterns used

- **State:** car states (idle, moving, doors open, maintenance).
- **Strategy:** dispatch policy.
- **Observer:** displays and buttons react to car movement.
- **Command:** requests as objects queued per car.

## Real project use

Building management systems, warehouse robots and disk-head scheduling in operating systems use the same SCAN/LOOK ideas. Destination dispatch (choose your floor in the lobby) is a modern dispatch strategy.

## Common mistakes

- First-come-first-served stop ordering.
- Sending every free car to every call.
- Shared stop lists modified by several threads without locking.
- No handling for full cars or maintenance mode.

## Interview corner

<details><summary>How does a car decide its next stop?</summary>
Keep stops in two sorted sets, above and below. Serve the nearest stop in the current direction; when none remain in that direction, reverse (LOOK).
</details>

<details><summary>How do you choose which elevator answers a hall call?</summary>
Compute a cost per car: distance, plus a penalty if it is moving away or in the opposite direction, plus load. Assign to the lowest cost. Make it a Strategy so policies can change.
</details>

<details><summary>How do you handle concurrency?</summary>
Each car has its own worker thread; the dispatcher adds stops under the car's lock and signals it. Only the worker moves the car, so state changes don't race.
</details>

## Quick revision

- **Calls:** hall (floor + direction) and car (destination).
- **Per car:** sorted up and down stop sets, LOOK scheduling.
- **Dispatcher:** lowest-cost car (distance + direction penalty + load).
- **States:** idle, moving up/down, doors open, maintenance.
- **Threads:** one worker per car, stops added under lock.
