# DSA: Greedy

> **Level:** Intermediate · A greedy algorithm builds the answer step by step, always taking the option that looks best now, without going back. It's correct only when a proof shows the greedy choice is always part of some optimal answer.

## In one line

A greedy algorithm builds the answer step by step, always taking the option that looks best now, without going back. It's correct only when a proof shows the greedy choice is always part of some optimal answer.

## Real-life analogy

Paying ₹380 in cash with standard notes: take the biggest note that fits (200, 100, 50, 20, 10). For normal currencies this always gives the fewest notes, so you never need to reconsider.

## Why it exists

- **Without it:** you try all combinations or build a DP table: often O(n²) or worse.
- **With it:** one pass (often after sorting) gives the answer: O(n) or O(n log n).

## How it works

Each numbered step below matches one move in the animation above.

1. **amount left** → **largest note that fits** (`200`): 380 → 180. _(left = 180, notes = 1)_
2. **amount left** → **largest note that fits** (`100`): 180 → 80. _(left = 80, notes = 2)_
3. **amount left** → **largest note that fits** (`50, 20, 10`): 80 → 30 → 10 → 0. _(left = 0, notes = 5)_
4. **notes used** → **answer** (`5 notes`): Optimal for this note system.

## Small example

Greedy works for standard coins but fails for odd ones. That's why every greedy needs a reason, not just a hunch.

```java
public class Main {
    static int greedyCoins(int[] coins, int amount) {       // coins sorted descending
        int count = 0;
        for (int c : coins) { count += amount / c; amount %= c; }
        return amount == 0 ? count : -1;
    }

    public static void main(String[] args) {
        System.out.println("INR 380 with {200,100,50,20,10}: " + greedyCoins(new int[]{200, 100, 50, 20, 10}, 380) + " notes");
        System.out.println("6 with {4,3,1}: greedy " + greedyCoins(new int[]{4, 3, 1}, 6) + " coins, but 3+3 needs only 2");
    }
}
```

**Expected output:**

```text
INR 380 with {200,100,50,20,10}: 5 notes
6 with {4,3,1}: greedy 3 coins, but 3+3 needs only 2
```

## Hands-on: more code and commands

### How to recognise this pattern

- "Minimum number of" or "maximum number of" with a natural ordering (by end time, by size).
- Reachability: how far can you get (jump games, gas station).
- Intervals or tasks that can be sorted, then scanned once.
- A DP solution exists but each state only ever picks one obvious option.
- You can argue: swapping any optimal solution's choice for the greedy one doesn't make it worse (exchange argument).

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Jump Game](#lesson=dsa-greedy/jump-game) | Medium | far = max(far, i + nums[i]) while i <= far; true if far >= n - 1. |
| 2 | [Jump Game II](#lesson=dsa-greedy/jump-game-ii) | Medium | Keep curEnd and far. For i < n - 1: far = max(far, i + nums[i]); when i == curEnd, jumps++, curEnd = far. |
| 3 | [Gas Station](#lesson=dsa-greedy/gas-station) | Medium | If sum(gas) < sum(cost) return -1. Otherwise scan with tank; when tank < 0, start = i + 1 and tank = 0. |
| 4 | [Hand of Straights](#lesson=dsa-greedy/hand-of-straights) | Medium | TreeMap counts. Repeatedly take the smallest key x and remove one each of x..x+k-1; fail if any is missing. |
| 5 | [Merge Triplets to Form Target Triplet](#lesson=dsa-greedy/merge-triplets) | Medium | Skip triplets with any value > target. Among the rest, mark each position where a triplet equals the target. |
| 6 | [Partition Labels](#lesson=dsa-greedy/partition-labels) | Medium | last[c] = last index of c. Scan with end = max(end, last[s[i]]); when i == end, close a part. |
| 7 | [Valid Parenthesis String](#lesson=dsa-greedy/valid-parenthesis-string) | Medium | lo/hi = min/max possible open count. '(': both +1. ')': both -1. '*': lo - 1, hi + 1. If hi < 0 fail; clamp lo at 0. Valid if lo == 0 at the end. |
| 8 | [Maximum Subarray (greedy view)](#lesson=dsa-greedy/max-subarray-greedy) | Medium | sum += x; best = max(best, sum); if sum < 0, sum = 0. |

## Real project use

Huffman coding (used in ZIP and JPEG) builds codes greedily, Dijkstra and Prim are greedy graph algorithms, CPU schedulers pick the shortest or highest-priority job, and cash machines hand out notes greedily for standard currency denominations.

## Common mistakes

- Using greedy without a proof (Coin Change with odd coins).
- Sorting by the wrong key (start time instead of end time).
- Missing ties or equal values.
- Forgetting the 'impossible' case.

## Interview corner

<details><summary>How do you know greedy works?</summary>
Use an exchange argument: take any optimal answer, swap in the greedy choice, and show it's still valid and no worse. Or find a counterexample quickly to rule greedy out.
</details>

<details><summary>Greedy vs DP?</summary>
DP considers all options for each state; greedy commits to one. If greedy is provably safe, it's simpler and faster.
</details>

## Quick revision

- **Greedy:** take the locally best choice, never undo it.
- **Proof:** exchange argument or 'stays ahead' argument.
- **Common shape:** sort, then one pass.
- **Warning:** coin change with arbitrary coins needs DP.
