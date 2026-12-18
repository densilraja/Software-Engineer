# Gas Station

> **Level:** Intermediate · Find the station to start from to drive around a circular route once.

## In one line

Find the station to start from to drive around a circular route once.

## Real-life analogy

A delivery bike on a ring road with fuel pumps. If you run out between two pumps, no pump between your start and that point could work either, so try starting from the next one.

## Why it exists

- **Without it:** the brute force way is to simulate from every start. That takes O(n²) time and O(1) extra space.
- **With it:** If sum(gas) < sum(cost) return -1. Otherwise scan with tank; when tank < 0, start = i + 1 and tank = 0. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **station i** → **tank** (`i 0: -2`): diffs [-2,-2,-2,3,3]. _(tank = 0, start = 1)_
2. **tank** → **tank < 0: restart** (`i 1, i 2: -2 each`): Restart each time. _(start = 3)_
3. **station i** → **tank** (`i 3: +3, i 4: +3`): Tank 6. _(tank = 6)_
4. **tank** → **start** (`total 0 >= 0 → 3`): Start at station 3. _(start = 3)_

## Small example

**Problem** (Medium · LeetCode 134): Given `gas[i]` and `cost[i]` (to drive from i to i + 1), return the start index to complete the circuit, or -1. The answer is unique if it exists.

**Examples:**

- `gas [1,2,3,4,5], cost [3,4,5,1,2]  →  3`
- `gas [2,3,4], cost [3,4,3]          →  -1`

```java
public class Main {
    static int canCompleteCircuit(int[] gas, int[] cost) {
        int total = 0, tank = 0, start = 0;
        for (int i = 0; i < gas.length; i++) {
            int diff = gas[i] - cost[i];
            total += diff; tank += diff;
            if (tank < 0) { start = i + 1; tank = 0; }
        }
        return total < 0 ? -1 : start;
    }

    public static void main(String[] args) {
        System.out.println(canCompleteCircuit(new int[]{1, 2, 3, 4, 5}, new int[]{3, 4, 5, 1, 2}));
        System.out.println(canCompleteCircuit(new int[]{2, 3, 4}, new int[]{3, 4, 3}));
    }
}
```

**Expected output:**

```text
3
-1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | simulate from every start. | O(n²) | O(1) |
| Optimal | If sum(gas) < sum(cost) return -1. Otherwise scan with tank; when tank < 0, start = i + 1 and tank = 0. | O(n) | O(1) |

### Key trick

A failure at i rules out every start between the old start and i.

### Follow-ups interviewers ask

- Return the minimum starting fuel? Track the minimum prefix.
- Several cars? Same total check.

## Real project use

Huffman coding (used in ZIP and JPEG) builds codes greedily, Dijkstra and Prim are greedy graph algorithms, CPU schedulers pick the shortest or highest-priority job, and cash machines hand out notes greedily for standard currency denominations.

## Common mistakes

- Forgetting the total check.
- Resetting start without resetting tank.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why skip all those starts?</summary>
Starting later than the old start would arrive at i with even less fuel, because the prefix you dropped had a non-negative balance.
</details>

## Quick revision

- **Problem:** Find the station to start from to drive around a circular route once.
- **Brute force:** simulate from every start. O(n²).
- **Optimal:** If sum(gas) < sum(cost) return -1. Otherwise scan with tank; when tank < 0, start = i + 1 and tank = 0. O(n) time, O(1) space.
- **Key trick:** A failure at i rules out every start between the old start and i.
