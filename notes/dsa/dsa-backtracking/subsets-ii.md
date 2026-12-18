# Subsets II

> **Level:** Intermediate · Return all subsets when the input has duplicates, without duplicate subsets.

## In one line

Return all subsets when the input has duplicates, without duplicate subsets.

## Real-life analogy

Choosing fruits from a basket with two identical apples. Picking 'the first apple' or 'the second apple' gives the same bag, so you only count one.

## Why it exists

- **Without it:** the brute force way is to generate all subsets and de-duplicate with a Set of sorted lists. That takes O(n · 2^n) time and O(n · 2^n) extra space.
- **With it:** Sort; in the loop skip i > start && nums[i] == nums[i-1]. That takes O(n · 2^n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **path** → **recurse** (`[1] [1,2] [1,2,2]`): Sorted [1,2,2]. Depth-first. _(path = [1,2,2], count = 4)_
2. **recurse** → **same value at same depth?** (`[1] then second 2?`): i = 2 > start = 1 and equal: skip.
3. **path** → **recurse** (`[2] [2,2]`): Start a branch with the first 2. _(path = [2,2], count = 6)_
4. **same value at same depth?** → **answers** (`skip [2] again`): The second 2 at depth 0 is skipped. _(count = 6)_

## Small example

**Problem** (Medium · LeetCode 90): Given `nums` that may contain duplicates, return all unique subsets.

**Examples:**

- `[1,2,2]  →  [[],[1],[1,2],[1,2,2],[2],[2,2]]`

```java
public class Main {
    static List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> out = new ArrayList<>();
        go(nums, 0, new ArrayList<>(), out);
        return out;
    }
    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {
        out.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) continue;   // skip duplicate branch
            path.add(nums[i]);
            go(nums, i + 1, path, out);
            path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) {
        System.out.println(subsetsWithDup(new int[]{1, 2, 2}));
        System.out.println(subsetsWithDup(new int[]{4, 4, 4, 1, 4}).size());
    }
}
```

**Expected output:**

```text
[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]
10
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | generate all subsets and de-duplicate with a Set of sorted lists. | O(n · 2^n) | O(n · 2^n) |
| Optimal | Sort; in the loop skip i > start && nums[i] == nums[i-1]. | O(n · 2^n) | O(n) |

### Key trick

At one depth, the same value may start a branch only once.

### Follow-ups interviewers ask

- Same rule works for Combination Sum II and Permutations II.
- Count unique subsets without listing? Multiply (count + 1) over distinct values.

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Skipping with i > 0 instead of i > start (removes valid [2,2]).
- Forgetting to sort.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n · 2^n) time and O(n) extra space.
</details>

<details><summary>Why i > start?</summary>
The first occurrence at a depth is allowed; only later equal values at the same depth create duplicates.
</details>

## Quick revision

- **Problem:** Return all subsets when the input has duplicates, without duplicate subsets.
- **Brute force:** generate all subsets and de-duplicate with a Set of sorted lists. O(n · 2^n).
- **Optimal:** Sort; in the loop skip i > start && nums[i] == nums[i-1]. O(n · 2^n) time, O(n) space.
- **Key trick:** At one depth, the same value may start a branch only once.
