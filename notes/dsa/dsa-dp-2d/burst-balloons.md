# Burst Balloons

> **Level:** Advanced · Burst balloons in the best order to maximise coins, where bursting i gives left · i · right.

## In one line

Burst balloons in the best order to maximise coins, where bursting i gives left · i · right.

## Real-life analogy

Instead of asking which balloon to pop first (which changes everyone's neighbours), ask which balloon pops last in a range: its neighbours are then fixed as the range's walls.

## Why it exists

- **Without it:** the brute force way is to try every order. That takes O(n!) time and O(n) extra space.
- **With it:** Pad with 1s. dp[l][r] = max over k in (l, r) of dp[l][k] + dp[k][r] + a[l]·a[k]·a[r], filling by increasing length. That takes O(n³) time and O(n²) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **interval length** → **last balloon k** (`pad: [1,3,1,5,8,1]`): Walls of 1 on both sides. _(len = 2)_
2. **last balloon k** → **dp[l][k] + dp[k][r]** (`short intervals`): Each single balloon between two walls. _(len = 2)_
3. **interval length** → **last balloon k** (`grow to full range`): Try each k as the last one. _(len = 5)_
4. **last balloon k** → **dp[l][k] + dp[k][r]** (`k = 8 last`): 1 · 8 · 1 = 8 plus the best of [3,1,5] with walls 1 and 8.
5. **dp[l][k] + dp[k][r]** → **dp[0][n-1]** (`167`): Order: 1, 5, 3, 8 → 15 + 120 + 24 + 8. _(coins = 167)_

## Small example

**Problem** (Hard · LeetCode 312): Given `nums`, bursting balloon i gives nums[left] · nums[i] · nums[right] coins (out-of-range neighbours count as 1). Return the max coins.

**Examples:**

- `[3,1,5,8]  →  167`
- `[1,5]      →  10`

```java
public class Main {
    static int maxCoins(int[] nums) {
        int n = nums.length + 2;
        int[] a = new int[n];
        a[0] = a[n - 1] = 1;
        for (int i = 0; i < nums.length; i++) a[i + 1] = nums[i];
        int[][] dp = new int[n][n];
        for (int len = 2; len < n; len++)
            for (int l = 0; l + len < n; l++) {
                int r = l + len;
                for (int k = l + 1; k < r; k++)
                    dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);
            }
        return dp[0][n - 1];
    }

    public static void main(String[] args) {
        System.out.println(maxCoins(new int[]{3, 1, 5, 8}) + " " + maxCoins(new int[]{1, 5}));
    }
}
```

**Expected output:**

```text
167 10
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every order. | O(n!) | O(n) |
| Optimal | Pad with 1s. dp[l][r] = max over k in (l, r) of dp[l][k] + dp[k][r] + a[l]·a[k]·a[r], filling by increasing length. | O(n³) | O(n²) |

### Key trick

Thinking 'last to burst' makes the left and right parts independent.

### Follow-ups interviewers ask

- Matrix chain multiplication and Minimum Cost to Cut a Stick (LeetCode 1547) use the same interval DP.
- Remove Boxes (LeetCode 546) adds a third dimension.

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Choosing the first balloon (subproblems aren't independent).
- Wrong fill order (must go by interval length).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n³) time and O(n²) extra space.
</details>

<details><summary>Why does 'last' work?</summary>
If k is the last in (l, r), then while bursting the others, l, k and r stay as walls, so left and right halves don't affect each other.
</details>

## Quick revision

- **Problem:** Burst balloons in the best order to maximise coins, where bursting i gives left · i · right.
- **Brute force:** try every order. O(n!).
- **Optimal:** Pad with 1s. dp[l][r] = max over k in (l, r) of dp[l][k] + dp[k][r] + a[l]·a[k]·a[r], filling by increasing length. O(n³) time, O(n²) space.
- **Key trick:** Thinking 'last to burst' makes the left and right parts independent.
