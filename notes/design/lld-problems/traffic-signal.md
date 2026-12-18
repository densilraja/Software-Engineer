# Design a Traffic Signal Control System

> **Level:** Beginner · Design traffic signals at a junction: signal states and timings, a controller that never shows conflicting greens, sensors and emergency override.

## In one line

A traffic controller cycles each road's signal through green, yellow and red in a safe order, adjusting timings and giving priority to emergencies.

## Real-life analogy

A traffic policeman at a busy junction. He lets one direction go, raises his hand for "slow down", stops them, waits a moment for the junction to clear, then waves the next direction. If an ambulance comes, he stops everyone else first.

## Why it exists

- **Without it:** timing and safety rules are scattered, and a bug could show green to two crossing roads.
- **With it:** each signal is a simple state machine, and one controller owns the order and the safety check.

## How it works

Each numbered step below matches one move in the animation above.

**Normal cycle**

1. **JunctionController** → **North-South** (`GREEN 30s`): North-South gets green. Every signal is a small state machine: GREEN → YELLOW → RED.
2. **JunctionController** → **North-South** (`YELLOW 5s`): Before switching, yellow gives cars time to clear.
3. **JunctionController** → **Safety check** (`all red 2s`): A short all-red phase, and a check that no two conflicting directions are green.
4. **JunctionController** → **East-West** (`GREEN`): East-West gets its turn.
5. **Traffic sensor** → **JunctionController** (`EW queue = 40 cars`): Sensors can stretch green time for the busier road (a timing strategy).

**Emergency**

6. **Ambulance** → **JunctionController** (`override: from south`): An emergency vehicle requests priority.
7. **JunctionController** → **East-West** (`YELLOW → RED`): Cross traffic is stopped safely, never instantly.
8. **JunctionController** → **North-South** (`GREEN`): The ambulance's direction gets green, then the normal cycle resumes.

## Small example

```java
import java.util.*;

enum Light { GREEN, YELLOW, RED }

class Signal {
    final String road; Light light = Light.RED;
    Signal(String road) { this.road = road; }
}

class JunctionController {
    private final List<Signal> signals;
    private final Map<Light, Integer> seconds = Map.of(Light.GREEN, 30, Light.YELLOW, 5);
    private int t = 0;
    JunctionController(List<Signal> signals) { this.signals = signals; }

    void runCycle() {
        for (Signal s : signals) {
            set(s, Light.GREEN); t += seconds.get(Light.GREEN);
            set(s, Light.YELLOW); t += seconds.get(Light.YELLOW);
            set(s, Light.RED); t += 2;                       // all-red clearance
        }
    }

    private void set(Signal s, Light l) {
        if (l == Light.GREEN && signals.stream().anyMatch(o -> o != s && o.light != Light.RED))
            throw new IllegalStateException("conflicting green!");
        s.light = l;
        System.out.println("t=" + t + "s " + s.road + " " + l);
    }
}

public class Main {
    public static void main(String[] args) {
        new JunctionController(List.of(new Signal("North-South"), new Signal("East-West"))).runCycle();
    }
}
```

**Expected output:**

```text
t=0s North-South GREEN
t=30s North-South YELLOW
t=35s North-South RED
t=37s East-West GREEN
t=67s East-West YELLOW
t=72s East-West RED
```

## Hands-on: more code and commands

### 1. Requirements

- A junction has 2 to 4 roads, each with a signal (and optional pedestrian signal).
- Configurable green, yellow and all-red durations per road and time of day.
- Never show green to conflicting directions.
- Sensors can extend green for busy roads; emergency vehicles get priority; manual override by police.

### 2. Classes

```text
Junction 1──* Road 1──1 Signal (state: GREEN/YELLOW/RED)
JunctionController (phases, timer, safety check)
Phase (set of roads that may be green together, duration)
TimingStrategy  ← FixedTiming, SensorAdaptiveTiming, PeakHourTiming
EmergencyHandler (override)        Sensor → controller (Observer)
```

### 3. Adaptive timing as a strategy

```java
interface TimingStrategy { int greenSeconds(Road road); }

class SensorAdaptiveTiming implements TimingStrategy {
    public int greenSeconds(Road road) {
        int base = 20, perCar = 1, max = 60;
        return Math.min(max, base + road.queueLength() * perCar);
    }
}
```

### 4. Emergency override with a scheduled executor

```java
class Controller {
    private final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor();
    private volatile boolean emergency;

    void emergency(Road from) {
        emergency = true;
        timer.execute(() -> {                     // same single thread as the cycle, so no race
            currentGreen().ifPresent(s -> { s.set(Light.YELLOW); sleep(3); s.set(Light.RED); });
            from.signal().set(Light.GREEN);
        });
        timer.schedule(() -> emergency = false, 45, TimeUnit.SECONDS);
    }
}
```

Running all transitions on one thread (or under one lock) means two transitions can never interleave.

### 5. Patterns used

- **State:** each signal's light.
- **Strategy:** timing rules.
- **Observer:** sensors and emergency detectors notify the controller.
- **Singleton:** one controller per junction.

## Real project use

Smart city traffic systems (adaptive signals in Bengaluru, Pune), railway level crossing controllers and factory conveyor interlocks use the same "phases plus safety check" design.

## Common mistakes

- Switching straight from green to red, or with no all-red gap.
- Letting several threads change signals at once.
- Timings hard-coded in the controller.
- Emergency override that never returns to the normal cycle.

## Interview corner

<details><summary>How do you guarantee two crossing roads are never green?</summary>
Group compatible roads into phases, change lights only through the controller, check before setting green that every conflicting signal is red, and run transitions on a single thread or under one lock.
</details>

<details><summary>How would you support adaptive timings?</summary>
Put the duration calculation behind a TimingStrategy interface. A sensor-based strategy reads queue lengths and returns a capped green time; switching strategy needs no change to the controller.
</details>

<details><summary>How does emergency override work?</summary>
The controller ends the current green safely through yellow and red, gives green to the emergency direction, then resumes the normal cycle after a timeout or when the vehicle has passed.
</details>

## Quick revision

- **Signal:** GREEN → YELLOW → RED state machine.
- **Controller:** owns phase order and the "no conflicting greens" check.
- **Timing:** Strategy (fixed, adaptive, peak hour).
- **Emergency:** safe stop of cross traffic, then priority green.
- **Threads:** one thread or lock for all transitions.
