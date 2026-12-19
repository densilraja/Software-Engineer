# First Unique Character in a String

> **Level:** Beginner · Find the index of the first character that appears exactly once in a string, or -1.

## In one line

Find the index of the first character that appears exactly once in a string, or -1.

## Real-life analogy

At a wedding you tick each guest's name every time they enter. Afterwards you walk the guest list in order and point to the first name with exactly one tick.

## Why it exists

- **Without it:** the brute force way is to for each index, scan the whole string to count that character. That takes O(n²) time and O(1) extra space.
- **With it:** Count every letter in int[26], then scan the string again and return the first index with count 1. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **"loveleetcode"** → **int[26] counts** (`count all letters`): l=2, o=2, v=1, e=4, t=1, c=1, d=1. _(count[l] = 2, count[v] = 1)_
2. **int[26] counts** → **scan in order** (`i = 0: 'l'`): 'l' appears twice, skip. _(i = 0)_
3. **int[26] counts** → **scan in order** (`i = 1: 'o'`): 'o' appears twice, skip. _(i = 1)_
4. **int[26] counts** → **scan in order** (`i = 2: 'v'`): 'v' appears once. _(i = 2)_
5. **scan in order** → **Answer** (`return 2`): The first unique character is at index 2.

## Small example

**Problem** (Easy · LeetCode 387): Given `s` of lowercase letters, return the index of the first non-repeating character, or -1 if none exists.

**Examples:**

- `"leetcode"      →  0`
- `"loveleetcode"  →  2`
- `"aabb"          →  -1`

```java
public class Main {
    static int firstUniqChar(String s) {
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
        for (int i = 0; i < s.length(); i++)
            if (count[s.charAt(i) - 'a'] == 1) return i;
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(firstUniqChar("leetcode"));
        System.out.println(firstUniqChar("loveleetcode"));
        System.out.println(firstUniqChar("aabb"));
    }
}
```

**Expected output:**

```text
0
2
-1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each index, scan the whole string to count that character. | O(n²) | O(1) |
| Optimal | Count every letter in int[26], then scan the string again and return the first index with count 1. | O(n) | O(1) |

### Key trick

Two passes: the first counts, the second keeps the original order.

### Follow-ups interviewers ask

- Stream of characters (first unique so far)? Keep counts plus a queue; pop from the front while the front's count is above 1.
- Unicode input? Use a LinkedHashMap<Character, Integer>.

## Real project use

String handling is everywhere in backend work: cleaning user input, comparing app versions before a forced update, compressing repeated log lines, and parsing CSV or query strings.

## Common mistakes

- Scanning the count array in alphabet order instead of string order, which finds the smallest letter, not the first.
- Returning the character instead of its index.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why is the space O(1)?</summary>
The count array always has 26 slots no matter how long the string is.
</details>

## Quick revision

- **Problem:** Find the index of the first character that appears exactly once in a string, or -1.
- **Brute force:** for each index, scan the whole string to count that character. O(n²).
- **Optimal:** Count every letter in int[26], then scan the string again and return the first index with count 1. O(n) time, O(1) space.
- **Key trick:** Two passes: the first counts, the second keeps the original order.
