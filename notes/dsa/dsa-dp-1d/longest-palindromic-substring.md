# Longest Palindromic Substring

> **Level:** Intermediate · Find the longest substring that reads the same both ways.

## In one line

Find the longest substring that reads the same both ways.

## Real-life analogy

Dropping a pebble in a pond at each spot and watching the ripple spread while both sides match.

## Why it exists

- **Without it:** the brute force way is to check every substring. That takes O(n³) time and O(1) extra space.
- **With it:** For each centre i (and i, i+1), expand while s[l] == s[r]; track the longest. That takes O(n²) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **centre** → **expand l--, r++** (`centre 'a' (i=1)`): "babad": b-a-b matches. _(centre = 1, best = bab)_
2. **expand l--, r++** → **longest so far** (`"bab"`): Length 3.
3. **centre** → **expand l--, r++** (`centre 'b' (i=2)`): "aba" also length 3, not longer. _(centre = 2)_
4. **centre** → **expand l--, r++** (`gaps`): No two equal neighbours, so no even palindromes.
5. **longest so far** → **answer** (`"bab"`): First longest found.

## Small example

**Problem** (Medium · LeetCode 5 · Blind 75): Given `s`, return its longest palindromic substring.

**Examples:**

- `"babad"  →  "bab" (or "aba")`
- `"cbbd"   →  "bb"`

```java
public class Main {
    static int lo, len;
    static void expand(String s, int l, int r) {
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
        if (r - l - 1 > len) { lo = l + 1; len = r - l - 1; }
    }
    static String longestPalindrome(String s) {
        lo = 0; len = 0;
        for (int i = 0; i < s.length(); i++) { expand(s, i, i); expand(s, i, i + 1); }
        return s.substring(lo, lo + len);
    }

    public static void main(String[] args) {
        System.out.println(longestPalindrome("babad") + " " + longestPalindrome("cbbd") + " " + longestPalindrome("forgeeksskeegfor"));
    }
}
```

**Expected output:**

```text
bab bb geeksskeeg
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | check every substring. | O(n³) | O(1) |
| Optimal | For each centre i (and i, i+1), expand while s[l] == s[r]; track the longest. | O(n²) | O(1) |

### Key trick

There are 2n - 1 centres: every char and every gap.

### Follow-ups interviewers ask

- Count all palindromic substrings? Same expansion, count instead.
- Longest palindromic subsequence? 2-D DP.

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Forgetting even-length centres.
- Off-by-one when slicing after expansion.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n²) time and O(1) extra space. DP table isPal[i][j] = s[i]==s[j] && isPal[i+1][j-1] is also O(n²) but uses O(n²) space. Manacher is O(n).
</details>

<details><summary>Why is this listed under DP?</summary>
The DP table version is classic; expand-around-centre is the space-optimised way to use the same 'inner palindrome' fact.
</details>

## Quick revision

- **Problem:** Find the longest substring that reads the same both ways.
- **Brute force:** check every substring. O(n³).
- **Optimal:** For each centre i (and i, i+1), expand while s[l] == s[r]; track the longest. O(n²) time, O(1) space.
- **Key trick:** There are 2n - 1 centres: every char and every gap.
