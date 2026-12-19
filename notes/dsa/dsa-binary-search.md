# DSA: Binary Search

> **Level:** Intermediate · Binary search keeps a range [lo, hi] that must contain the answer and throws away half of it each step, so n items need only about log2(n) checks.

## In one line

Binary search keeps a range [lo, hi] that must contain the answer and throws away half of it each step, so n items need only about log2(n) checks.

## Real-life analogy

Guessing a number between 1 and 100 when someone says 'higher' or 'lower'. Guess 50, then 25 or 75, and so on. You never need more than 7 guesses.

## Why it exists

- **Without it:** you scan every element: O(n). For 'minimum speed' style problems you try every possible answer.
- **With it:** each comparison removes half the candidates: O(log n). For answer-search problems you binary search the answer range and run an O(n) check each time: O(n log range).

## How it works

Each numbered step below matches one move in the animation above.

1. **lo** → **mid** (`mid = 2: a = 5`): 5 < 7, the answer is to the right. _(lo = 0, hi = 5, mid = 2)_
2. **mid** → **lo** (`lo = 3`): Throw away indices 0..2. _(lo = 3)_
3. **lo** → **mid** (`mid = 4: a = 9`): 9 > 7, go left. _(mid = 4)_
4. **mid** → **hi** (`hi = 3`): Throw away indices 4..5. _(hi = 3)_
5. **hi** → **mid** (`mid = 3: a = 7`): Match. _(mid = 3)_
6. **mid** → **found index** (`3`): Three checks instead of four with a scan; the gap grows fast for big arrays.

## Small example

Two templates: find an exact value, and find the first index where a condition becomes true (lower bound).

```java
public class Main {
    // Exact match
    static int search(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;      // avoids overflow
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1; else hi = mid - 1;
        }
        return -1;
    }

    // First index with a[i] >= target (lower bound)
    static int lowerBound(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= target) hi = mid; else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) {
        int[] a = {1, 3, 5, 7, 9, 11};
        System.out.println(search(a, 7) + " " + search(a, 4));
        System.out.println(lowerBound(a, 4) + " " + lowerBound(a, 12));
    }
}
```

**Expected output:**

```text
3 -1
2 6
```

## Hands-on: more code and commands

### How to recognise this pattern

- The input is sorted, or sorted then rotated.
- O(log n) is required.
- "Minimum X such that ..." or "maximum X such that ..." where a bigger X only makes the check easier (monotonic).
- Find the first or last position of something.
- A huge answer range (up to 10^9) with a cheap feasibility check.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Binary Search](#lesson=dsa-binary-search/binary-search) | Easy | lo/hi with mid = lo + (hi - lo) / 2; move lo or hi past mid. |
| 2 | [Search Insert Position](#lesson=dsa-binary-search/search-insert-position) | Easy | Binary search with lo = 0, hi = n: if nums[mid] < target move lo = mid + 1, else hi = mid. Return lo. |
| 3 | [First Bad Version](#lesson=dsa-binary-search/first-bad-version) | Easy | lo = 1, hi = n; if isBadVersion(mid) then hi = mid else lo = mid + 1; return lo. |
| 4 | [Search a 2D Matrix](#lesson=dsa-binary-search/search-2d-matrix) | Medium | Binary search index 0..m·n-1 and map mid to matrix[mid / n][mid % n]. |
| 5 | [Koko Eating Bananas](#lesson=dsa-binary-search/koko-eating-bananas) | Medium | Binary search k in [1, max(piles)]. hours(k) = sum of ceil(p / k). Find the first k with hours <= h. |
| 6 | [Find Minimum in Rotated Sorted Array](#lesson=dsa-binary-search/find-min-rotated) | Medium | If nums[mid] > nums[hi], the drop is right of mid: lo = mid + 1. Else hi = mid. |
| 7 | [Search in Rotated Sorted Array](#lesson=dsa-binary-search/search-rotated) | Medium | If nums[lo] <= nums[mid], left half is sorted: go left if lo-value <= target < mid-value, else right. Otherwise right half is sorted: mirror the check. |
| 8 | [Time Based Key-Value Store](#lesson=dsa-binary-search/time-based-key-value) | Medium | Map<key, List<(time, value)>>. Lists are sorted because timestamps increase. get: binary search for the last time <= t. |
| 9 | [Find First and Last Position of Element](#lesson=dsa-binary-search/first-last-position) | Medium | first = lowerBound(target); last = lowerBound(target + 1) - 1; check first is valid. |
| 10 | [Median of Two Sorted Arrays](#lesson=dsa-binary-search/median-two-sorted) | Hard | Binary search i in the smaller array; j = half - i. Valid when A[i-1] <= B[j] and B[j-1] <= A[i]. Median from the max of lefts and min of rights. |

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- mid = (lo + hi) / 2 overflowing for large ints.
- Infinite loop because lo = mid instead of mid + 1.
- Mixing the two templates (lo <= hi with hi = mid).
- Using binary search when the check is not monotonic.

## Interview corner

<details><summary>What is 'binary search on the answer'?</summary>
If a check(x) is false for small x and true from some point onwards, binary search x to find the first true. Koko Eating Bananas is the classic example.
</details>

<details><summary>lo <= hi or lo < hi?</summary>
lo <= hi with mid ± 1 for an exact match. lo < hi with hi = mid for 'first true'. Pick one template and stick to it.
</details>

## Quick revision

- **Cost:** O(log n), about 30 steps for a billion items.
- **mid:** lo + (hi - lo) / 2.
- **Lower bound:** first index where a[i] >= target.
- **On the answer:** binary search x with a monotonic check(x).
