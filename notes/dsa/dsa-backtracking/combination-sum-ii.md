# Combination Sum II

> **Level:** Intermediate · Find unique combinations summing to target where each number may be used once and the input has duplicates.

## In one line

Find unique combinations summing to target where each number may be used once and the input has duplicates.

## Real-life analogy

Making exact change from the coins actually in your pocket, where some coins have the same value.

## Why it exists

- **Without it:** the brute force way is to all subsets, filter by sum, de-duplicate. That takes O(n · 2^n) time and O(n · 2^n) extra space.
- **With it:** Sort; recurse with i + 1; skip i > start && c[i] == c[i-1]; break when c[i] > remaining. That takes O(2^n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **path** → **remaining** (`[1,1]: rem 6`): Sorted [1,1,2,5,6,7,10]. _(path = [1,1], rem = 6)_
2. **remaining** → **answers** (`[1,1,6]`): Second 1 used at a deeper level: allowed. _(path = [1,1,6], rem = 0)_
3. **path** → **answers** (`[1,2,5], [1,7]`): More with a single 1.
4. **skip dup / prune** → **skip dup / prune** (`skip second 1 at depth 0`): It would repeat [1,2,5] and [1,7].
5. **path** → **answers** (`[2,6]`): Then 5, 6, 7 alone don't reach 8 with what's left.

## Small example

**Problem** (Medium · LeetCode 40): Given `candidates` (may contain duplicates) and `target`, return all unique combinations summing to target, using each element at most once.

**Examples:**

- `[10,1,2,7,6,1,5], target 8  →  [[1,1,6],[1,2,5],[1,7],[2,6]]`

```java
public class Main {
    static List<List<Integer>> combinationSum2(int[] c, int target) {
        Arrays.sort(c);
        List<List<Integer>> out = new ArrayList<>();
        go(c, 0, target, new ArrayList<>(), out);
        return out;
    }
    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {
        if (rem == 0) { out.add(new ArrayList<>(path)); return; }
        for (int i = start; i < c.length && c[i] <= rem; i++) {
            if (i > start && c[i] == c[i - 1]) continue;
            path.add(c[i]);
            go(c, i + 1, rem - c[i], path, out);
            path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) {
        System.out.println(combinationSum2(new int[]{10, 1, 2, 7, 6, 1, 5}, 8));
        System.out.println(combinationSum2(new int[]{2, 5, 2, 1, 2}, 5));
    }
}
```

**Expected output:**

```text
[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]
[[1, 2, 2], [5]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | all subsets, filter by sum, de-duplicate. | O(n · 2^n) | O(n · 2^n) |
| Optimal | Sort; recurse with i + 1; skip i > start && c[i] == c[i-1]; break when c[i] > remaining. | O(2^n) | O(n) |

### Key trick

Combination Sum + Subsets II rules together.

### Follow-ups interviewers ask

- Combination Sum III (LeetCode 216): digits 1..9 of size k.
- Count only? 0/1 knapsack style DP.

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Using i instead of i + 1 (reuses elements).
- Global duplicate check with a Set (works but slow).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(2^n) time and O(n) extra space.
</details>

<details><summary>Why does [1,1,6] still appear?</summary>
The skip applies only at the same depth; the second 1 can be used at the next depth.
</details>

## Quick revision

- **Problem:** Find unique combinations summing to target where each number may be used once and the input has duplicates.
- **Brute force:** all subsets, filter by sum, de-duplicate. O(n · 2^n).
- **Optimal:** Sort; recurse with i + 1; skip i > start && c[i] == c[i-1]; break when c[i] > remaining. O(2^n) time, O(n) space.
- **Key trick:** Combination Sum + Subsets II rules together.
