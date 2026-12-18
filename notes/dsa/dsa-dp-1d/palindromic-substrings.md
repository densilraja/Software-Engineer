# Palindromic Substrings

> **Level:** Intermediate · Count how many substrings are palindromes.

## In one line

Count how many substrings are palindromes.

## Real-life analogy

The same ripple idea, but you count every ripple that still matches, not just the biggest.

## Why it exists

- **Without it:** the brute force way is to check every substring. That takes O(n³) time and O(1) extra space.
- **With it:** Expand from each of 2n - 1 centres, adding 1 for each successful step. That takes O(n²) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **centre** → **expand** (`'a' at 0`): "aaa": a. _(count = 1)_
2. **centre** → **expand** (`gap 0|1`): aa. _(count = 2)_
3. **centre** → **expand** (`'a' at 1`): a, then aaa. _(count = 4)_
4. **centre** → **expand** (`gap 1|2, 'a' at 2`): aa, a. _(count = 6)_
5. **count** → **total** (`6`): Every centre counted.

## Small example

**Problem** (Medium · LeetCode 647 · Blind 75): Given `s`, return the number of palindromic substrings (different positions count separately).

**Examples:**

- `"abc"  →  3`
- `"aaa"  →  6`

```java
public class Main {
    static int countSubstrings(String s) {
        int count = 0;
        for (int c = 0; c < 2 * s.length() - 1; c++) {
            int l = c / 2, r = l + c % 2;
            while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { count++; l--; r++; }
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(countSubstrings("abc") + " " + countSubstrings("aaa") + " " + countSubstrings("abba"));
    }
}
```

**Expected output:**

```text
3 6 6
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | check every substring. | O(n³) | O(1) |
| Optimal | Expand from each of 2n - 1 centres, adding 1 for each successful step. | O(n²) | O(1) |

### Key trick

Each successful expansion is one more palindrome.

### Follow-ups interviewers ask

- Palindrome Partitioning II (min cuts) uses the isPal table.
- Distinct palindromic substrings? Palindromic tree (eertree).

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Counting only distinct strings.
- Missing even centres.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n²) time and O(1) extra space.
</details>

<details><summary>Why "aaa" = 6?</summary>
a, a, a, aa, aa, aaa.
</details>

## Quick revision

- **Problem:** Count how many substrings are palindromes.
- **Brute force:** check every substring. O(n³).
- **Optimal:** Expand from each of 2n - 1 centres, adding 1 for each successful step. O(n²) time, O(1) space.
- **Key trick:** Each successful expansion is one more palindrome.
