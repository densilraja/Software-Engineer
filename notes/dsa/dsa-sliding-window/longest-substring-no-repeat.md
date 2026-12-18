# Longest Substring Without Repeating Characters

> **Level:** Intermediate · Find the length of the longest substring that has no repeated characters.

## In one line

Find the length of the longest substring that has no repeated characters.

## Real-life analogy

A queue of people where no two can share a name. When a duplicate name joins at the back, everyone from the front up to and including the earlier person with that name leaves.

## Why it exists

- **Without it:** the brute force way is to check every substring with a set for uniqueness. That takes O(n³) or O(n²) time and O(min(n, alphabet)) extra space.
- **With it:** Store the last index of each char. For each r, if s[r] was seen at index >= l, move l to lastIndex + 1. Answer = max(r - l + 1). That takes O(n) time and O(alphabet) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **right reads s[r]** → **last index map** (`a, b, c`): "abcabcbb": first three chars are new. _(l = 0, r = 2, window = abc, best = 3)_
2. **right reads s[r]** → **last index map** (`'a' seen at 0`): Repeat found inside the window. _(r = 3)_
3. **last index map** → **left jumps** (`l = 0 + 1 = 1`): Jump left past the old 'a'. _(l = 1, window = bca)_
4. **right reads s[r]** → **last index map** (`'b' seen at 1`): Same again: l = 2, window "cab". _(l = 2, r = 4, window = cab)_
5. **right reads s[r]** → **last index map** (`'b' seen at 4`): At r = 6, l jumps to 5, window "cb". _(l = 5, r = 6, window = cb)_
6. **left jumps** → **best length** (`best = 3`): No window ever beats length 3. _(best = 3)_

## Small example

**Problem** (Medium · LeetCode 3 · Blind 75): Given a string `s`, return the length of the longest substring without repeating characters.

**Examples:**

- `"abcabcbb"  →  3 ("abc")`
- `"bbbbb"     →  1`
- `"pwwkew"    →  3 ("wke")`

```java
public class Main {
    static int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> last = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (last.containsKey(c)) l = Math.max(l, last.get(c) + 1);
            last.put(c, r);
            best = Math.max(best, r - l + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(lengthOfLongestSubstring("abcabcbb"));
        System.out.println(lengthOfLongestSubstring("bbbbb"));
        System.out.println(lengthOfLongestSubstring("pwwkew"));
    }
}
```

**Expected output:**

```text
3
1
3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | check every substring with a set for uniqueness. | O(n³) or O(n²) | O(min(n, alphabet)) |
| Optimal | Store the last index of each char. For each r, if s[r] was seen at index >= l, move l to lastIndex + 1. Answer = max(r - l + 1). | O(n) | O(alphabet) |

### Key trick

Jump left directly with a last-seen map instead of removing one char at a time.

### Follow-ups interviewers ask

- At most k distinct characters? Keep a count map and shrink while size > k.
- Return the substring itself? Remember the start index of the best window.

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Moving l backwards when the last index is before l (use Math.max).
- Forgetting the +1 in r - l + 1.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(alphabet) extra space.
</details>

<details><summary>Why Math.max(l, last + 1)?</summary>
The earlier occurrence might be left of the window already; moving l back would include old duplicates again.
</details>

## Quick revision

- **Problem:** Find the length of the longest substring that has no repeated characters.
- **Brute force:** check every substring with a set for uniqueness. O(n³) or O(n²).
- **Optimal:** Store the last index of each char. For each r, if s[r] was seen at index >= l, move l to lastIndex + 1. Answer = max(r - l + 1). O(n) time, O(alphabet) space.
- **Key trick:** Jump left directly with a last-seen map instead of removing one char at a time.
