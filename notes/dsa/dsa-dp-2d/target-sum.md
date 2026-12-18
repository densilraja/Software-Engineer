# Target Sum

> **Level:** Intermediate · Count the ways to put + or - in front of each number so the total equals target.

## In one line

Count the ways to put + or - in front of each number so the total equals target.

## Real-life analogy

Splitting numbers into a 'plus' team and a 'minus' team. Once you know how big the plus team's total must be, you just count the ways to pick it.

## Why it exists

- **Without it:** the brute force way is to try both signs for every number. That takes O(2^n) time and O(n) extra space.
- **With it:** P - N = target and P + N = total, so P = (total + target) / 2. Count subsets summing to P with 0/1 knapsack counting (iterate down). That takes O(n · P) time and O(P) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **P = (total + target) / 2** → **ways to make s** (`P = (5 + 3) / 2 = 4`): [1,1,1,1,1], target 3. _(P = 4, dp = [1,0,0,0,0])_
2. **next number** → **ways to make s** (`first 1`): Sum 1 can now be made one way. _(dp = [1,1,0,0,0])_
3. **next number** → **ways to make s** (`second, third 1`): Pascal's triangle appears. _(dp = [1,3,3,1,0])_
4. **next number** → **ways to make s** (`fourth, fifth 1`): Each new 1 adds the row shifted by one. _(dp = [1,5,10,10,5])_
5. **ways to make s** → **dp[P]** (`5`): Choose which 4 of the 5 ones are positive.

## Small example

**Problem** (Medium · LeetCode 494): Given `nums` and `target`, return how many ways to assign + and - to reach target.

**Examples:**

- `[1,1,1,1,1], target 3  →  5`
- `[1], target 1           →  1`

```java
public class Main {
    static int findTargetSumWays(int[] nums, int target) {
        int total = Arrays.stream(nums).sum();
        if (Math.abs(target) > total || (total + target) % 2 != 0) return 0;
        int p = (total + target) / 2;
        int[] dp = new int[p + 1];
        dp[0] = 1;
        for (int x : nums)
            for (int s = p; s >= x; s--) dp[s] += dp[s - x];
        return dp[p];
    }

    public static void main(String[] args) {
        System.out.println(findTargetSumWays(new int[]{1, 1, 1, 1, 1}, 3) + " " + findTargetSumWays(new int[]{1}, 1) + " " + findTargetSumWays(new int[]{0, 0, 1}, 1));
    }
}
```

**Expected output:**

```text
5 1 4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try both signs for every number. | O(2^n) | O(n) |
| Optimal | P - N = target and P + N = total, so P = (total + target) / 2. Count subsets summing to P with 0/1 knapsack counting (iterate down). | O(n · P) | O(P) |

### Key trick

Algebra turns signs into a subset-sum count.

### Follow-ups interviewers ask

- Memoised recursion on (index, sum) also works and is easier to explain.
- Partition Equal Subset Sum is the yes/no version.

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Not checking (total + target) is even and non-negative.
- Iterating sums upwards (reuses numbers).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n · P) time and O(P) extra space.
</details>

<details><summary>Why can zeros double the count?</summary>
+0 and -0 are different assignments; the subset DP counts both because dp[s] += dp[s - 0] doubles it.
</details>

## Quick revision

- **Problem:** Count the ways to put + or - in front of each number so the total equals target.
- **Brute force:** try both signs for every number. O(2^n).
- **Optimal:** P - N = target and P + N = total, so P = (total + target) / 2. Count subsets summing to P with 0/1 knapsack counting (iterate down). O(n · P) time, O(P) space.
- **Key trick:** Algebra turns signs into a subset-sum count.
