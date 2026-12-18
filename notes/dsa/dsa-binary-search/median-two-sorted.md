# Median of Two Sorted Arrays

> **Level:** Advanced · Find the median of two sorted arrays in O(log(min(m, n))).

## In one line

Find the median of two sorted arrays in O(log(min(m, n))).

## Real-life analogy

Two sorted queues of people by height. You want to cut both queues so the left parts together hold half the people and everyone on the left is shorter than everyone on the right.

## Why it exists

- **Without it:** the brute force way is to merge both arrays and pick the middle. That takes O(m + n) time and O(m + n) extra space.
- **With it:** Binary search i in the smaller array; j = half - i. Valid when A[i-1] <= B[j] and B[j-1] <= A[i]. Median from the max of lefts and min of rights. That takes O(log min(m, n)) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **cut i in A** → **cut j = half - i in B** (`i = 1, j = 1`): A = [1,2], B = [3,4], half = (4 + 1) / 2 = 2. Search i in [0, 2]. _(lo = 0, hi = 2, i = 1, j = 1)_
2. **cut j = half - i in B** → **aL <= bR and bL <= aR?** (`aL 1, aR 2, bL 3, bR 4`): bL = 3 > aR = 2: cut too far left in A, lo = 2. _(lo = 2)_
3. **cut i in A** → **cut j = half - i in B** (`i = 2, j = 0`): Left side is A = [1,2], B contributes nothing. _(i = 2, j = 0)_
4. **cut j = half - i in B** → **aL <= bR and bL <= aR?** (`aL 2 <= bR 3`): bL = -inf <= aR = +inf. Valid cut.
5. **aL <= bR and bL <= aR?** → **median** (`(2 + 3) / 2 = 2.5`): Even total: average max of lefts and min of rights. _(median = 2.5)_

## Small example

**Problem** (Hard · LeetCode 4): Given sorted `nums1` and `nums2`, return the median of the combined data.

**Examples:**

- `[1,3] and [2]     →  2.0`
- `[1,2] and [3,4]   →  2.5`

```java
public class Main {
    static double findMedianSortedArrays(int[] a, int[] b) {
        if (a.length > b.length) return findMedianSortedArrays(b, a);
        int m = a.length, n = b.length, half = (m + n + 1) / 2, lo = 0, hi = m;
        while (lo <= hi) {
            int i = (lo + hi) / 2, j = half - i;
            int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];
            int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];
            if (aL <= bR && bL <= aR) {
                if ((m + n) % 2 == 1) return Math.max(aL, bL);
                return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;
            }
            if (aL > bR) hi = i - 1; else lo = i + 1;
        }
        throw new IllegalArgumentException();
    }

    public static void main(String[] args) {
        System.out.println(findMedianSortedArrays(new int[]{1, 3}, new int[]{2}));
        System.out.println(findMedianSortedArrays(new int[]{1, 2}, new int[]{3, 4}));
        System.out.println(findMedianSortedArrays(new int[]{1, 3, 8, 9, 15}, new int[]{7, 11, 18, 19, 21, 25}));
    }
}
```

**Expected output:**

```text
2.0
2.5
11.0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | merge both arrays and pick the middle. | O(m + n) | O(m + n) |
| Optimal | Binary search i in the smaller array; j = half - i. Valid when A[i-1] <= B[j] and B[j-1] <= A[i]. Median from the max of lefts and min of rights. | O(log min(m, n)) | O(1) |

### Key trick

Search the cut, not the value. Use ±infinity for empty sides.

### Follow-ups interviewers ask

- k-th smallest of two sorted arrays? Same partition with half = k.
- Many sorted arrays? Heap or binary search on value.

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- Searching the larger array (j can go negative).
- Not handling empty left or right parts.
- Integer division when averaging (use / 2.0).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log min(m, n)) time and O(1) extra space.
</details>

<details><summary>Why the smaller array?</summary>
So j = half - i stays within the bigger array for every i.
</details>

## Quick revision

- **Problem:** Find the median of two sorted arrays in O(log(min(m, n))).
- **Brute force:** merge both arrays and pick the middle. O(m + n).
- **Optimal:** Binary search i in the smaller array; j = half - i. Valid when A[i-1] <= B[j] and B[j-1] <= A[i]. Median from the max of lefts and min of rights. O(log min(m, n)) time, O(1) space.
- **Key trick:** Search the cut, not the value. Use ±infinity for empty sides.
