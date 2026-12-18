# Longest Repeating Character Replacement

> **Level:** Intermediate · Replace at most k characters so that the longest possible run of one letter appears; return its length.

## In one line

Replace at most k characters so that the longest possible run of one letter appears; return its length.

## Real-life analogy

Painting a fence. You may repaint k planks. Pick a stretch where most planks are already the same colour, so repainting the few odd ones out stays within k.

## Why it exists

- **Without it:** the brute force way is to for every substring, count letters and check length - maxCount <= k. That takes O(n² · 26) time and O(26) extra space.
- **With it:** Grow right, update count and maxCount. While (window length - maxCount) > k, shrink left. Track the best length. That takes O(n) time and O(26) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **right adds letter** → **counts + maxCount** (`AABA`): "AABABBA", k = 1: window [0..3], A = 3, need 4 - 3 = 1 change. _(l = 0, r = 3, maxCount = 3, best = 4)_
2. **right adds letter** → **counts + maxCount** (`AABAB`): Length 5, need 5 - 3 = 2 > k. _(r = 4)_
3. **counts + maxCount** → **left shrinks** (`drop 'A'`): Shrink: window ABAB, still length 4. _(l = 1)_
4. **right adds letter** → **counts + maxCount** (`ABABB`): B = 3 now, need 5 - 3 = 2 > k, shrink again. _(l = 2, r = 5, maxCount = 3)_
5. **right adds letter** → **counts + maxCount** (`BABBA`): Length 5 needs 2 changes: shrink to ABBA. _(l = 3, r = 6)_
6. **left shrinks** → **best length** (`4`): Best window length stays 4 (for example AABA → AAAA). _(best = 4)_

## Small example

**Problem** (Medium · LeetCode 424 · Blind 75): Given an uppercase string `s` and integer `k`, return the length of the longest substring you can make of one repeated letter after at most k replacements.

**Examples:**

- `s = "ABAB", k = 2      →  4`
- `s = "AABABBA", k = 1   →  4`

```java
public class Main {
    static int characterReplacement(String s, int k) {
        int[] count = new int[26];
        int l = 0, maxCount = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            maxCount = Math.max(maxCount, ++count[s.charAt(r) - 'A']);
            while (r - l + 1 - maxCount > k) {
                count[s.charAt(l) - 'A']--;
                l++;
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(characterReplacement("ABAB", 2));
        System.out.println(characterReplacement("AABABBA", 1));
    }
}
```

**Expected output:**

```text
4
4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for every substring, count letters and check length - maxCount <= k. | O(n² · 26) | O(26) |
| Optimal | Grow right, update count and maxCount. While (window length - maxCount) > k, shrink left. Track the best length. | O(n) | O(26) |

### Key trick

Replacements needed = window length - count of the most frequent letter.

### Follow-ups interviewers ask

- Why can maxCount stay stale? The answer only grows when a new, larger maxCount appears, so a stale value never produces a wrong larger answer.
- Binary strings with flips? Same idea (see Max Consecutive Ones III).

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Recomputing maxCount over 26 letters on every shrink (fine, but slower).
- Using if/while incorrectly so the window stays invalid.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(26) extra space.
</details>

<details><summary>What is the window rule?</summary>
len - maxFreq <= k. Every other letter in the window must be replaced.
</details>

## Quick revision

- **Problem:** Replace at most k characters so that the longest possible run of one letter appears; return its length.
- **Brute force:** for every substring, count letters and check length - maxCount <= k. O(n² · 26).
- **Optimal:** Grow right, update count and maxCount. While (window length - maxCount) > k, shrink left. Track the best length. O(n) time, O(26) space.
- **Key trick:** Replacements needed = window length - count of the most frequent letter.
