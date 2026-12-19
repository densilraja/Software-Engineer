# First Bad Version

> **Level:** Beginner · Find the first bad build using as few isBadVersion calls as possible.

## In one line

Find the first bad build using as few isBadVersion calls as possible.

## Real-life analogy

Like git bisect: a bug appeared somewhere in 1,000 commits. You test the middle commit; if it's bad the bug came at or before it, otherwise after it.

## Why it exists

- **Without it:** the brute force way is to call isBadVersion on 1, 2, 3, ... until it returns true. That takes O(n) calls time and O(1) extra space.
- **With it:** lo = 1, hi = n; if isBadVersion(mid) then hi = mid else lo = mid + 1; return lo. That takes O(log n) calls time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **isBadVersion(mid)** (`mid = 3 → good`): n = 5, first bad is 4. Version 3 is fine. _(lo = 1, hi = 5, mid = 3)_
2. **isBadVersion(mid)** → **lo** (`lo = 4`): The first bad must be after 3. _(lo = 4, hi = 5)_
3. **isBadVersion(mid)** (`mid = 4 → bad`): Version 4 is bad. _(mid = 4)_
4. **isBadVersion(mid)** → **hi** (`hi = 4`): It could be 4 itself, so keep it. _(lo = 4, hi = 4)_
5. **lo** → **Answer** (`4`): Two API calls instead of four.

## Small example

**Problem** (Easy · LeetCode 278): Versions 1..n: once a version is bad, every later one is bad too. Using the API `isBadVersion(v)`, find the first bad version with the fewest calls.

**Examples:**

- `n = 5, first bad = 4  →  4 (isBadVersion(3) = false, isBadVersion(4) = true)`
- `n = 1, first bad = 1  →  1`

```java
public class Main {
    static int firstBad;                                   // stands in for the hidden API
    static int calls = 0;
    static boolean isBadVersion(int v) { calls++; return v >= firstBad; }

    static int firstBadVersion(int n) {
        int lo = 1, hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (isBadVersion(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) {
        firstBad = 4;
        System.out.println(firstBadVersion(5) + " found in " + calls + " calls");
        firstBad = 1_700_000_000; calls = 0;
        System.out.println(firstBadVersion(Integer.MAX_VALUE) + " found in " + calls + " calls");
    }
}
```

**Expected output:**

```text
4 found in 2 calls
1700000000 found in 31 calls
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | call isBadVersion on 1, 2, 3, ... until it returns true. | O(n) calls | O(1) |
| Optimal | lo = 1, hi = n; if isBadVersion(mid) then hi = mid else lo = mid + 1; return lo. | O(log n) calls | O(1) |

### Key trick

The answer is a boundary between false and true; binary search finds boundaries.

### Follow-ups interviewers ask

- Real-world version: git bisect, or finding the first deploy where p99 latency regressed.
- What if checks are expensive and parallel? Test several points at once (k-ary search).

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- mid = (lo + hi) / 2 overflowing when n is near Integer.MAX_VALUE.
- Setting hi = mid - 1 on a bad mid, which can skip the first bad version.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log n) calls time and O(1) extra space.
</details>

<details><summary>How many calls for n = 2^31 - 1?</summary>
About 31, since each call halves the range.
</details>

## Quick revision

- **Problem:** Find the first bad build using as few isBadVersion calls as possible.
- **Brute force:** call isBadVersion on 1, 2, 3, ... until it returns true. O(n) calls.
- **Optimal:** lo = 1, hi = n; if isBadVersion(mid) then hi = mid else lo = mid + 1; return lo. O(log n) calls time, O(1) space.
- **Key trick:** The answer is a boundary between false and true; binary search finds boundaries.
