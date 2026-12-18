# Subsets

> **Level:** Intermediate · Return every subset of a set of distinct numbers.

## In one line

Return every subset of a set of distinct numbers.

## Real-life analogy

Packing for a trip: for each item you decide 'take it' or 'leave it'. Every combination of decisions is one packing list.

## Why it exists

- **Without it:** the brute force way is to bitmask from 0 to 2^n - 1; bit i means include nums[i]. That takes O(n · 2^n) time and O(n · 2^n) extra space.
- **With it:** Backtracking with a start index; add a copy of the path at every call. That takes O(n · 2^n) time and O(n) recursion + output extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **path** → **record copy** (`[]`): Record the empty subset. _(path = [], count = 1)_
2. **choose next i** → **record copy** (`[1] [1,2] [1,2,3]`): Each call records before looping. _(path = [1,2,3], count = 4)_
3. **undo** → **choose next i** (`[1,3]`): Undo 3, undo 2, choose 3. _(path = [1,3], count = 5)_
4. **undo** → **choose next i** (`[2] [2,3] [3]`): Start from 2, then 3. _(count = 8)_

## Small example

**Problem** (Medium · LeetCode 78): Given distinct `nums`, return all possible subsets (the power set), in any order.

**Examples:**

- `[1,2,3]  →  [[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]`
- `[0]      →  [[],[0]]`

```java
public class Main {
    static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> out = new ArrayList<>();
        go(nums, 0, new ArrayList<>(), out);
        return out;
    }
    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {
        out.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            go(nums, i + 1, path, out);
            path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) {
        System.out.println(subsets(new int[]{1, 2, 3}));
        System.out.println(subsets(new int[]{0}));
    }
}
```

**Expected output:**

```text
[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
[[], [0]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | bitmask from 0 to 2^n - 1; bit i means include nums[i]. | O(n · 2^n) | O(n · 2^n) |
| Optimal | Backtracking with a start index; add a copy of the path at every call. | O(n · 2^n) | O(n) recursion + output |

### Key trick

Start each loop at i + 1 so you never pick an earlier element again.

### Follow-ups interviewers ask

- With duplicates? Subsets II.
- Only subsets of size k? Combinations (LeetCode 77).

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Adding the same list object each time.
- Adding only at the leaves (you'd miss smaller subsets).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n · 2^n) time and O(n) recursion + output extra space.
</details>

<details><summary>Bitmask or recursion?</summary>
Both are O(n · 2^n). Recursion extends better to pruning and duplicates.
</details>

## Quick revision

- **Problem:** Return every subset of a set of distinct numbers.
- **Brute force:** bitmask from 0 to 2^n - 1; bit i means include nums[i]. O(n · 2^n).
- **Optimal:** Backtracking with a start index; add a copy of the path at every call. O(n · 2^n) time, O(n) recursion + output space.
- **Key trick:** Start each loop at i + 1 so you never pick an earlier element again.
