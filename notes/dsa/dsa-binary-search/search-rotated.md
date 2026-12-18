# Search in Rotated Sorted Array

> **Level:** Intermediate · Find a target in a rotated sorted array in O(log n).

## In one line

Find a target in a rotated sorted array in O(log n).

## Real-life analogy

A broken ruler glued back in the wrong order. Whichever half you look at, at least one half still reads in order, so you can tell if your number is there.

## Why it exists

- **Without it:** the brute force way is to linear scan. That takes O(n) time and O(1) extra space.
- **With it:** If nums[lo] <= nums[mid], left half is sorted: go left if lo-value <= target < mid-value, else right. Otherwise right half is sorted: mirror the check. That takes O(log n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **mid** → **which half is sorted?** (`mid 3 = 7`): Target 0. nums[0] = 4 <= 7: left half [4..7] sorted. _(lo = 0, hi = 6, mid = 3)_
2. **which half is sorted?** → **move lo / hi** (`0 not in [4, 7)`): Go right: lo = 4. _(lo = 4)_
3. **mid** → **which half is sorted?** (`mid 5 = 1`): nums[4] = 0 <= 1: left half [0..1] sorted. _(mid = 5)_
4. **which half is sorted?** → **move lo / hi** (`0 in [0, 1)`): Go left: hi = 4. _(hi = 4)_
5. **mid** → **index** (`mid 4 = 0`): Found at index 4. _(mid = 4)_

## Small example

**Problem** (Medium · LeetCode 33 · Blind 75): Given a rotated sorted array of distinct values and `target`, return its index or -1.

**Examples:**

- `nums = [4,5,6,7,0,1,2], target 0  →  4`
- `same nums, target 3              →  -1`

```java
public class Main {
    static int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[lo] <= nums[mid]) {                                   // left half sorted
                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;
            } else {                                                       // right half sorted
                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {4, 5, 6, 7, 0, 1, 2};
        System.out.println(search(nums, 0) + " " + search(nums, 3) + " " + search(nums, 5));
    }
}
```

**Expected output:**

```text
4 -1 1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | linear scan. | O(n) | O(1) |
| Optimal | If nums[lo] <= nums[mid], left half is sorted: go left if lo-value <= target < mid-value, else right. Otherwise right half is sorted: mirror the check. | O(log n) | O(1) |

### Key trick

Decide which half is sorted, then check if the target lies in that sorted range.

### Follow-ups interviewers ask

- With duplicates (LeetCode 81)? When nums[lo] == nums[mid], lo++.
- Alternative: find the rotation point first, then normal binary search.

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- Using < instead of <= in nums[lo] <= nums[mid] (fails when lo == mid).
- Wrong bounds in the 'target inside sorted half' check.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log n) time and O(1) extra space.
</details>

<details><summary>Why is one half always sorted?</summary>
The rotation point is in at most one half, so the other half has no drop.
</details>

## Quick revision

- **Problem:** Find a target in a rotated sorted array in O(log n).
- **Brute force:** linear scan. O(n).
- **Optimal:** If nums[lo] <= nums[mid], left half is sorted: go left if lo-value <= target < mid-value, else right. Otherwise right half is sorted: mirror the check. O(log n) time, O(1) space.
- **Key trick:** Decide which half is sorted, then check if the target lies in that sorted range.
