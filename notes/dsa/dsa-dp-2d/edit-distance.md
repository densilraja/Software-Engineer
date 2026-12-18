# Edit Distance

> **Level:** Intermediate · Find the fewest single-character inserts, deletes or replacements to turn one word into another.

## In one line

Find the fewest single-character inserts, deletes or replacements to turn one word into another.

## Real-life analogy

Autocorrect working out how 'far' your typo is from each real word. 'helo' is one insert away from 'hello'.

## Why it exists

- **Without it:** the brute force way is to recursion trying all three operations on mismatch. That takes O(3^(m+n)) time and O(m + n) extra space.
- **With it:** dp[i][0] = i, dp[0][j] = j. Equal chars → dp[i-1][j-1]; else 1 + min(dp[i-1][j] delete, dp[i][j-1] insert, dp[i-1][j-1] replace). That takes O(m · n) time and O(n) with two rows extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **replace** → **dp[i][j]** (`h → r`): horse → ros: replace h with r. _(ops = 1, word = rorse)_
2. **dp[i][j]** → **dp[i][j]** (`o == o`): Free. _(ops = 1)_
3. **delete** → **dp[i][j]** (`delete r`): rorse → rose. _(ops = 2, word = rose)_
4. **dp[i][j]** → **dp[i][j]** (`s == s`): Free.
5. **delete** → **dp[i][j]** (`delete e`): rose → ros. _(ops = 3, word = ros)_

## Small example

**Problem** (Medium · LeetCode 72): Given `word1` and `word2`, return the minimum number of operations (insert, delete, replace a char) to convert word1 into word2.

**Examples:**

- `"horse", "ros"           →  3`
- `"intention", "execution"  →  5`

```java
public class Main {
    static int minDistance(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++)
                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1]
                         : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
        return dp[m][n];
    }

    public static void main(String[] args) {
        System.out.println(minDistance("horse", "ros") + " " + minDistance("intention", "execution") + " " + minDistance("", "abc"));
    }
}
```

**Expected output:**

```text
3 5 3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion trying all three operations on mismatch. | O(3^(m+n)) | O(m + n) |
| Optimal | dp[i][0] = i, dp[0][j] = j. Equal chars → dp[i-1][j-1]; else 1 + min(dp[i-1][j] delete, dp[i][j-1] insert, dp[i-1][j-1] replace). | O(m · n) | O(n) with two rows |

### Key trick

Each of the three neighbours is one operation.

### Follow-ups interviewers ask

- One Edit Distance (LeetCode 161) is an O(n) check.
- Damerau-Levenshtein adds swaps of adjacent chars.

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Wrong base row/column.
- Adding 1 even when the chars match.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(n) with two rows extra space.
</details>

<details><summary>Where is it used?</summary>
Spell checkers, fuzzy search, DNA comparison and 'did you mean' suggestions.
</details>

## Quick revision

- **Problem:** Find the fewest single-character inserts, deletes or replacements to turn one word into another.
- **Brute force:** recursion trying all three operations on mismatch. O(3^(m+n)).
- **Optimal:** dp[i][0] = i, dp[0][j] = j. Equal chars → dp[i-1][j-1]; else 1 + min(dp[i-1][j] delete, dp[i][j-1] insert, dp[i-1][j-1] replace). O(m · n) time, O(n) with two rows space.
- **Key trick:** Each of the three neighbours is one operation.
