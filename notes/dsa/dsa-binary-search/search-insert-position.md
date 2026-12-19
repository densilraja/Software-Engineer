# Search Insert Position

> **Level:** Beginner · Return the index of target in a sorted array, or the index where it would be inserted.

## In one line

Return the index of target in a sorted array, or the index where it would be inserted.

## Real-life analogy

Slotting a new file into an alphabetical cabinet. You open the middle drawer, decide which half it belongs in, and repeat until you find the exact gap.

## Why it exists

- **Without it:** the brute force way is to scan left to right for the first value ≥ target. That takes O(n) time and O(1) extra space.
- **With it:** Binary search with lo = 0, hi = n: if nums[mid] < target move lo = mid + 1, else hi = mid. Return lo. That takes O(log n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **mid** (`mid = 2, nums = 5`): [1,3,5,6], target 2: 5 is not < 2. _(lo = 0, hi = 4, mid = 2)_
2. **mid** → **hi** (`hi = 2`): The answer is in [0, 2). _(lo = 0, hi = 2)_
3. **mid** (`mid = 1, nums = 3`): 3 is not < 2. _(mid = 1)_
4. **mid** → **hi** (`hi = 1`): Range [0, 1). _(lo = 0, hi = 1)_
5. **mid** → **lo** (`mid = 0, 1 < 2 → lo = 1`): Move lo past 1. _(lo = 1, hi = 1)_
6. **lo** → **Answer** (`1`): lo == hi: insert 2 at index 1.

## Small example

**Problem** (Easy · LeetCode 35): Given sorted distinct `nums` and `target`, return its index if found, else the index where it would be inserted to keep the order. Must be O(log n).

**Examples:**

- `[1,3,5,6], 5  →  2`
- `[1,3,5,6], 2  →  1`
- `[1,3,5,6], 7  →  4`

```java
public class Main {
    static int searchInsert(int[] nums, int target) {
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) {
        int[] a = {1, 3, 5, 6};
        System.out.println(searchInsert(a, 5));
        System.out.println(searchInsert(a, 2));
        System.out.println(searchInsert(a, 7));
    }
}
```

**Expected output:**

```text
2
1
4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | scan left to right for the first value ≥ target. | O(n) | O(1) |
| Optimal | Binary search with lo = 0, hi = n: if nums[mid] < target move lo = mid + 1, else hi = mid. Return lo. | O(log n) | O(1) |

### Key trick

This is the lower-bound template: search the half-open range [lo, hi) and lo ends at the first position ≥ target.

### Follow-ups interviewers ask

- Duplicates allowed? The same lower bound gives the first occurrence.
- Java built-in? Arrays.binarySearch returns -(insertion point) - 1 when the key is missing.

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- Setting hi = n - 1, which can never return n (insert at the end).
- Using (lo + hi) / 2 on huge ranges; lo + (hi - lo) / 2 avoids overflow.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log n) time and O(1) extra space.
</details>

<details><summary>Why does lo always end at the answer?</summary>
Everything left of lo is < target and everything from hi on is ≥ target. The loop stops when lo == hi, which is the boundary.
</details>

## Quick revision

- **Problem:** Return the index of target in a sorted array, or the index where it would be inserted.
- **Brute force:** scan left to right for the first value ≥ target. O(n).
- **Optimal:** Binary search with lo = 0, hi = n: if nums[mid] < target move lo = mid + 1, else hi = mid. Return lo. O(log n) time, O(1) space.
- **Key trick:** This is the lower-bound template: search the half-open range [lo, hi) and lo ends at the first position ≥ target.
