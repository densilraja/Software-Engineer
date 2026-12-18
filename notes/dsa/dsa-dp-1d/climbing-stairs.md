# Climbing Stairs

> **Level:** Beginner · Count the ways to climb n stairs taking 1 or 2 steps at a time.

## In one line

Count the ways to climb n stairs taking 1 or 2 steps at a time.

## Real-life analogy

To stand on step 10 you must have come from step 9 or step 8, so the ways to reach 10 are the ways to reach 9 plus the ways to reach 8.

## Why it exists

- **Without it:** the brute force way is to recursion ways(n) = ways(n-1) + ways(n-2). That takes O(2^n) time and O(n) extra space.
- **With it:** Bottom-up with two variables. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **ways(i-2)** → **ways(i)** (`ways(2) = 1 + 1`): n = 5. _(i = 2, ways = 2)_
2. **ways(i-1)** → **ways(i)** (`ways(3) = 1 + 2`): Add the two steps below. _(i = 3, ways = 3)_
3. **ways(i-1)** → **ways(i)** (`ways(4) = 2 + 3`): Same rule again. _(i = 4, ways = 5)_
4. **ways(i-1)** → **ways(i)** (`ways(5) = 3 + 5`): Last step. _(i = 5, ways = 8)_
5. **ways(i)** → **ways(n)** (`8`): O(n) time, O(1) space.

## Small example

**Problem** (Easy · LeetCode 70 · Blind 75): Given `n`, return the number of distinct ways to reach the top using steps of 1 or 2.

**Examples:**

- `n = 2  →  2`
- `n = 3  →  3`
- `n = 5  →  8`

```java
public class Main {
    static int climbStairs(int n) {
        int a = 1, b = 1;                 // ways(0), ways(1)
        for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }
        return b;
    }

    public static void main(String[] args) {
        System.out.println(climbStairs(2) + " " + climbStairs(3) + " " + climbStairs(5) + " " + climbStairs(10));
    }
}
```

**Expected output:**

```text
2 3 8 89
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion ways(n) = ways(n-1) + ways(n-2). | O(2^n) | O(n) |
| Optimal | Bottom-up with two variables. | O(n) | O(1) |

### Key trick

It's Fibonacci shifted by one.

### Follow-ups interviewers ask

- Steps of 1, 2 or 3? Add a third term.
- A set of allowed step sizes? dp[i] = sum of dp[i - s].

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Wrong base cases (ways(0) = 1, ways(1) = 1).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why is ways(0) = 1?</summary>
There is exactly one way to be at the bottom: do nothing. It makes the recurrence give ways(2) = 2.
</details>

## Quick revision

- **Problem:** Count the ways to climb n stairs taking 1 or 2 steps at a time.
- **Brute force:** recursion ways(n) = ways(n-1) + ways(n-2). O(2^n).
- **Optimal:** Bottom-up with two variables. O(n) time, O(1) space.
- **Key trick:** It's Fibonacci shifted by one.
