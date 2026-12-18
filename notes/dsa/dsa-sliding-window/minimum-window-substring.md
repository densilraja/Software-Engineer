# Minimum Window Substring

> **Level:** Advanced · Find the smallest substring of s that contains every character of t (with counts).

## In one line

Find the smallest substring of s that contains every character of t (with counts).

## Real-life analogy

Collecting a set of stickers from a long line of packets. You open packets until you have the full set, then try returning packets from the front while the set is still complete.

## Why it exists

- **Without it:** the brute force way is to check every substring and compare counts. That takes O(n² · alphabet) time and O(alphabet) extra space.
- **With it:** need map from t, formed counter of satisfied chars. Grow right; when formed == required, record and shrink left until it breaks. That takes O(n + m) time and O(alphabet) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **right grows** → **need counts / missing** (`ADOBEC`): Grow until A, B and C are all inside: missing = 0 at r = 5. _(l = 0, r = 5, missing = 0, best = ADOBEC)_
2. **left shrinks** → **need counts / missing** (`drop A`): Dropping A breaks the window: missing = 1. _(l = 1, missing = 1)_
3. **right grows** → **need counts / missing** (`...CODEBA`): Grow to r = 10 to find another A. _(r = 10, missing = 0)_
4. **left shrinks** → **need counts / missing** (`shrink to CODEBA`): Drop D, O, B and E. Dropping B is safe because another B sits at index 9. The window becomes "CODEBA", then breaks when C leaves. _(l = 6, missing = 1)_
5. **right grows** → **need counts / missing** (`...BANC`): Grow to r = 12 (C), then shrink to "BANC". _(l = 9, r = 12, missing = 0, best = BANC)_
6. **need counts / missing** → **best window** (`"BANC"`): Length 4 is the minimum.

## Small example

**Problem** (Hard · LeetCode 76 · Blind 75): Given strings `s` and `t`, return the minimum window in `s` that contains all characters of `t` including duplicates, or "" if none exists.

**Examples:**

- `s = "ADOBECODEBANC", t = "ABC"  →  "BANC"`
- `s = "a", t = "aa"              →  ""`

```java
public class Main {
    static String minWindow(String s, String t) {
        int[] need = new int[128];
        for (char c : t.toCharArray()) need[c]++;
        int missing = t.length(), l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;
        for (int r = 0; r < s.length(); r++) {
            if (need[s.charAt(r)]-- > 0) missing--;          // this char was still needed
            while (missing == 0) {                            // valid: try to shrink
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
                if (++need[s.charAt(l++)] > 0) missing++;     // removed a needed char
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestL, bestL + bestLen);
    }

    public static void main(String[] args) {
        System.out.println(minWindow("ADOBECODEBANC", "ABC"));
        System.out.println("[" + minWindow("a", "aa") + "]");
    }
}
```

**Expected output:**

```text
BANC
[]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | check every substring and compare counts. | O(n² · alphabet) | O(alphabet) |
| Optimal | need map from t, formed counter of satisfied chars. Grow right; when formed == required, record and shrink left until it breaks. | O(n + m) | O(alphabet) |

### Key trick

Track how many distinct chars are fully satisfied so the validity check is O(1).

### Follow-ups interviewers ask

- Return only the length? Same loop.
- Very long s with few useful chars? Filter s to positions of chars in t first.

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Decrementing formed when the count is still above the need.
- Using == on Integer objects from a HashMap (use int arrays or .equals).
- Returning the wrong substring indices.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n + m) time and O(alphabet) extra space.
</details>

<details><summary>Why update the answer inside the shrinking loop?</summary>
Every window in that loop is valid, and each shrink makes it shorter, so the smallest valid one is seen there.
</details>

## Quick revision

- **Problem:** Find the smallest substring of s that contains every character of t (with counts).
- **Brute force:** check every substring and compare counts. O(n² · alphabet).
- **Optimal:** need map from t, formed counter of satisfied chars. Grow right; when formed == required, record and shrink left until it breaks. O(n + m) time, O(alphabet) space.
- **Key trick:** Track how many distinct chars are fully satisfied so the validity check is O(1).
