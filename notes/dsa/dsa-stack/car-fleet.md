# Car Fleet

> **Level:** Intermediate · Count how many groups of cars arrive at the destination, where a faster car stuck behind a slower one joins its group.

## In one line

Count how many groups of cars arrive at the destination, where a faster car stuck behind a slower one joins its group.

## Real-life analogy

Cars on a single-lane road. A fast car that catches a slow one can't overtake, so they finish together as one convoy.

## Why it exists

- **Without it:** the brute force way is to simulate time step by step, merging cars that meet. That takes O(n · T) time and O(n) extra space.
- **With it:** Sort cars by position descending. Time = (target - pos) / speed. A car forms a new fleet only if its time is greater than the fleet ahead (top of stack). That takes O(n log n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next car (front first)** → **time to target** (`pos 10: 1.0`): (12 - 10) / 2 = 1. First fleet. _(pos = 10, time = 1, fleets = 1)_
2. **next car (front first)** → **time to target** (`pos 8: 1.0`): Arrives at the same time, joins the fleet. _(pos = 8, time = 1)_
3. **next car (front first)** → **fleet times** (`pos 5: 7.0`): Slower: new fleet. _(pos = 5, time = 7, fleets = 2)_
4. **next car (front first)** → **time to target** (`pos 3: 3.0`): Would arrive before 7.0, so it catches up and joins. _(pos = 3, time = 3)_
5. **next car (front first)** → **fleet times** (`pos 0: 12.0`): Slowest of all: new fleet. _(pos = 0, time = 12, fleets = 3)_
6. **fleet times** → **fleets** (`3`): Three fleets reach the target.

## Small example

**Problem** (Medium · LeetCode 853): Given `target`, `position[]` and `speed[]`, return the number of car fleets that arrive at the target.

**Examples:**

- `target = 12, position = [10,8,0,5,3], speed = [2,4,1,1,3]  →  3`

```java
public class Main {
    static int carFleet(int target, int[] position, int[] speed) {
        int n = position.length;
        Integer[] idx = new Integer[n];
        for (int i = 0; i < n; i++) idx[i] = i;
        Arrays.sort(idx, (a, b) -> position[b] - position[a]);    // closest to target first
        Deque<Double> st = new ArrayDeque<>();
        for (int i : idx) {
            double time = (double) (target - position[i]) / speed[i];
            if (st.isEmpty() || time > st.peek()) st.push(time);  // can't catch the fleet ahead
        }
        return st.size();
    }

    public static void main(String[] args) {
        System.out.println(carFleet(12, new int[]{10, 8, 0, 5, 3}, new int[]{2, 4, 1, 1, 3}));
        System.out.println(carFleet(100, new int[]{0, 2, 4}, new int[]{4, 2, 1}));
    }
}
```

**Expected output:**

```text
3
1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | simulate time step by step, merging cars that meet. | O(n · T) | O(n) |
| Optimal | Sort cars by position descending. Time = (target - pos) / speed. A car forms a new fleet only if its time is greater than the fleet ahead (top of stack). | O(n log n) | O(n) |

### Key trick

Compare arrival times, not positions; a car that would arrive earlier just joins the one ahead.

### Follow-ups interviewers ask

- Car Fleet II (LeetCode 1776): when does each car collide? Monotonic stack with collision times.
- Without a stack? Keep one variable for the slowest time ahead.

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Sorting ascending and comparing with the wrong neighbour.
- Using integer division for times.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) time and O(n) extra space.
</details>

<details><summary>Why sort by position?</summary>
Only the car directly ahead can block you, so you process from the front of the road.
</details>

## Quick revision

- **Problem:** Count how many groups of cars arrive at the destination, where a faster car stuck behind a slower one joins its group.
- **Brute force:** simulate time step by step, merging cars that meet. O(n · T).
- **Optimal:** Sort cars by position descending. Time = (target - pos) / speed. A car forms a new fleet only if its time is greater than the fleet ahead (top of stack). O(n log n) time, O(n) space.
- **Key trick:** Compare arrival times, not positions; a car that would arrive earlier just joins the one ahead.
