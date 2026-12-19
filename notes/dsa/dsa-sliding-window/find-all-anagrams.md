# Find All Anagrams in a String

> **Level:** Intermediate · Return every start index in s where a substring is an anagram of p.

## In one line

Return every start index in s where a substring is an anagram of p.

## Real-life analogy

Scanning a long row of letter tiles with a frame exactly as wide as your word. Each slide adds one tile and removes one, and you check if the frame holds the same letters as your word.

## Why it exists

- **Without it:** the brute force way is to sort every substring of length |p| and compare with sorted p. That takes O(n · m log m) time and O(m) extra space.
- **With it:** Keep int[26] counts for p and for the current window of size |p|; slide one char at a time and compare (or track how many letters still differ). That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **window counts (size 3)** → **equal?** (`"cba"`): "cbaebabacd": the first window has a1 b1 c1. _(start = 0, found = [0])_
2. **window counts (size 3)** → **equal?** (`"bae"`): 'e' entered, 'c' left: no match. _(start = 1)_
3. **window counts (size 3)** (`"aeb" "eba" "bab" "aba"`): None of these match. _(start = 5)_
4. **window counts (size 3)** → **equal?** (`"bac"`): 'c' entered: a1 b1 c1 again. _(start = 6, found = [0, 6])_
5. **equal?** → **Answer** (`[0, 6]`): The last window "acd" does not match.

## Small example

**Problem** (Medium · LeetCode 438): Given strings `s` and `p`, return all start indices of p's anagrams in s, in any order.

**Examples:**

- `s = "cbaebabacd", p = "abc"  →  [0, 6]`
- `s = "abab", p = "ab"  →  [0, 1, 2]`

```java
public class Main {
    static List<Integer> findAnagrams(String s, String p) {
        List<Integer> res = new ArrayList<>();
        if (p.length() > s.length()) return res;
        int[] need = new int[26], win = new int[26];
        for (char c : p.toCharArray()) need[c - 'a']++;
        int m = p.length();
        for (int i = 0; i < s.length(); i++) {
            win[s.charAt(i) - 'a']++;
            if (i >= m) win[s.charAt(i - m) - 'a']--;
            if (i >= m - 1 && Arrays.equals(need, win)) res.add(i - m + 1);
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(findAnagrams("cbaebabacd", "abc"));
        System.out.println(findAnagrams("abab", "ab"));
    }
}
```

**Expected output:**

```text
[0, 6]
[0, 1, 2]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | sort every substring of length \|p\| and compare with sorted p. | O(n · m log m) | O(m) |
| Optimal | Keep int[26] counts for p and for the current window of size \|p\|; slide one char at a time and compare (or track how many letters still differ). | O(n) | O(1) |

### Key trick

Same counts means anagram. The window only changes by one letter in and one letter out.

### Follow-ups interviewers ask

- Permutation in String (LeetCode 567) is the yes/no version of this problem.
- Avoid the 26-step compare with a 'matches' counter of letters whose counts are equal.

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Rebuilding the count array for every window (O(n·m)).
- Forgetting the case where p is longer than s.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. Comparing two int[26] arrays is a constant 26 steps.
</details>

<details><summary>How is this different from Minimum Window Substring?</summary>
Here the window size is fixed at |p| and must match exactly. Minimum Window Substring has a variable window that only needs to contain all letters.
</details>

## Quick revision

- **Problem:** Return every start index in s where a substring is an anagram of p.
- **Brute force:** sort every substring of length |p| and compare with sorted p. O(n · m log m).
- **Optimal:** Keep int[26] counts for p and for the current window of size |p|; slide one char at a time and compare (or track how many letters still differ). O(n) time, O(1) space.
- **Key trick:** Same counts means anagram. The window only changes by one letter in and one letter out.
