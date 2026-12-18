# Combination Sum

> **Level:** Intermediate · Find all combinations of numbers (each usable many times) that add up to a target.

## In one line

Find all combinations of numbers (each usable many times) that add up to a target.

## Real-life analogy

Paying an exact amount with unlimited coins of a few denominations, listing every distinct handful of coins.

## Why it exists

- **Without it:** the brute force way is to generate all multisets up to target and filter. That takes exponential time and exponential extra space.
- **With it:** Sort; backtrack(start, remaining). Loop i from start; if c[i] > remaining break; choose c[i] and recurse with i (reuse). That takes O(2^(t/min)) time and O(t/min) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **path** → **remaining** (`[2,2]`): [2,3,6,7], target 7: remaining 3. _(path = [2,2], rem = 3)_
2. **remaining** → **c[i] > rem: stop** (`[2,2,2]: rem 1`): Next 2 > 1: prune the whole branch. _(path = [2,2,2], rem = 1)_
3. **path** → **answers** (`[2,2,3]: rem 0`): Found. _(path = [2,2,3], rem = 0)_
4. **remaining** → **c[i] > rem: stop** (`[2,3], [3,3] ...`): rem goes to 2 or 1, nothing fits.
5. **path** → **answers** (`[7]`): Found. _(path = [7], rem = 0)_

## Small example

**Problem** (Medium · LeetCode 39 · Blind 75): Given distinct positive `candidates` and `target`, return all unique combinations summing to target; a number may be used unlimited times.

**Examples:**

- `[2,3,6,7], target 7  →  [[2,2,3],[7]]`
- `[2,3,5], target 8    →  [[2,2,2,2],[2,3,3],[3,5]]`

```java
public class Main {
    static List<List<Integer>> combinationSum(int[] c, int target) {
        Arrays.sort(c);
        List<List<Integer>> out = new ArrayList<>();
        go(c, 0, target, new ArrayList<>(), out);
        return out;
    }
    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {
        if (rem == 0) { out.add(new ArrayList<>(path)); return; }
        for (int i = start; i < c.length && c[i] <= rem; i++) {
            path.add(c[i]);
            go(c, i, rem - c[i], path, out);     // i: same number may be reused
            path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) {
        System.out.println(combinationSum(new int[]{2, 3, 6, 7}, 7));
        System.out.println(combinationSum(new int[]{2, 3, 5}, 8));
    }
}
```

**Expected output:**

```text
[[2, 2, 3], [7]]
[[2, 2, 2, 2], [2, 3, 3], [3, 5]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | generate all multisets up to target and filter. | exponential | exponential |
| Optimal | Sort; backtrack(start, remaining). Loop i from start; if c[i] > remaining break; choose c[i] and recurse with i (reuse). | O(2^(t/min)) | O(t/min) |

### Key trick

Passing i (not i + 1) allows reuse; passing start avoids reordered duplicates.

### Follow-ups interviewers ask

- Each number once with duplicates in input? Combination Sum II.
- Count the ways only? Coin Change II (DP).

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Starting the loop at 0 each time (gives [2,3,2] and [3,2,2] as separate answers).
- No pruning (slow).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(2^(t/min)) time and O(t/min) extra space.
</details>

<details><summary>Why sort?</summary>
So you can break the loop as soon as a candidate is too big.
</details>

## Quick revision

- **Problem:** Find all combinations of numbers (each usable many times) that add up to a target.
- **Brute force:** generate all multisets up to target and filter. exponential.
- **Optimal:** Sort; backtrack(start, remaining). Loop i from start; if c[i] > remaining break; choose c[i] and recurse with i (reuse). O(2^(t/min)) time, O(t/min) space.
- **Key trick:** Passing i (not i + 1) allows reuse; passing start avoids reordered duplicates.
