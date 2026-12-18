# Longest Common Subsequence

> **Level:** Intermediate · Find the length of the longest sequence of characters that appears in both strings in order.

## In one line

Find the length of the longest sequence of characters that appears in both strings in order.

## Real-life analogy

Comparing two versions of a document and finding the longest list of lines that stayed in the same order. That's what diff tools do.

## Why it exists

- **Without it:** the brute force way is to all subsequences of one string, check in the other. That takes O(2^n · m) time and O(n) extra space.
- **With it:** dp[i][j] for prefixes: equal chars → dp[i-1][j-1] + 1, else max(dp[i-1][j], dp[i][j-1]). That takes O(m · n) time and O(m · n), or O(n) with two rows extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **dp[i-1][j-1]** → **dp[i][j]** (`a == a`): "abcde" vs "ace": dp[1][1] = 1. _(i = 1, j = 1, lcs = 1)_
2. **dp[i-1][j]** → **dp[i][j]** (`b vs c`): No match: carry the max. _(i = 2, j = 2, lcs = 1)_
3. **dp[i-1][j-1]** → **dp[i][j]** (`c == c`): dp[3][2] = dp[2][1] + 1 = 2. _(i = 3, j = 2, lcs = 2)_
4. **dp[i-1][j-1]** → **dp[i][j]** (`e == e`): dp[5][3] = dp[4][2] + 1 = 3. _(i = 5, j = 3, lcs = 3)_

## Small example

**Problem** (Medium · LeetCode 1143 · Blind 75): Given `text1` and `text2`, return the length of their longest common subsequence.

**Examples:**

- `"abcde", "ace"  →  3`
- `"abc", "def"    →  0`

```java
public class Main {
    static int lcs(String a, String b) {
        int[][] dp = new int[a.length() + 1][b.length() + 1];
        for (int i = 1; i <= a.length(); i++)
            for (int j = 1; j <= b.length(); j++)
                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
        return dp[a.length()][b.length()];
    }

    public static void main(String[] args) {
        System.out.println(lcs("abcde", "ace") + " " + lcs("abc", "abc") + " " + lcs("abc", "def"));
    }
}
```

**Expected output:**

```text
3 3 0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | all subsequences of one string, check in the other. | O(2^n · m) | O(n) |
| Optimal | dp[i][j] for prefixes: equal chars → dp[i-1][j-1] + 1, else max(dp[i-1][j], dp[i][j-1]). | O(m · n) | O(m · n), or O(n) with two rows |

### Key trick

If the last chars match, they're both in some LCS.

### Follow-ups interviewers ask

- Print the LCS? Walk back from dp[m][n].
- Shortest common supersequence = m + n - LCS.

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Confusing subsequence with substring (substring resets to 0 on mismatch).
- Indexing s.charAt(i) instead of i - 1 with a padded table.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(m · n), or O(n) with two rows extra space.
</details>

<details><summary>Where is LCS used?</summary>
diff/patch, git merge, plagiarism checkers and DNA alignment.
</details>

## Quick revision

- **Problem:** Find the length of the longest sequence of characters that appears in both strings in order.
- **Brute force:** all subsequences of one string, check in the other. O(2^n · m).
- **Optimal:** dp[i][j] for prefixes: equal chars → dp[i-1][j-1] + 1, else max(dp[i-1][j], dp[i][j-1]). O(m · n) time, O(m · n), or O(n) with two rows space.
- **Key trick:** If the last chars match, they're both in some LCS.
