# Valid Palindrome

> **Level:** Beginner · Check if a string reads the same forwards and backwards, ignoring case and non-alphanumeric characters.

## In one line

Check if a string reads the same forwards and backwards, ignoring case and non-alphanumeric characters.

## Real-life analogy

Two friends reading a banner from opposite ends, ignoring spaces and commas, calling out letters. If they ever call different letters, it's not a palindrome.

## Why it exists

- **Without it:** the brute force way is to build a cleaned lowercase copy, reverse it and compare. That takes O(n) time and O(n) extra space.
- **With it:** Move l and r inwards, skipping non-alphanumeric characters, and compare lowercase letters. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **left** → **compare lowercase** (`'r' vs 'r'`): "race a car": first and last letters match. _(l = 0, r = 9)_
2. **right** → **compare lowercase** (`'a' vs 'a'`): Next pair matches. _(l = 1, r = 8)_
3. **left** → **compare lowercase** (`'c' vs 'c'`): Still matching. _(l = 2, r = 7)_
4. **right** (`skip ' '`): Spaces are skipped. _(r = 5)_
5. **left** → **compare lowercase** (`'e' vs 'a'`): Mismatch. _(l = 3, r = 5)_
6. **compare lowercase** → **Answer** (`false`): Not a palindrome.

## Small example

**Problem** (Easy · LeetCode 125 · Blind 75): Given `s`, return `true` if it is a palindrome after lowercasing and removing non-alphanumeric characters.

**Examples:**

- `"A man, a plan, a canal: Panama"  →  true`
- `"race a car"                      →  false`

```java
public class Main {
    static boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;
            l++; r--;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("A man, a plan, a canal: Panama"));
        System.out.println(isPalindrome("race a car"));
        System.out.println(isPalindrome(" "));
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
| Brute force | build a cleaned lowercase copy, reverse it and compare. | O(n) | O(n) |
| Optimal | Move l and r inwards, skipping non-alphanumeric characters, and compare lowercase letters. | O(n) | O(1) |

### Key trick

Skip junk characters inside the loop instead of building a new string.

### Follow-ups interviewers ask

- Valid Palindrome II: allow deleting one character? On the first mismatch try skipping either side once.
- Longest palindromic substring? Expand around centres.

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Forgetting digits are alphanumeric.
- Comparing without lowercasing.
- Index going out of range while skipping.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why is this O(1) space?</summary>
We only keep two indices and compare characters in place.
</details>

## Quick revision

- **Problem:** Check if a string reads the same forwards and backwards, ignoring case and non-alphanumeric characters.
- **Brute force:** build a cleaned lowercase copy, reverse it and compare. O(n).
- **Optimal:** Move l and r inwards, skipping non-alphanumeric characters, and compare lowercase letters. O(n) time, O(1) space.
- **Key trick:** Skip junk characters inside the loop instead of building a new string.
