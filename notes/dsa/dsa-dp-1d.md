# DSA: 1-D Dynamic Programming

> **Level:** Advanced · Dynamic programming solves a problem by combining answers to smaller versions of the same problem and saving each answer so it's computed only once. In 1-D DP the state is a single index, like dp[i] = best answer for the first i items.

## In one line

Dynamic programming solves a problem by combining answers to smaller versions of the same problem and saving each answer so it's computed only once. In 1-D DP the state is a single index, like dp[i] = best answer for the first i items.

## Real-life analogy

Climbing stairs and writing on each step how many ways there are to reach it. To fill in the next step you just add the numbers written on the one or two steps below, instead of recounting every route.

## Why it exists

- **Without it:** plain recursion recomputes the same subproblems again and again: Fibonacci-style recursion is O(2^n).
- **With it:** each subproblem is solved once and stored: O(n) states × O(work per state). Often only the last one or two values are needed, so space drops to O(1).

## How it works

Each numbered step below matches one move in the animation above.

1. **plain recursion** → **same subproblems** (`fib(30)`): Over 2.6 million calls. _(calls = 2692537)_
2. **same subproblems** → **cache / table** (`store fib(i)`): Each i computed once. _(states = 31)_
3. **cache / table** → **cache / table** (`dp[i] = dp[i-1] + dp[i-2]`): Bottom-up needs just two variables. _(space = O(1))_
4. **cache / table** → **answer** (`fib(50) instantly`): 12586269025.

## Small example

Three ways to write the same DP: plain recursion (slow), memoised recursion (top-down), and a table (bottom-up).

```java
public class Main {
    static long calls = 0;
    static long slow(int n) { calls++; return n <= 1 ? n : slow(n - 1) + slow(n - 2); }

    static long memo(int n, long[] m) {
        if (n <= 1) return n;
        if (m[n] != 0) return m[n];
        return m[n] = memo(n - 1, m) + memo(n - 2, m);
    }

    static long table(int n) {
        long a = 0, b = 1;                       // dp[i-2], dp[i-1]
        for (int i = 0; i < n; i++) { long c = a + b; a = b; b = c; }
        return a;
    }

    public static void main(String[] args) {
        System.out.println("slow(30) = " + slow(30) + " in " + calls + " calls");
        System.out.println("memo(50) = " + memo(50, new long[51]));
        System.out.println("table(50) = " + table(50));
    }
}
```

**Expected output:**

```text
slow(30) = 832040 in 2692537 calls
memo(50) = 12586269025
table(50) = 12586269025
```

## Hands-on: more code and commands

### How to recognise this pattern

- Count the number of ways, or find the min/max cost, or say whether something is possible.
- Choices at each step that depend on earlier choices (take or skip, 1 step or 2 steps).
- A brute-force recursion that would call itself with the same arguments many times.
- Words like 'subsequence', 'partition', 'decode', 'climb', 'rob'.
- n up to about 10^4 or 10^5 with a quadratic or linear recurrence.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Climbing Stairs](#lesson=dsa-dp-1d/climbing-stairs) | Easy | Bottom-up with two variables. |
| 2 | [Min Cost Climbing Stairs](#lesson=dsa-dp-1d/min-cost-climbing-stairs) | Easy | dp[i] = cost[i] + min(dp[i-1], dp[i-2]); answer min(dp[n-1], dp[n-2]). Two variables. |
| 3 | [House Robber](#lesson=dsa-dp-1d/house-robber) | Medium | dp[i] = max(dp[i-1], dp[i-2] + nums[i]) with two variables. |
| 4 | [House Robber II](#lesson=dsa-dp-1d/house-robber-ii) | Medium | Answer = max(rob(0..n-2), rob(1..n-1)); handle n = 1 separately. |
| 5 | [Longest Palindromic Substring](#lesson=dsa-dp-1d/longest-palindromic-substring) | Medium | For each centre i (and i, i+1), expand while s[l] == s[r]; track the longest. |
| 6 | [Palindromic Substrings](#lesson=dsa-dp-1d/palindromic-substrings) | Medium | Expand from each of 2n - 1 centres, adding 1 for each successful step. |
| 7 | [Decode Ways](#lesson=dsa-dp-1d/decode-ways) | Medium | dp[i] = ways to decode the first i chars. Add dp[i-1] if s[i-1] != '0'; add dp[i-2] if s[i-2..i-1] is 10..26. Two variables. |
| 8 | [Coin Change](#lesson=dsa-dp-1d/coin-change) | Medium | dp[0] = 0; dp[a] = min over coins c <= a of dp[a - c] + 1. Unreachable = amount + 1. |
| 9 | [Word Break](#lesson=dsa-dp-1d/word-break) | Medium | dp[0] = true; dp[i] = true if some j < i has dp[j] and s.substring(j, i) in the set. Limit j to the max word length. |
| 10 | [Longest Increasing Subsequence](#lesson=dsa-dp-1d/longest-increasing-subsequence) | Medium | tails[k] = smallest tail of an increasing subsequence of length k + 1. For each x, binary search the first tail >= x and replace it (or append). |
| 11 | [Partition Equal Subset Sum](#lesson=dsa-dp-1d/partition-equal-subset-sum) | Medium | If total is odd return false. dp[s] = can we make sum s. For each num, for s from target down to num: dp[s] |= dp[s - num]. |
| 12 | [Maximum Product Subarray (DP view)](#lesson=dsa-dp-1d/max-product-subarray-dp) | Medium | maxDp[i] = max(x, x·maxDp[i-1], x·minDp[i-1]); minDp[i] = min(same three). Answer = max over maxDp. |

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Not defining dp[i] in words first (most bugs come from a fuzzy state).
- Wrong base cases (dp[0] for 'empty' often needs to be 1 for counting problems).
- Iterating in the wrong order so dp[i] uses values not yet computed.
- Memo arrays using 0 as 'not computed' when 0 is a valid answer (use -1 or Integer[]).

## Interview corner

<details><summary>Top-down or bottom-up?</summary>
Top-down (memoised recursion) is easier to write from the brute force and only computes needed states. Bottom-up avoids recursion depth limits and makes space optimisation easy.
</details>

<details><summary>How to find the recurrence?</summary>
Define dp[i] in words, then ask: what is the last choice made to reach state i? Each option gives one term of the recurrence.
</details>

## Quick revision

- **Steps:** define the state, write the recurrence, set base cases, choose the order, then optimise space.
- **Memoisation:** top-down recursion with a cache.
- **Tabulation:** bottom-up loop over a dp array.
- **Space:** if dp[i] uses only dp[i-1] and dp[i-2], keep two variables.
