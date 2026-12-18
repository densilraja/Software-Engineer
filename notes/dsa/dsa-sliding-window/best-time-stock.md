# Best Time to Buy and Sell Stock

> **Level:** Beginner · Pick one day to buy and a later day to sell to make the maximum profit.

## In one line

Pick one day to buy and a later day to sell to make the maximum profit.

## Real-life analogy

Walking through a market week by week remembering the lowest price you've seen. Each day you ask: if I had bought at that lowest price, what would I make selling today?

## Why it exists

- **Without it:** the brute force way is to try every buy day with every later sell day. That takes O(n²) time and O(1) extra space.
- **With it:** Keep minPrice so far; profit today = price - minPrice; keep the max. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **today's price** → **min so far** (`7: min = 7`): First day only sets the minimum. _(price = 7, min = 7, best = 0)_
2. **today's price** → **min so far** (`1: min = 1`): New lowest price: the window restarts here. _(price = 1, min = 1)_
3. **today's price** → **price - min** (`5 - 1 = 4`): Selling at 5 gives 4. _(price = 5, best = 4)_
4. **today's price** → **price - min** (`3 - 1 = 2`): Worse than 4, keep 4. _(price = 3)_
5. **today's price** → **price - min** (`6 - 1 = 5`): New best. _(price = 6, best = 5)_
6. **price - min** → **best profit** (`5`): Day 4 (price 4) gives 3, so the answer stays 5.

## Small example

**Problem** (Easy · LeetCode 121 · Blind 75): Given `prices[i]` for day i, return the max profit from one buy followed by one later sell, or 0 if no profit is possible.

**Examples:**

- `[7,1,5,3,6,4]  →  5 (buy at 1, sell at 6)`
- `[7,6,4,3,1]    →  0`

```java
public class Main {
    static int maxProfit(int[] prices) {
        int min = Integer.MAX_VALUE, best = 0;
        for (int p : prices) {
            min = Math.min(min, p);
            best = Math.max(best, p - min);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4}));
        System.out.println(maxProfit(new int[]{7, 6, 4, 3, 1}));
    }
}
```

**Expected output:**

```text
5
0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every buy day with every later sell day. | O(n²) | O(1) |
| Optimal | Keep minPrice so far; profit today = price - minPrice; keep the max. | O(n) | O(1) |

### Key trick

The best sell today always pairs with the cheapest day before it.

### Follow-ups interviewers ask

- Unlimited transactions (Stock II)? Add every positive day-to-day difference.
- With cooldown or fee? DP with hold/sold states (see 2-D DP).

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Selling before buying (using a later minimum).
- Returning a negative profit instead of 0.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. This is a window whose left edge jumps to any new minimum.
</details>

<details><summary>Why is this a sliding window?</summary>
left = day of the minimum, right = today. When a lower price appears, the window restarts there because no earlier buy can beat it.
</details>

## Quick revision

- **Problem:** Pick one day to buy and a later day to sell to make the maximum profit.
- **Brute force:** try every buy day with every later sell day. O(n²).
- **Optimal:** Keep minPrice so far; profit today = price - minPrice; keep the max. O(n) time, O(1) space.
- **Key trick:** The best sell today always pairs with the cheapest day before it.
