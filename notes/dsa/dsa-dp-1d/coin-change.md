# Coin Change

> **Level:** Intermediate · Find the fewest coins needed to make an amount.

## In one line

Find the fewest coins needed to make an amount.

## Real-life analogy

Working out the fewest notes for every amount from ₹1 up to the bill. For each amount, try each note and look up the best answer for what's left.

## Why it exists

- **Without it:** the brute force way is to recursion trying every coin at every step. That takes O(coins^amount) time and O(amount) extra space.
- **With it:** dp[0] = 0; dp[a] = min over coins c <= a of dp[a - c] + 1. Unreachable = amount + 1. That takes O(amount · coins) time and O(amount) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **amount a** → **try each coin** (`dp[1..5]`): [1,3,4], 6: dp = [0,1,2,1,1,2]. _(dp = [0,1,2,1,1,2])_
2. **try each coin** → **dp table** (`a = 6, coin 1`): dp[5] + 1 = 3. _(a = 6, best = 3)_
3. **try each coin** → **dp table** (`coin 3`): dp[3] + 1 = 2. _(best = 2)_
4. **try each coin** → **dp table** (`coin 4`): dp[2] + 1 = 3, no better. _(best = 2)_
5. **dp table** → **dp[amount]** (`2`): 3 + 3. Greedy would give 3.

## Small example

**Problem** (Medium · LeetCode 322 · Blind 75): Given `coins` and `amount`, return the fewest coins that sum to amount (unlimited supply), or -1.

**Examples:**

- `[1,2,5], 11  →  3 (5 + 5 + 1)`
- `[2], 3       →  -1`
- `[1], 0       →  0`

```java
public class Main {
    static int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++)
            for (int c : coins)
                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
        return dp[amount] > amount ? -1 : dp[amount];
    }

    public static void main(String[] args) {
        System.out.println(coinChange(new int[]{1, 2, 5}, 11) + " " + coinChange(new int[]{2}, 3) + " " + coinChange(new int[]{1}, 0));
        System.out.println(coinChange(new int[]{1, 3, 4}, 6));
    }
}
```

**Expected output:**

```text
3 -1 0
2
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion trying every coin at every step. | O(coins^amount) | O(amount) |
| Optimal | dp[0] = 0; dp[a] = min over coins c <= a of dp[a - c] + 1. Unreachable = amount + 1. | O(amount · coins) | O(amount) |

### Key trick

Greedy (largest coin first) fails for coins like [1,3,4] and amount 6.

### Follow-ups interviewers ask

- Number of ways? Coin Change II (2-D DP / combinations).
- Return the coins used? Store the last coin per amount.

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Greedy.
- Using Integer.MAX_VALUE and overflowing on + 1.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(amount · coins) time and O(amount) extra space. BFS on amounts also works.
</details>

<details><summary>Why does greedy fail?</summary>
[1,3,4], 6: greedy takes 4 + 1 + 1 = 3 coins, but 3 + 3 is 2 coins.
</details>

## Quick revision

- **Problem:** Find the fewest coins needed to make an amount.
- **Brute force:** recursion trying every coin at every step. O(coins^amount).
- **Optimal:** dp[0] = 0; dp[a] = min over coins c <= a of dp[a - c] + 1. Unreachable = amount + 1. O(amount · coins) time, O(amount) space.
- **Key trick:** Greedy (largest coin first) fails for coins like [1,3,4] and amount 6.
