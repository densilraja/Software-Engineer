# Palindrome Partitioning

> **Level:** Intermediate · Split a string into pieces that are all palindromes, listing every way.

## In one line

Split a string into pieces that are all palindromes, listing every way.

## Real-life analogy

Cutting a ribbon with letters into pieces where every piece reads the same both ways.

## Why it exists

- **Without it:** the brute force way is to try all 2^(n-1) cut patterns and check each piece. That takes O(n · 2^n) time and O(n) extra space.
- **With it:** Backtrack(start): for each end, if s[start..end] is a palindrome, add it and recurse from end + 1. Precompute isPal[i][j] with DP to check in O(1). That takes O(n · 2^n) time and O(n²) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **start index** → **try piece s[start..end]** (`"a"`): "aab": first piece a. _(path = [a])_
2. **try piece s[start..end]** → **palindrome?** (`"a", then "b"`): [a, a, b] done. _(path = [a,a,b], count = 1)_
3. **try piece s[start..end]** → **palindrome?** (`"ab"?`): Not a palindrome: skip.
4. **start index** → **try piece s[start..end]** (`"aa", then "b"`): [aa, b] done. _(path = [aa,b], count = 2)_
5. **try piece s[start..end]** → **partitions** (`"aab"?`): Not a palindrome. Two partitions.

## Small example

**Problem** (Medium · LeetCode 131): Given `s`, return all partitions where every substring is a palindrome.

**Examples:**

- `"aab"  →  [[a,a,b],[aa,b]]`
- `"a"    →  [[a]]`

```java
public class Main {
    static List<List<String>> partition(String s) {
        List<List<String>> out = new ArrayList<>();
        go(s, 0, new ArrayList<>(), out);
        return out;
    }
    static boolean isPal(String s, int l, int r) {
        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
        return true;
    }
    static void go(String s, int start, List<String> path, List<List<String>> out) {
        if (start == s.length()) { out.add(new ArrayList<>(path)); return; }
        for (int end = start; end < s.length(); end++) {
            if (!isPal(s, start, end)) continue;
            path.add(s.substring(start, end + 1));
            go(s, end + 1, path, out);
            path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) {
        System.out.println(partition("aab"));
        System.out.println(partition("a"));
        System.out.println(partition("abba"));
    }
}
```

**Expected output:**

```text
[[a, a, b], [aa, b]]
[[a]]
[[a, b, b, a], [a, bb, a], [abba]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try all 2^(n-1) cut patterns and check each piece. | O(n · 2^n) | O(n) |
| Optimal | Backtrack(start): for each end, if s[start..end] is a palindrome, add it and recurse from end + 1. Precompute isPal[i][j] with DP to check in O(1). | O(n · 2^n) | O(n²) |

### Key trick

Only recurse after a palindromic prefix: that's the pruning.

### Follow-ups interviewers ask

- Minimum cuts only (LeetCode 132)? DP.
- Count palindromic substrings? See 1-D DP.

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Checking palindromes with substring + reverse (slow, allocates).
- Off-by-one in substring end.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n · 2^n) time and O(n²) extra space.
</details>

<details><summary>How many partitions at most?</summary>
2^(n-1) for a string like "aaaa" where every cut works.
</details>

## Quick revision

- **Problem:** Split a string into pieces that are all palindromes, listing every way.
- **Brute force:** try all 2^(n-1) cut patterns and check each piece. O(n · 2^n).
- **Optimal:** Backtrack(start): for each end, if s[start..end] is a palindrome, add it and recurse from end + 1. Precompute isPal[i][j] with DP to check in O(1). O(n · 2^n) time, O(n²) space.
- **Key trick:** Only recurse after a palindromic prefix: that's the pruning.
