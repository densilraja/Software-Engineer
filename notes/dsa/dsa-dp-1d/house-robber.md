# House Robber

> **Level:** Intermediate · Pick non-adjacent houses to maximise the money you collect.

## In one line

Pick non-adjacent houses to maximise the money you collect.

## Real-life analogy

Collecting donations along a street where neighbours refuse if you just visited next door. At each house: skip it, or take it and the best total from two houses back.

## Why it exists

- **Without it:** the brute force way is to try every subset with no two adjacent. That takes O(2^n) time and O(n) extra space.
- **With it:** dp[i] = max(dp[i-1], dp[i-2] + nums[i]) with two variables. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **house value** → **take: prev2 + x** (`2`): [2,7,9,3,1]: best 2. _(x = 2, best = 2)_
2. **house value** → **take: prev2 + x** (`7 vs 2`): Take 7 alone. _(x = 7, best = 7)_
3. **house value** → **take: prev2 + x** (`9: 2 + 9 = 11`): Better than 7. _(x = 9, best = 11)_
4. **house value** → **skip: prev1** (`3: 7 + 3 = 10 < 11`): Skip. _(x = 3, best = 11)_
5. **house value** → **take: prev2 + x** (`1: 11 + 1 = 12`): 2 + 9 + 1. _(x = 1, best = 12)_
6. **take: prev2 + x** → **best** (`12`): Houses 2, 9 and 1.

## Small example

**Problem** (Medium · LeetCode 198 · Blind 75): Given `nums[i]` money in each house, return the max amount without taking two adjacent houses.

**Examples:**

- `[1,2,3,1]     →  4`
- `[2,7,9,3,1]   →  12`

```java
public class Main {
    static int rob(int[] nums) {
        int prev2 = 0, prev1 = 0;
        for (int x : nums) { int cur = Math.max(prev1, prev2 + x); prev2 = prev1; prev1 = cur; }
        return prev1;
    }

    public static void main(String[] args) {
        System.out.println(rob(new int[]{1, 2, 3, 1}) + " " + rob(new int[]{2, 7, 9, 3, 1}) + " " + rob(new int[]{2, 1, 1, 2}));
    }
}
```

**Expected output:**

```text
4 12 4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every subset with no two adjacent. | O(2^n) | O(n) |
| Optimal | dp[i] = max(dp[i-1], dp[i-2] + nums[i]) with two variables. | O(n) | O(1) |

### Key trick

Each house is take (plus two back) or skip (one back).

### Follow-ups interviewers ask

- Houses in a circle? House Robber II.
- Houses in a tree (LeetCode 337)? DFS returning (take, skip).

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Greedy picking of the largest houses.
- Taking every other house (fails on [2,1,1,2]).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why does every-other-house fail?</summary>
[2,1,1,2]: best is 2 + 2 = 4 using houses 0 and 3, which are three apart.
</details>

## Quick revision

- **Problem:** Pick non-adjacent houses to maximise the money you collect.
- **Brute force:** try every subset with no two adjacent. O(2^n).
- **Optimal:** dp[i] = max(dp[i-1], dp[i-2] + nums[i]) with two variables. O(n) time, O(1) space.
- **Key trick:** Each house is take (plus two back) or skip (one back).
