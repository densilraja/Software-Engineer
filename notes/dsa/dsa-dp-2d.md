# DSA: 2-D Dynamic Programming

> **Level:** Advanced · In 2-D DP the answer for a state depends on two indices, like dp[i][j] for the first i characters of one string and the first j of another, or the best path to cell (i, j). You fill a table in an order where every cell's dependencies are already done.

## In one line

In 2-D DP the answer for a state depends on two indices, like dp[i][j] for the first i characters of one string and the first j of another, or the best path to cell (i, j). You fill a table in an order where every cell's dependencies are already done.

## Real-life analogy

Filling in a mileage chart between cities row by row. Each cell is worked out from cells you have already filled, above or to the left.

## Why it exists

- **Without it:** recursion branches on two choices at each of two indices: exponential time.
- **With it:** there are m × n states, each computed once: O(m · n), and often only the previous row is needed, so space drops to O(n).

## How it works

Each numbered step below matches one move in the animation above.

1. **cell above** → **dp[i][j]** (`row 0 and col 0 = 1`): Only one way along an edge. _(row = 0)_
2. **cell to the left** → **dp[i][j]** (`row 1: 1, 2, 3, 4`): Each cell adds up + left. _(row = 1)_
3. **cell above** → **dp[i][j]** (`row 2: 1, 3, 6, 10`): Built from row 1. _(row = 2)_
4. **dp[i][j]** → **bottom-right** (`10`): C(5, 2) = 10. _(paths = 10)_

## Small example

Unique paths on a grid: each cell is the sum of the cell above and the cell to the left.

```java
public class Main {
    public static void main(String[] args) {
        int m = 3, n = 4;
        int[][] dp = new int[m][n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                dp[i][j] = (i == 0 || j == 0) ? 1 : dp[i - 1][j] + dp[i][j - 1];
        for (int[] row : dp) System.out.println(Arrays.toString(row));
        System.out.println("paths = " + dp[m - 1][n - 1]);
    }
}
```

**Expected output:**

```text
[1, 1, 1, 1]
[1, 2, 3, 4]
[1, 3, 6, 10]
paths = 10
```

## Hands-on: more code and commands

### How to recognise this pattern

- Two strings or arrays compared position by position (LCS, edit distance, interleaving).
- A grid where you move right/down or in 4 directions with a cost or count.
- Items with weights and a capacity (knapsack, coin change ways, target sum).
- A range [i, j] where the last choice splits it (burst balloons, matrix chain).
- Several states per step (holding / not holding a stock, cooldown).

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Unique Paths](#lesson=dsa-dp-2d/unique-paths) | Medium | One row: row[j] += row[j-1] for each new row. |
| 2 | [Longest Common Subsequence](#lesson=dsa-dp-2d/longest-common-subsequence) | Medium | dp[i][j] for prefixes: equal chars → dp[i-1][j-1] + 1, else max(dp[i-1][j], dp[i][j-1]). |
| 3 | [Best Time to Buy and Sell Stock with Cooldown](#lesson=dsa-dp-2d/stock-with-cooldown) | Medium | hold = max(hold, rest - p); sold = hold_prev + p; rest = max(rest, sold_prev). |
| 4 | [Coin Change II](#lesson=dsa-dp-2d/coin-change-ii) | Medium | dp[0] = 1. For each coin, for a from coin to amount: dp[a] += dp[a - coin]. |
| 5 | [Target Sum](#lesson=dsa-dp-2d/target-sum) | Medium | P - N = target and P + N = total, so P = (total + target) / 2. Count subsets summing to P with 0/1 knapsack counting (iterate down). |
| 6 | [Interleaving String](#lesson=dsa-dp-2d/interleaving-string) | Medium | dp[i][j] = (dp[i-1][j] && s1[i-1] == s3[i+j-1]) || (dp[i][j-1] && s2[j-1] == s3[i+j-1]). |
| 7 | [Longest Increasing Path in a Matrix](#lesson=dsa-dp-2d/longest-increasing-path-matrix) | Hard | memo[r][c] = 1 + max(memo of strictly bigger neighbours). DFS from every cell, reuse memo. |
| 8 | [Edit Distance](#lesson=dsa-dp-2d/edit-distance) | Medium | dp[i][0] = i, dp[0][j] = j. Equal chars → dp[i-1][j-1]; else 1 + min(dp[i-1][j] delete, dp[i][j-1] insert, dp[i-1][j-1] replace). |
| 9 | [Distinct Subsequences](#lesson=dsa-dp-2d/distinct-subsequences) | Hard | dp[i][0] = 1. dp[i][j] = dp[i-1][j] (skip s[i-1]) + dp[i-1][j-1] if s[i-1] == t[j-1] (use it). One row, j going down. |
| 10 | [Burst Balloons](#lesson=dsa-dp-2d/burst-balloons) | Hard | Pad with 1s. dp[l][r] = max over k in (l, r) of dp[l][k] + dp[k][r] + a[l]·a[k]·a[r], filling by increasing length. |
| 11 | [0/1 Knapsack](#lesson=dsa-dp-2d/knapsack-01) | Medium | dp[i][w] = max(skip: dp[i-1][w], take: dp[i-1][w - wt] + val). 1-D with w from W down to wt. |

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Off-by-one: using dp sized m × n when you need (m + 1) × (n + 1) for empty prefixes.
- Wrong fill order (interval DP must go by increasing length).
- Overwriting values you still need when compressing to one row.
- Confusing 0/1 knapsack (iterate capacity down) with unbounded (iterate up).

## Interview corner

<details><summary>How do you reduce 2-D DP to 1-D space?</summary>
If row i only uses row i - 1, keep one array. Iterate j in the direction that doesn't overwrite values you still need.
</details>

<details><summary>Combinations vs permutations in coin DP?</summary>
Loop coins outside and amounts inside to count combinations; loop amounts outside to count ordered sequences.
</details>

## Quick revision

- **Two strings:** dp[i][j] for prefixes of length i and j.
- **LCS:** match → dp[i-1][j-1] + 1, else max(dp[i-1][j], dp[i][j-1]).
- **Edit distance:** match → dp[i-1][j-1], else 1 + min(insert, delete, replace).
- **0/1 knapsack:** capacity loop goes downwards in 1-D form.
