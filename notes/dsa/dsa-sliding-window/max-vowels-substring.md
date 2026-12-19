# Maximum Number of Vowels in a Substring of Given Length

> **Level:** Intermediate · Find the most vowels in any substring of length k.

## In one line

Find the most vowels in any substring of length k.

## Real-life analogy

A conveyor belt shows k letters at a time through a window. Each tick one letter slides in and one slides out, and you only update your vowel count for those two.

## Why it exists

- **Without it:** the brute force way is to count the vowels of every substring of length k. That takes O(n·k) time and O(1) extra space.
- **With it:** Count vowels in the first k chars, then for each new char add 1 if it is a vowel and subtract 1 if the char leaving is a vowel. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **window (k = 3)** (`"abc"`): "abciiidef": the first window has one vowel. _(count = 1, best = 1)_
2. **char entering** → **window (k = 3)** (`+'i', -'a'`): A vowel enters and a vowel leaves. _(window = bci, count = 1)_
3. **char entering** → **window (k = 3)** (`+'i', -'b'`): Vowel in, consonant out. _(window = cii, count = 2, best = 2)_
4. **char entering** → **window (k = 3)** (`+'i', -'c'`): Again. _(window = iii, count = 3, best = 3)_
5. **window (k = 3)** → **Answer** (`3`): That equals k, so it cannot get any better.

## Small example

**Problem** (Medium · LeetCode 1456): Given a string `s` and integer `k`, return the maximum number of vowels (a, e, i, o, u) in any substring of length k.

**Examples:**

- `s = "abciiidef", k = 3  →  3`
- `s = "aeiou", k = 2  →  2`
- `s = "leetcode", k = 3  →  2`

```java
public class Main {
    static boolean isVowel(char c) { return "aeiou".indexOf(c) >= 0; }

    static int maxVowels(String s, int k) {
        int count = 0;
        for (int i = 0; i < k; i++) if (isVowel(s.charAt(i))) count++;
        int best = count;
        for (int i = k; i < s.length(); i++) {
            if (isVowel(s.charAt(i))) count++;
            if (isVowel(s.charAt(i - k))) count--;
            best = Math.max(best, count);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxVowels("abciiidef", 3));
        System.out.println(maxVowels("aeiou", 2));
        System.out.println(maxVowels("leetcode", 3));
    }
}
```

**Expected output:**

```text
3
2
2
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | count the vowels of every substring of length k. | O(n·k) | O(1) |
| Optimal | Count vowels in the first k chars, then for each new char add 1 if it is a vowel and subtract 1 if the char leaving is a vowel. | O(n) | O(1) |

### Key trick

A fixed-size window only changes at its two edges.

### Follow-ups interviewers ask

- Stop early when count == k (it cannot get better).
- Longest substring with at most k vowels? That is a variable-size window.

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Rebuilding substrings with substring(), which costs O(k) each time.
- Forgetting the window's first k characters before sliding.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>How do you test 'is a vowel' fast?</summary>
"aeiou".indexOf(c) >= 0, or a boolean[26] lookup table.
</details>

## Quick revision

- **Problem:** Find the most vowels in any substring of length k.
- **Brute force:** count the vowels of every substring of length k. O(n·k).
- **Optimal:** Count vowels in the first k chars, then for each new char add 1 if it is a vowel and subtract 1 if the char leaving is a vowel. O(n) time, O(1) space.
- **Key trick:** A fixed-size window only changes at its two edges.
