# DSA: Backtracking

> **Level:** Advanced · Backtracking is DFS over a tree of choices: make a choice, recurse, then undo it (backtrack) and try the next choice. Pruning skips branches that can't lead to a valid answer.

## In one line

Backtracking is DFS over a tree of choices: make a choice, recurse, then undo it (backtrack) and try the next choice. Pruning skips branches that can't lead to a valid answer.

## Real-life analogy

Walking a maze with a piece of chalk. At each junction you pick a path and mark it. If you hit a dead end, you walk back to the last junction, rub out the mark and try the next path.

## Why it exists

- **Without it:** you'd generate every possible combination first and filter later, wasting time on obviously bad partial answers.
- **With it:** you build answers incrementally and stop a branch as soon as it breaks a rule. The worst case is still exponential, but pruning cuts most of the tree in practice.

## How it works

Each numbered step below matches one move in the animation above.

1. **current path** → **answers** (`[]`): Every node of the choice tree is a subset. _(path = [], count = 1)_
2. **choose nums[i]** → **recurse from i + 1** (`[1], [1,2], [1,2,3]`): Go deep first. _(path = [1,2,3], count = 4)_
3. **recurse from i + 1** → **remove last** (`back to [1]`): Remove 3, then 2. _(path = [1])_
4. **choose nums[i]** → **recurse from i + 1** (`[1,3]`): Next choice after 2. _(path = [1,3], count = 5)_
5. **remove last** → **choose nums[i]** (`[2], [2,3], [3]`): Then subsets starting with 2 and 3. _(count = 8)_
6. **answers** → **answers** (`8 subsets`): 2^3.

## Small example

The template: if the path is complete, record a copy. Otherwise for each choice: add it, recurse, remove it.

```java
public class Main {
    // Template: all subsets of nums
    static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {
        out.add(new ArrayList<>(path));              // record a COPY
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);                       // choose
            backtrack(nums, i + 1, path, out);       // explore
            path.remove(path.size() - 1);            // un-choose
        }
    }

    public static void main(String[] args) {
        List<List<Integer>> out = new ArrayList<>();
        backtrack(new int[]{1, 2, 3}, 0, new ArrayList<>(), out);
        System.out.println(out);
        System.out.println(out.size() + " subsets = 2^3");
    }
}
```

**Expected output:**

```text
[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
8 subsets = 2^3
```

## Hands-on: more code and commands

### How to recognise this pattern

- "Return all" combinations, subsets, permutations, partitions, placements.
- n is small (often <= 15 or 20).
- Constraint puzzles: N-Queens, Sudoku, word search in a grid.
- Each step has a few choices, and partial answers can be rejected early.
- Duplicates in the input with 'no duplicate answers' (sort and skip).

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Subsets](#lesson=dsa-backtracking/subsets) | Medium | Backtracking with a start index; add a copy of the path at every call. |
| 2 | [Combination Sum](#lesson=dsa-backtracking/combination-sum) | Medium | Sort; backtrack(start, remaining). Loop i from start; if c[i] > remaining break; choose c[i] and recurse with i (reuse). |
| 3 | [Permutations](#lesson=dsa-backtracking/permutations) | Medium | Backtrack with a used[] array; when path size == n, record it. |
| 4 | [Subsets II](#lesson=dsa-backtracking/subsets-ii) | Medium | Sort; in the loop skip i > start && nums[i] == nums[i-1]. |
| 5 | [Combination Sum II](#lesson=dsa-backtracking/combination-sum-ii) | Medium | Sort; recurse with i + 1; skip i > start && c[i] == c[i-1]; break when c[i] > remaining. |
| 6 | [Word Search](#lesson=dsa-backtracking/word-search) | Medium | DFS(r, c, i): out of bounds or board[r][c] != word[i] → false. Mark the cell, recurse into 4 neighbours, restore. |
| 7 | [Palindrome Partitioning](#lesson=dsa-backtracking/palindrome-partitioning) | Medium | Backtrack(start): for each end, if s[start..end] is a palindrome, add it and recurse from end + 1. Precompute isPal[i][j] with DP to check in O(1). |
| 8 | [Letter Combinations of a Phone Number](#lesson=dsa-backtracking/letter-combinations-phone) | Medium | Backtrack(i): if i == n record; for each letter of digit i, append and recurse. |
| 9 | [N-Queens](#lesson=dsa-backtracking/n-queens) | Hard | Place one queen per row. Track used columns, r - c diagonals and r + c anti-diagonals in boolean arrays; skip attacked columns. |

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Adding path itself instead of new ArrayList<>(path) (all answers end up empty).
- Forgetting to undo the choice.
- Using start = i instead of i + 1 (or the other way round) for reuse rules.
- Not sorting before skipping duplicates.

## Interview corner

<details><summary>Backtracking vs DP?</summary>
Backtracking lists every solution or explores choices with no overlapping subproblems. When subproblems repeat and you only need a count or a best value, DP (often memoised backtracking) is faster.
</details>

<details><summary>How to skip duplicates?</summary>
Sort the input; in the loop, skip nums[i] if i > start and nums[i] == nums[i - 1].
</details>

## Quick revision

- **Template:** choose, explore, un-choose.
- **Subsets:** 2^n answers; **permutations:** n! answers.
- **Duplicates:** sort, then skip nums[i] == nums[i-1] when i > start.
- **Pruning:** stop when the partial answer already breaks a rule.
