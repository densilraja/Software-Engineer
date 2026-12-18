# Distinct Subsequences

> **Level:** Advanced · Count how many distinct ways t appears as a subsequence of s.

## In one line

Count how many distinct ways t appears as a subsequence of s.

## Real-life analogy

Counting how many ways you can cross out letters from a long word to leave a shorter word.

## Why it exists

- **Without it:** the brute force way is to all subsequences of s. That takes O(2^n) time and O(n) extra space.
- **With it:** dp[i][0] = 1. dp[i][j] = dp[i-1][j] (skip s[i-1]) + dp[i-1][j-1] if s[i-1] == t[j-1] (use it). One row, j going down. That takes O(m · n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **s[i-1]** → **use it** (`b`): "babgbag", "bag": dp = [1,1,0,0]. _(dp = [1,1,0,0])_
2. **s[i-1]** → **use it** (`a`): "ba" once. _(dp = [1,1,1,0])_
3. **s[i-1]** → **use it** (`b`): Another b start. _(dp = [1,2,1,0])_
4. **s[i-1]** → **use it** (`g`): "bag" once. _(dp = [1,2,1,1])_
5. **s[i-1]** → **use it** (`b, a, g`): b → [1,3,1,1], a → [1,3,4,1], g → [1,3,4,5]. _(dp = [1,3,4,5])_

## Small example

**Problem** (Hard · LeetCode 115): Given `s` and `t`, return the number of distinct subsequences of s that equal t.

**Examples:**

- `"rabbbit", "rabbit"  →  3`
- `"babgbag", "bag"     →  5`

```java
public class Main {
    static int numDistinct(String s, String t) {
        long[] dp = new long[t.length() + 1];
        dp[0] = 1;
        for (int i = 1; i <= s.length(); i++)
            for (int j = t.length(); j >= 1; j--)
                if (s.charAt(i - 1) == t.charAt(j - 1)) dp[j] += dp[j - 1];
        return (int) dp[t.length()];
    }

    public static void main(String[] args) {
        System.out.println(numDistinct("rabbbit", "rabbit") + " " + numDistinct("babgbag", "bag"));
    }
}
```

**Expected output:**

```text
3 5
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | all subsequences of s. | O(2^n) | O(n) |
| Optimal | dp[i][0] = 1. dp[i][j] = dp[i-1][j] (skip s[i-1]) + dp[i-1][j-1] if s[i-1] == t[j-1] (use it). One row, j going down. | O(m · n) | O(n) |

### Key trick

Each char of s is either used for the current char of t or skipped.

### Follow-ups interviewers ask

- Use long or mod, since counts grow fast.
- Number of matching subsequences (LeetCode 792) is a different, bucket-based problem.

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- dp[0][0] should be 1 (empty t matches once).
- Iterating j upwards in the 1-D version.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(n) extra space.
</details>

<details><summary>Why 3 for rabbbit?</summary>
There are three b's and you need two: C(3, 2) = 3.
</details>

## Quick revision

- **Problem:** Count how many distinct ways t appears as a subsequence of s.
- **Brute force:** all subsequences of s. O(2^n).
- **Optimal:** dp[i][0] = 1. dp[i][j] = dp[i-1][j] (skip s[i-1]) + dp[i-1][j-1] if s[i-1] == t[j-1] (use it). One row, j going down. O(m · n) time, O(n) space.
- **Key trick:** Each char of s is either used for the current char of t or skipped.
