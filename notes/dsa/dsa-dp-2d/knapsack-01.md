# 0/1 Knapsack

> **Level:** Intermediate · Pick items (each at most once) with the most total value that fit within a weight limit.

## In one line

Pick items (each at most once) with the most total value that fit within a weight limit.

## Real-life analogy

Packing a 10 kg backpack for a trek from items with different weights and usefulness. Each item either goes in or stays home.

## Why it exists

- **Without it:** the brute force way is to try all 2^n subsets. That takes O(2^n · n) time and O(n) extra space.
- **With it:** dp[i][w] = max(skip: dp[i-1][w], take: dp[i-1][w - wt] + val). 1-D with w from W down to wt. That takes O(n · W) time and O(W) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **item i** → **take** (`1 kg, value 1`): W = 7. Every capacity can hold it. _(dp7 = 1)_
2. **item i** → **take** (`3 kg, value 4`): dp[7] = dp[4] + 4 = 5. _(dp7 = 5)_
3. **item i** → **take** (`4 kg, value 5`): dp[7] = dp[3] + 5 = 9. _(dp7 = 9)_
4. **item i** → **skip** (`5 kg, value 7`): dp[2] + 7 = 8 < 9: skip. _(dp7 = 9)_
5. **skip** → **dp[W]** (`9`): 3 kg + 4 kg items.

## Small example

**Problem** (Medium): Given `weights`, `values` and capacity `W`, return the maximum total value of items whose weights sum to at most W. Each item is used at most once.

**Examples:**

- `weights [1,3,4,5], values [1,4,5,7], W 7  →  9 (items 3 kg + 4 kg)`
- `weights [10], values [5], W 5              →  0`

```java
public class Main {
    static int knapsack(int[] wt, int[] val, int W) {
        int[] dp = new int[W + 1];
        for (int i = 0; i < wt.length; i++)
            for (int w = W; w >= wt[i]; w--)
                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);
        return dp[W];
    }

    public static void main(String[] args) {
        System.out.println(knapsack(new int[]{1, 3, 4, 5}, new int[]{1, 4, 5, 7}, 7));
        System.out.println(knapsack(new int[]{10}, new int[]{5}, 5));
        System.out.println(knapsack(new int[]{2, 3, 4, 5}, new int[]{3, 4, 5, 6}, 5));
    }
}
```

**Expected output:**

```text
9
0
7
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try all 2^n subsets. | O(2^n · n) | O(n) |
| Optimal | dp[i][w] = max(skip: dp[i-1][w], take: dp[i-1][w - wt] + val). 1-D with w from W down to wt. | O(n · W) | O(W) |

### Key trick

Going down keeps each item to a single use; going up would make it unbounded knapsack.

### Follow-ups interviewers ask

- Unbounded knapsack: loop w upwards.
- Large W but small values? DP on value instead (min weight for each value).
- Fractional knapsack is greedy by value/weight.

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Looping capacity upwards (reuses items).
- Greedy by value per kg (only correct for the fractional version).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n · W) time and O(W) extra space.
</details>

<details><summary>Is O(n · W) polynomial?</summary>
Pseudo-polynomial: it depends on the number W, not its size in bits. Knapsack is NP-hard in general.
</details>

## Quick revision

- **Problem:** Pick items (each at most once) with the most total value that fit within a weight limit.
- **Brute force:** try all 2^n subsets. O(2^n · n).
- **Optimal:** dp[i][w] = max(skip: dp[i-1][w], take: dp[i-1][w - wt] + val). 1-D with w from W down to wt. O(n · W) time, O(W) space.
- **Key trick:** Going down keeps each item to a single use; going up would make it unbounded knapsack.
