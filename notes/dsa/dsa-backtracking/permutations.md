# Permutations

> **Level:** Intermediate · Return every ordering of distinct numbers.

## In one line

Return every ordering of distinct numbers.

## Real-life analogy

Seating guests in a row: pick who sits in chair 1, then anyone left for chair 2, and so on.

## Why it exists

- **Without it:** the brute force way is to generate all n^n sequences and keep those with no repeats. That takes O(n^n · n) time and O(n) extra space.
- **With it:** Backtrack with a used[] array; when path size == n, record it. That takes O(n · n!) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next position** → **try unused number** (`1, then 2, then 3`): Fill positions left to right. _(path = [1,2,3], used = 111)_
2. **try unused number** → **path full?** (`record [1,2,3]`): Size 3. _(count = 1)_
3. **path full?** → **undo** (`back to [1]`): Free 3 and 2. _(path = [1], used = 100)_
4. **undo** → **try unused number** (`[1,3,2]`): Now 3 goes second. _(path = [1,3,2], count = 2)_
5. **next position** → **path full?** (`start with 2, then 3`): Four more. _(count = 6)_

## Small example

**Problem** (Medium · LeetCode 46): Given distinct `nums`, return all permutations.

**Examples:**

- `[1,2,3]  →  [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]`

```java
public class Main {
    static List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> out = new ArrayList<>();
        go(nums, new boolean[nums.length], new ArrayList<>(), out);
        return out;
    }
    static void go(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> out) {
        if (path.size() == nums.length) { out.add(new ArrayList<>(path)); return; }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true; path.add(nums[i]);
            go(nums, used, path, out);
            used[i] = false; path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) {
        System.out.println(permute(new int[]{1, 2, 3}));
    }
}
```

**Expected output:**

```text
[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | generate all n^n sequences and keep those with no repeats. | O(n^n · n) | O(n) |
| Optimal | Backtrack with a used[] array; when path size == n, record it. | O(n · n!) | O(n) |

### Key trick

Unlike subsets, every level loops over all elements, skipping used ones.

### Follow-ups interviewers ask

- With duplicates (LeetCode 47)? Sort and skip nums[i] == nums[i-1] when the previous one isn't used.
- Next permutation without generating all? See Arrays & Hashing.

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Forgetting to reset used[i] after recursion.
- Using a start index (that gives combinations, not permutations).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n · n!) time and O(n) extra space.
</details>

<details><summary>How many results?</summary>
n!, so 10 numbers already give 3.6 million.
</details>

## Quick revision

- **Problem:** Return every ordering of distinct numbers.
- **Brute force:** generate all n^n sequences and keep those with no repeats. O(n^n · n).
- **Optimal:** Backtrack with a used[] array; when path size == n, record it. O(n · n!) time, O(n) space.
- **Key trick:** Unlike subsets, every level loops over all elements, skipping used ones.
