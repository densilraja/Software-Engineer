# Partition Equal Subset Sum

> **Level:** Intermediate · Check whether an array can be split into two groups with equal sums.

## In one line

Check whether an array can be split into two groups with equal sums.

## Real-life analogy

Splitting a pile of parcels between two delivery bikes so both carry exactly the same weight.

## Why it exists

- **Without it:** the brute force way is to try all subsets. That takes O(2^n) time and O(n) extra space.
- **With it:** If total is odd return false. dp[s] = can we make sum s. For each num, for s from target down to num: dp[s] |= dp[s - num]. That takes O(n · target) time and O(target) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **total / 2** → **reachable sums** (`target 11`): [1,5,11,5], total 22. _(target = 11, sums = {0})_
2. **next number** → **reachable sums** (`1`): Sum 1 becomes reachable. _(sums = {0,1})_
3. **next number** → **reachable sums** (`5`): Add 5 to each old sum. _(sums = {0,1,5,6})_
4. **next number** → **reachable sums** (`11`): 11 is reachable. _(sums = {0,1,5,6,11})_
5. **reachable sums** → **dp[target]** (`true`): The other 5 makes 10 and 11 too.

## Small example

**Problem** (Medium · LeetCode 416): Given positive `nums`, return `true` if it can be partitioned into two subsets with equal sum.

**Examples:**

- `[1,5,11,5]  →  true ([1,5,5] and [11])`
- `[1,2,3,5]   →  false`

```java
public class Main {
    static boolean canPartition(int[] nums) {
        int total = Arrays.stream(nums).sum();
        if (total % 2 == 1) return false;
        int target = total / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int x : nums)
            for (int s = target; s >= x; s--) dp[s] |= dp[s - x];
        return dp[target];
    }

    public static void main(String[] args) {
        System.out.println(canPartition(new int[]{1, 5, 11, 5}) + " " + canPartition(new int[]{1, 2, 3, 5}));
    }
}
```

**Expected output:**

```text
true false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try all subsets. | O(2^n) | O(n) |
| Optimal | If total is odd return false. dp[s] = can we make sum s. For each num, for s from target down to num: dp[s] \|= dp[s - num]. | O(n · target) | O(target) |

### Key trick

Loop sums downwards so each number is used at most once (0/1 knapsack).

### Follow-ups interviewers ask

- Target Sum and Last Stone Weight II reduce to subset sum.
- Bitset trick: bits |= bits << num.

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Iterating sums upwards (reuses a number).
- Forgetting the odd-total check.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n · target) time and O(target) extra space.
</details>

<details><summary>Why downwards?</summary>
dp[s - num] must still describe the state before this number was considered.
</details>

## Quick revision

- **Problem:** Check whether an array can be split into two groups with equal sums.
- **Brute force:** try all subsets. O(2^n).
- **Optimal:** If total is odd return false. dp[s] = can we make sum s. For each num, for s from target down to num: dp[s] |= dp[s - num]. O(n · target) time, O(target) space.
- **Key trick:** Loop sums downwards so each number is used at most once (0/1 knapsack).
