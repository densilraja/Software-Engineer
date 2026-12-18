# Valid Anagram

> **Level:** Beginner · Return true if t is a rearrangement of the letters of s.

## In one line

Return true if t is a rearrangement of the letters of s.

## Real-life analogy

Two bags of Scrabble tiles. Instead of arranging them, count how many A's, B's and C's each bag has. Same counts means same letters.

## Why it exists

- **Without it:** the brute force way is to sort both strings and compare them. That takes O(n log n) time and O(n) extra space.
- **With it:** Count letters with an int[26]: +1 for each char of s, -1 for each char of t; all zeros means anagram. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **s = "rat"** → **count[26]** (`r+1, a+1, t+1`): Count the letters of s. _(r = 1, a = 1, t = 1)_
2. **t = "car"** → **count[26]** (`c-1, a-1, r-1`): Subtract the letters of t. a and r cancel out. _(r = 0, a = 0, t = 1, c = -1)_
3. **count[26]** (`t = 1, c = -1`): Non-zero counts mean the letters differ.
4. **count[26]** → **Answer** (`false`): "rat" and "car" are not anagrams. _(answer = false)_

## Small example

**Problem** (Easy · LeetCode 242 · Blind 75): Given strings `s` and `t` of lowercase letters, return `true` if `t` is an anagram of `s`.

**Examples:**

- `s = "anagram", t = "nagaram"  →  true`
- `s = "rat", t = "car"          →  false`

```java
public class Main {
    static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
            count[t.charAt(i) - 'a']--;
        }
        for (int c : count) if (c != 0) return false;
        return true;
    }

    static boolean bySorting(String s, String t) {
        char[] a = s.toCharArray(), b = t.toCharArray();
        Arrays.sort(a); Arrays.sort(b);
        return Arrays.equals(a, b);
    }

    public static void main(String[] args) {
        System.out.println(isAnagram("anagram", "nagaram"));
        System.out.println(isAnagram("rat", "car"));
        System.out.println(bySorting("listen", "silent"));
    }
}
```

**Expected output:**

```text
true
false
true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | sort both strings and compare them. | O(n log n) | O(n) |
| Optimal | Count letters with an int[26]: +1 for each char of s, -1 for each char of t; all zeros means anagram. | O(n) | O(1) |

### Key trick

One counting array handles both strings: increment for s, decrement for t, then check for zeros.

### Follow-ups interviewers ask

- Unicode input? Use a HashMap<Character, Integer> instead of int[26].
- Find all anagrams of p inside s? Sliding window with counts (Find All Anagrams).

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Forgetting the length check, which makes "ab" vs "abc" look fine in some implementations.
- Using int[26] for strings with uppercase or Unicode characters.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. The array has a fixed 26 slots, so space is constant.
</details>

<details><summary>Why is space O(1)?</summary>
The counts array has 26 entries no matter how long the strings are.
</details>

## Quick revision

- **Problem:** Return true if t is a rearrangement of the letters of s.
- **Brute force:** sort both strings and compare them. O(n log n).
- **Optimal:** Count letters with an int[26]: +1 for each char of s, -1 for each char of t; all zeros means anagram. O(n) time, O(1) space.
- **Key trick:** One counting array handles both strings: increment for s, decrement for t, then check for zeros.
