# Design a Snake and Ladder Game

> **Level:** Advanced · Design Snake and Ladder: board with snakes and ladders as jumps, dice strategy, turn queue, exact-finish rule, multiple players and extensibility.

## In one line

Snake and Ladder is a 100-cell board with a map of jumps (ladders go up, snakes go down), a dice, and players taking turns from a queue until someone lands exactly on 100.

## Real-life analogy

Playing at home on a cardboard board. You don't need separate rules for snakes and ladders: both just say "if you land here, move your token there". Whoever's turn it is rolls, moves, and passes the dice to the next person.

## Why it exists

- **Without it:** snakes and ladders are separate classes with duplicated logic, and turn order is a loop index that breaks when someone wins and leaves.
- **With it:** one jumps map handles both, a queue handles turns, and the dice is a strategy you can replace (two dice, loaded dice for tests).

## How it works

Each numbered step below matches one move in the animation above.

1. **Turn queue** → **Dice** (`Asha rolls 3`): The player at the front of the queue rolls.
2. **Dice** → **Board** (`1 → 4`): The board moves her token.
3. **Board** → **Ladder 4 → 25** (`ladder at 4`): A jumps map says 4 → 25, so she climbs.
4. **Turn queue** → **Dice** (`Ravi rolls 5`): Asha goes to the back of the queue; Ravi plays.
5. **Board** → **Snake 62 → 19** (`lands on 62 → 19`): Snakes are in the same jumps map, just pointing down.
6. **Board** → **Reached 100** (`exact 100 wins`): A roll that would go past 100 doesn't move the token. Reaching exactly 100 wins.

## Small example

```java
import java.util.*;

interface Dice { int roll(); }

class FixedDice implements Dice {                  // deterministic dice for tests and demos
    private final Iterator<Integer> it;
    FixedDice(Integer... v) { it = Arrays.asList(v).iterator(); }
    public int roll() { return it.next(); }
}

class Game {
    private final Map<Integer, Integer> jumps;     // ladders up, snakes down
    private final Deque<String> turns;
    private final Map<String, Integer> pos = new LinkedHashMap<>();
    private final Dice dice;
    Game(Map<Integer, Integer> jumps, List<String> players, Dice dice) {
        this.jumps = jumps; this.turns = new ArrayDeque<>(players); this.dice = dice;
        players.forEach(p -> pos.put(p, 0));
    }

    String play() {
        while (true) {
            String p = turns.poll();
            int roll = dice.roll(), from = pos.get(p), to = from + roll;
            String note = "";
            if (to > 100) { to = from; note = " (needs exact)"; }
            else if (jumps.containsKey(to)) { int j = jumps.get(to); note = (j > to ? " (ladder at " : " (snake at ") + to + ")"; to = j; }
            pos.put(p, to);
            System.out.println(p + " rolls " + roll + ": " + from + " -> " + to + note);
            if (to == 100) return p;
            turns.add(p);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Map<Integer, Integer> jumps = Map.of(4, 25, 13, 46, 62, 19, 99, 7, 50, 96);
        Game g = new Game(jumps, List.of("asha", "ravi"), new FixedDice(4, 6, 6, 6, 6, 4, 6, 3, 6, 1, 1, 2, 4));
        System.out.println("winner: " + g.play());
    }
}
```

**Expected output:**

```text
asha rolls 4: 0 -> 25 (ladder at 4)
ravi rolls 6: 0 -> 6
asha rolls 6: 25 -> 31
ravi rolls 6: 6 -> 12
asha rolls 6: 31 -> 37
ravi rolls 4: 12 -> 16
asha rolls 6: 37 -> 43
ravi rolls 3: 16 -> 19
asha rolls 6: 43 -> 49
ravi rolls 1: 19 -> 20
asha rolls 1: 49 -> 96 (ladder at 50)
ravi rolls 2: 20 -> 22
asha rolls 4: 96 -> 100
winner: asha
```

## Hands-on: more code and commands

### 1. Requirements

- Board of N cells (default 100) with configurable snakes and ladders.
- 2 or more players; take turns in order; one dice (or more).
- Land on a ladder's bottom → climb; on a snake's head → slide down.
- Must land exactly on the last cell to win (configurable); game continues for remaining positions if needed.
- Optional: rolling a 6 gives another turn; three 6s in a row cancels.

### 2. Classes

```text
Game (board, players queue, dice, status, winners)
Board (size, jumps: Map<Integer, Integer>)   Jump (start, end) ← validation: no cycles, no jump on 100
Player (id, name, position)                  Dice (interface) ← RandomDice, MultiDice, FixedDice
GameRules (exactFinish, extraTurnOnSix)      GameStatus: IN_PROGRESS, FINISHED
```

### 3. Random dice and validation

```java
class RandomDice implements Dice {
    private final Random r; private final int count;
    RandomDice(int count, long seed) { this.count = count; this.r = new Random(seed); }
    public int roll() { int s = 0; for (int i = 0; i < count; i++) s += 1 + r.nextInt(6); return s; }
}

void validate(Map<Integer, Integer> jumps, int size) {
    for (var e : jumps.entrySet()) {
        if (e.getKey() == size || e.getKey() == 1) throw new IllegalArgumentException("no jump on first or last cell");
        if (jumps.containsKey(e.getValue())) throw new IllegalArgumentException("jump ends on another jump start");
    }
}
```

### 4. Why inject the dice

The demo uses `FixedDice` so the output is always the same. In a real game use `RandomDice`; fixed dice are for unit tests that check specific rules (ladder at 4, snake at 62, exact finish) without randomness. That's a nice point to make in an interview: injecting the dice makes the game testable.

### 5. Patterns used

- **Strategy:** dice and rules.
- **Queue for turns:** simple, handles players leaving.
- **Factory/Builder:** board setup from a config.

## Real project use

Ludo King and other board-game apps use the same board, jump table, turn queue and injectable dice; the injectable dice idea is how you test any random-based logic (lucky draws, shuffles).

## Common mistakes

- Separate Snake and Ladder classes with copied code.
- Turn order with an index that goes wrong when a player finishes.
- Random dice hard-coded, so tests can't be written.
- Not handling rolls that overshoot 100.

## Interview corner

<details><summary>How do you model snakes and ladders?</summary>
As one map from start cell to end cell. A ladder's end is higher than its start, a snake's end is lower. Movement logic just checks the map once after each roll.
</details>

<details><summary>How do you handle turns?</summary>
A queue of players: poll the current player, play the turn, and add them back unless they've won. It naturally supports any number of players and players leaving.
</details>

<details><summary>How do you make the game testable?</summary>
Inject the dice through an interface. Tests use a fixed sequence of rolls to check ladders, snakes, exact finish and turn order deterministically.
</details>

## Quick revision

- **Board:** size + one jumps map for snakes and ladders.
- **Turns:** queue of players.
- **Dice:** interface (random, multi, fixed for tests).
- **Rules:** exact finish, extra turn on six (configurable).
- **Validation:** no jump on first/last cell, no chained jumps.
