# Coin Change II

> **Level:** Intermediate · Count how many combinations of coins make an amount.

## In one line

Count how many combinations of coins make an amount.

## Real-life analogy

Counting distinct handfuls of coins for an exact fare, where 2 + 1 and 1 + 2 are the same handful.

## Why it exists

- **Without it:** the brute force way is to recursion over coins with a start index. That takes exponential time and O(amount) extra space.
- **With it:** dp[0] = 1. For each coin, for a from coin to amount: dp[a] += dp[a - coin]. That takes O(amount · coins) time and O(amount) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **coin** → **dp[a] += dp[a - c]** (`coin 1`): One way for every amount. _(dp = [1,1,1,1,1,1])_
2. **coin** → **dp[a] += dp[a - c]** (`coin 2`): Add ways that use 2s. _(dp = [1,1,2,2,3,3])_
3. **coin** → **dp[a] += dp[a - c]** (`coin 5`): dp[5] += dp[0]. _(dp = [1,1,2,2,3,4])_
4. **dp[a] += dp[a - c]** → **dp[amount]** (`4`): 5, 2+2+1, 2+1+1+1, 1+1+1+1+1.

## Small example

**Problem** (Medium · LeetCode 518): Given `amount` and `coins` (unlimited each), return the number of combinations that make up amount.

**Examples:**

- `amount 5, [1,2,5]  →  4`
- `amount 3, [2]      →  0`

```java
public class Main {
    static int change(int amount, int[] coins) {
        int[] dp = new int[amount + 1];
        dp[0] = 1;
        for (int c : coins)
            for (int a = c; a <= amount; a++) dp[a] += dp[a - c];
        return dp[amount];
    }

    public static void main(String[] args) {
        System.out.println(change(5, new int[]{1, 2, 5}) + " " + change(3, new int[]{2}) + " " + change(10, new int[]{10}));
    }
}
```

**Expected output:**

```text
4 0 1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion over coins with a start index. | exponential | O(amount) |
| Optimal | dp[0] = 1. For each coin, for a from coin to amount: dp[a] += dp[a - coin]. | O(amount · coins) | O(amount) |

### Key trick

Processing one coin at a time fixes the order, so each combination is counted once.

### Follow-ups interviewers ask

- Ordered ways (Combination Sum IV, LeetCode 377)? Swap the loops.
- Fewest coins? Coin Change (1-D DP).

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Amount loop outside (counts permutations).
- dp[0] = 0 (should be 1).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(amount · coins) time and O(amount) extra space.
</details>

<details><summary>Why is this 2-D?</summary>
The full state is dp[coin index][amount]; the 1-D array is the compressed version.
</details>

## Quick revision

- **Problem:** Count how many combinations of coins make an amount.
- **Brute force:** recursion over coins with a start index. exponential.
- **Optimal:** dp[0] = 1. For each coin, for a from coin to amount: dp[a] += dp[a - coin]. O(amount · coins) time, O(amount) space.
- **Key trick:** Processing one coin at a time fixes the order, so each combination is counted once.
