# Interleaving String

> **Level:** Intermediate · Check whether s3 is formed by interleaving s1 and s2 while keeping each one's order.

## In one line

Check whether s3 is formed by interleaving s1 and s2 while keeping each one's order.

## Real-life analogy

Shuffling two decks of cards together riffle-style. Each deck keeps its own order, and you want to know if a given final deck could come from such a shuffle.

## Why it exists

- **Without it:** the brute force way is to recursion choosing s1 or s2 at each step. That takes O(2^(m+n)) time and O(m + n) extra space.
- **With it:** dp[i][j] = (dp[i-1][j] && s1[i-1] == s3[i+j-1]) || (dp[i][j-1] && s2[j-1] == s3[i+j-1]). That takes O(m · n) time and O(n) with one row extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **take from s1** → **dp[i][j]** (`a, a from s1`): s3 starts "aa". _(i = 2, j = 0)_
2. **take from s2** → **dp[i][j]** (`d, b, b from s2`): "aadbb". _(i = 2, j = 3)_
3. **take from s1** → **dp[i][j]** (`c from s1`): "aadbbc". _(i = 3, j = 3)_
4. **take from s2** → **dp[i][j]** (`mix the rest`): Where both strings offer the same char, the table keeps both options open. _(i = 4, j = 5)_
5. **dp[i][j]** → **dp[m][n]** (`true`): dp[5][5] is reachable.

## Small example

**Problem** (Medium · LeetCode 97): Return `true` if `s3` is an interleaving of `s1` and `s2`.

**Examples:**

- `"aabcc", "dbbca", "aadbbcbcac"  →  true`
- `"aabcc", "dbbca", "aadbbbaccc"  →  false`

```java
public class Main {
    static boolean isInterleave(String a, String b, String c) {
        if (a.length() + b.length() != c.length()) return false;
        boolean[][] dp = new boolean[a.length() + 1][b.length() + 1];
        dp[0][0] = true;
        for (int i = 0; i <= a.length(); i++)
            for (int j = 0; j <= b.length(); j++) {
                if (i > 0 && dp[i - 1][j] && a.charAt(i - 1) == c.charAt(i + j - 1)) dp[i][j] = true;
                if (j > 0 && dp[i][j - 1] && b.charAt(j - 1) == c.charAt(i + j - 1)) dp[i][j] = true;
            }
        return dp[a.length()][b.length()];
    }

    public static void main(String[] args) {
        System.out.println(isInterleave("aabcc", "dbbca", "aadbbcbcac") + " " + isInterleave("aabcc", "dbbca", "aadbbbaccc") + " " + isInterleave("", "", ""));
    }
}
```

**Expected output:**

```text
true false true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion choosing s1 or s2 at each step. | O(2^(m+n)) | O(m + n) |
| Optimal | dp[i][j] = (dp[i-1][j] && s1[i-1] == s3[i+j-1]) \|\| (dp[i][j-1] && s2[j-1] == s3[i+j-1]). | O(m · n) | O(n) with one row |

### Key trick

Position in s3 is always i + j, so two indices are enough.

### Follow-ups interviewers ask

- Return one interleaving? Backtrack through the table.
- Three strings? 3-D DP.

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Forgetting the length check m + n == s3.length.
- Greedy matching (fails when both strings match the next char).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(n) with one row extra space.
</details>

<details><summary>Why does greedy fail?</summary>
When s1 and s2 both offer the next character, the wrong pick can make a later step impossible.
</details>

## Quick revision

- **Problem:** Check whether s3 is formed by interleaving s1 and s2 while keeping each one's order.
- **Brute force:** recursion choosing s1 or s2 at each step. O(2^(m+n)).
- **Optimal:** dp[i][j] = (dp[i-1][j] && s1[i-1] == s3[i+j-1]) || (dp[i][j-1] && s2[j-1] == s3[i+j-1]). O(m · n) time, O(n) with one row space.
- **Key trick:** Position in s3 is always i + j, so two indices are enough.
