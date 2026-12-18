# Min Cost Climbing Stairs

> **Level:** Beginner · Reach the top of a staircase paying the cost of each step you stand on, as cheaply as possible.

## In one line

Reach the top of a staircase paying the cost of each step you stand on, as cheaply as possible.

## Real-life analogy

A toll road with toll booths on each step. You can skip one booth at a time; you want the cheapest total toll to the top.

## Why it exists

- **Without it:** the brute force way is to recursion trying both moves from every step. That takes O(2^n) time and O(n) extra space.
- **With it:** dp[i] = cost[i] + min(dp[i-1], dp[i-2]); answer min(dp[n-1], dp[n-2]). Two variables. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **dp[i-2]** → **dp[i] = cost + min** (`dp[0] 10, dp[1] 15`): [10,15,20]. _(a = 10, b = 15)_
2. **dp[i-1]** → **dp[i] = cost + min** (`dp[2] = 20 + 10 = 30`): Come from step 0. _(a = 15, b = 30)_
3. **dp[i] = cost + min** → **min of last two** (`min(15, 30) = 15`): Start at step 1 and jump two to the top.

## Small example

**Problem** (Easy · LeetCode 746): Given `cost[i]` for each step, you may start at step 0 or 1 and climb 1 or 2 steps. Return the minimum cost to reach the top (beyond the last step).

**Examples:**

- `[10,15,20]                       →  15`
- `[1,100,1,1,1,100,1,1,100,1]      →  6`

```java
public class Main {
    static int minCostClimbingStairs(int[] cost) {
        int a = cost[0], b = cost[1];
        for (int i = 2; i < cost.length; i++) { int c = cost[i] + Math.min(a, b); a = b; b = c; }
        return Math.min(a, b);
    }

    public static void main(String[] args) {
        System.out.println(minCostClimbingStairs(new int[]{10, 15, 20}));
        System.out.println(minCostClimbingStairs(new int[]{1, 100, 1, 1, 1, 100, 1, 1, 100, 1}));
    }
}
```

**Expected output:**

```text
15
6
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion trying both moves from every step. | O(2^n) | O(n) |
| Optimal | dp[i] = cost[i] + min(dp[i-1], dp[i-2]); answer min(dp[n-1], dp[n-2]). Two variables. | O(n) | O(1) |

### Key trick

The top is past the last step, so you can finish from either of the last two.

### Follow-ups interviewers ask

- Return the path? Store which choice was taken.
- Frog jump with k steps? min over the last k.

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Paying cost at the top.
- Forgetting you can start at step 1.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>What's dp[i] in words?</summary>
The cheapest total cost to stand on step i, including its own cost.
</details>

## Quick revision

- **Problem:** Reach the top of a staircase paying the cost of each step you stand on, as cheaply as possible.
- **Brute force:** recursion trying both moves from every step. O(2^n).
- **Optimal:** dp[i] = cost[i] + min(dp[i-1], dp[i-2]); answer min(dp[n-1], dp[n-2]). Two variables. O(n) time, O(1) space.
- **Key trick:** The top is past the last step, so you can finish from either of the last two.
