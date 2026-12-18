# Best Time to Buy and Sell Stock with Cooldown

> **Level:** Intermediate · Maximise stock profit with unlimited trades but a one-day cooldown after each sale.

## In one line

Maximise stock profit with unlimited trades but a one-day cooldown after each sale.

## Real-life analogy

A shopkeeper who, after selling stock, must close the shop for a day before buying again. Each day they're either holding stock, just sold, or resting.

## Why it exists

- **Without it:** the brute force way is to recursion over buy/sell/skip each day. That takes O(3^n) time and O(n) extra space.
- **With it:** hold = max(hold, rest - p); sold = hold_prev + p; rest = max(rest, sold_prev). That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **rest** → **hold** (`day 0: buy at 1`): [1,2,3,0,2]: hold = -1. _(hold = -1, sold = -inf, rest = 0)_
2. **hold** → **sold** (`day 1: sell at 2`): sold = 1. _(hold = -1, sold = 1, rest = 0)_
3. **hold** → **sold** (`day 2: sell at 3`): sold = 2 (holding from day 0). _(sold = 2, rest = 1)_
4. **sold** → **rest** (`day 3: cooldown, buy at 0`): rest = 2; hold = max(-1, 1 - 0) = 1. _(hold = 1, sold = -1, rest = 2)_
5. **hold** → **sold** (`day 4: sell at 2`): sold = 1 + 2 = 3. _(sold = 3, rest = 2)_
6. **sold** → **max(sold, rest)** (`3`): Buy 1, sell 2, rest, buy 0, sell 2.

## Small example

**Problem** (Medium · LeetCode 309): Given `prices`, return the max profit with any number of transactions, where after selling you can't buy the next day.

**Examples:**

- `[1,2,3,0,2]  →  3 (buy, sell, cooldown, buy, sell)`
- `[1]          →  0`

```java
public class Main {
    static int maxProfit(int[] prices) {
        int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;
        for (int p : prices) {
            int prevHold = hold, prevSold = sold;
            hold = Math.max(hold, rest - p);   // keep holding, or buy after resting
            sold = prevHold + p;               // sell today
            rest = Math.max(rest, prevSold);   // cooldown or keep resting
        }
        return Math.max(sold, rest);
    }

    public static void main(String[] args) {
        System.out.println(maxProfit(new int[]{1, 2, 3, 0, 2}) + " " + maxProfit(new int[]{1}) + " " + maxProfit(new int[]{6, 1, 3, 2, 4, 7}));
    }
}
```

**Expected output:**

```text
3 0 6
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion over buy/sell/skip each day. | O(3^n) | O(n) |
| Optimal | hold = max(hold, rest - p); sold = hold_prev + p; rest = max(rest, sold_prev). | O(n) | O(1) |

### Key trick

Draw the state machine: rest → hold (buy), hold → sold (sell), sold → rest (cooldown).

### Follow-ups interviewers ask

- With a transaction fee (LeetCode 714): sold = hold + p - fee, no cooldown.
- At most k transactions (LeetCode 188): dp[k][hold].

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Updating states in place so today's sold uses today's hold.
- Allowing a buy right after selling.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why is this 2-D DP?</summary>
The state is (day, status). Written with variables it looks 1-D, but the table is days × 3.
</details>

## Quick revision

- **Problem:** Maximise stock profit with unlimited trades but a one-day cooldown after each sale.
- **Brute force:** recursion over buy/sell/skip each day. O(3^n).
- **Optimal:** hold = max(hold, rest - p); sold = hold_prev + p; rest = max(rest, sold_prev). O(n) time, O(1) space.
- **Key trick:** Draw the state machine: rest → hold (buy), hold → sold (sell), sold → rest (cooldown).
