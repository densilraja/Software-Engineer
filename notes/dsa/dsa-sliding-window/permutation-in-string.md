# Permutation in String

> **Level:** Intermediate · Check whether some substring of s2 is a rearrangement of s1.

## In one line

Check whether some substring of s2 is a rearrangement of s1.

## Real-life analogy

Holding a stencil exactly as wide as s1 and sliding it across s2. Each time you slide, one letter enters and one leaves, and you check if the letters under the stencil match s1's letters.

## Why it exists

- **Without it:** the brute force way is to generate all permutations of s1 and search each in s2. That takes O(n! · m) time and O(n!) extra space.
- **With it:** Count letters of s1. Slide a window of size |s1| over s2 updating counts; keep a 'matches' counter of letters whose counts agree. That takes O(n + m) time and O(26) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **char enters** → **window counts** (`"ei"`): need = {a:1, b:1}. First window has e, i. _(r = 1, window = ei)_
2. **char enters** → **window counts** (`+d`): Add d. _(r = 2)_
3. **char leaves** → **window counts** (`-e: "id"`): Drop e. Not equal. _(window = id)_
4. **char enters** → **window counts** (`"db"`): Add b, drop i. Not equal yet. _(r = 3, window = db)_
5. **char enters** → **window counts** (`"ba"`): Add a, drop d: counts {a:1, b:1}. _(r = 4, window = ba)_
6. **window counts** → **counts equal?** (`true`): Counts match need, so a permutation exists.

## Small example

**Problem** (Medium · LeetCode 567): Given `s1` and `s2`, return `true` if `s2` contains a permutation of `s1` as a substring.

**Examples:**

- `s1 = "ab", s2 = "eidbaooo"  →  true ("ba")`
- `s1 = "ab", s2 = "eidboaoo"  →  false`

```java
public class Main {
    static boolean checkInclusion(String s1, String s2) {
        if (s1.length() > s2.length()) return false;
        int[] need = new int[26], have = new int[26];
        for (char c : s1.toCharArray()) need[c - 'a']++;
        int k = s1.length();
        for (int r = 0; r < s2.length(); r++) {
            have[s2.charAt(r) - 'a']++;
            if (r >= k) have[s2.charAt(r - k) - 'a']--;   // drop the char leaving the window
            if (r >= k - 1 && Arrays.equals(need, have)) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        System.out.println(checkInclusion("ab", "eidbaooo"));
        System.out.println(checkInclusion("ab", "eidboaoo"));
    }
}
```

**Expected output:**

```text
true
false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | generate all permutations of s1 and search each in s2. | O(n! · m) | O(n!) |
| Optimal | Count letters of s1. Slide a window of size \|s1\| over s2 updating counts; keep a 'matches' counter of letters whose counts agree. | O(n + m) | O(26) |

### Key trick

A permutation is just equal letter counts, so compare frequency arrays, not strings.

### Follow-ups interviewers ask

- Find all anagram start indices (LeetCode 438)? Same window, collect indices.
- Unicode? Use a HashMap instead of int[26].

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Comparing two int[26] arrays every step (fine at O(26n), but know the matches trick).
- Forgetting the case |s1| > |s2|.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n + m) time and O(26) extra space.
</details>

<details><summary>Why is the window fixed size?</summary>
A permutation of s1 always has exactly |s1| characters.
</details>

## Quick revision

- **Problem:** Check whether some substring of s2 is a rearrangement of s1.
- **Brute force:** generate all permutations of s1 and search each in s2. O(n! · m).
- **Optimal:** Count letters of s1. Slide a window of size |s1| over s2 updating counts; keep a 'matches' counter of letters whose counts agree. O(n + m) time, O(26) space.
- **Key trick:** A permutation is just equal letter counts, so compare frequency arrays, not strings.
