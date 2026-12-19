# DSA: Two Pointers

> **Level:** Beginner · Two Pointers uses two indices that move through the array in a controlled way, so one pass replaces a nested loop.

## In one line

Two Pointers uses two indices that move through the array in a controlled way, so one pass replaces a nested loop.

## Real-life analogy

Two people searching a sorted bookshelf for two books whose prices add to ₹1,000. One starts at the cheap end, one at the expensive end. Too expensive? The right person steps left. Too cheap? The left person steps right.

## Why it exists

- **Without it:** you try every pair with nested loops: O(n²).
- **With it:** each step moves one pointer and rules out a whole row or column of pairs, so the whole search is O(n) with O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **left pointer** → **sum = a[l] + a[r]** (`1 + 9 = 10`): Smallest plus largest. _(l = 0, r = 4, sum = 10)_
2. **sum = a[l] + a[r]** → **Answer** (`found [0, 4]`): Equal to the target: done in one comparison here.
3. **sum = a[l] + a[r]** (`if sum < target: l++`): Too small: only a bigger left value can help.
4. **sum = a[l] + a[r]** (`if sum > target: r--`): Too big: only a smaller right value can help.

## Small example

Two common shapes: opposite ends moving inwards, and a slow writer pointer with a fast reader pointer.

```java
public class Main {
    // Shape 1: opposite ends (array must be sorted)
    static int[] pairWithSum(int[] sorted, int target) {
        int l = 0, r = sorted.length - 1;
        while (l < r) {
            int sum = sorted[l] + sorted[r];
            if (sum == target) return new int[]{l, r};
            if (sum < target) l++; else r--;
        }
        return new int[0];
    }

    // Shape 2: slow writer, fast reader (in-place filtering)
    static int removeValue(int[] a, int val) {
        int write = 0;
        for (int read = 0; read < a.length; read++)
            if (a[read] != val) a[write++] = a[read];
        return write;                      // new length
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(pairWithSum(new int[]{1, 3, 4, 6, 9}, 10)));
        int[] a = {3, 2, 2, 3, 4};
        int len = removeValue(a, 3);
        System.out.println(len + " " + Arrays.toString(Arrays.copyOf(a, len)));
    }
}
```

**Expected output:**

```text
[0, 4]
3 [2, 2, 4]
```

## Hands-on: more code and commands

### How to recognise this pattern

- The array is sorted (or you can sort it) and you need a pair or triple with a sum.
- Palindromes or anything that compares the start with the end.
- "In place" with O(1) extra space: remove, move or de-duplicate elements.
- Merging two sorted arrays or lists.
- Water/area between two lines: move the shorter side.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Valid Palindrome](#lesson=dsa-two-pointers/valid-palindrome) | Easy | Move l and r inwards, skipping non-alphanumeric characters, and compare lowercase letters. |
| 2 | [Remove Duplicates from Sorted Array](#lesson=dsa-two-pointers/remove-duplicates-sorted) | Easy | Keep a write index; for each element that differs from the last written one, write it and advance. |
| 3 | [Move Zeroes](#lesson=dsa-two-pointers/move-zeroes) | Easy | Swap each non-zero element with the position of the write pointer, then advance the write pointer. |
| 4 | [Merge Sorted Array](#lesson=dsa-two-pointers/merge-sorted-array) | Easy | Three pointers from the back: i at nums1's last real value, j at nums2's last value, w at the last slot. Write the larger of nums1[i] and nums2[j] at w. |
| 5 | [Squares of a Sorted Array](#lesson=dsa-two-pointers/squares-sorted-array) | Easy | Two pointers at both ends; put the larger square at the back of the result and move that pointer. |
| 6 | [Two Sum II (Sorted Input)](#lesson=dsa-two-pointers/two-sum-ii) | Medium | Start l at 0 and r at the end; if the sum is too small move l right, if too big move r left. |
| 7 | [3Sum](#lesson=dsa-two-pointers/three-sum) | Medium | Sort; for each i, run Two Sum II on the part after i for target -nums[i]; skip equal values to avoid duplicates. |
| 8 | [Container With Most Water](#lesson=dsa-two-pointers/container-most-water) | Medium | Start with the widest pair; record the area, then move the pointer at the shorter line inwards. |
| 9 | [Trapping Rain Water](#lesson=dsa-two-pointers/trapping-rain-water) | Hard | Two pointers with leftMax and rightMax; process the side with the smaller max, since its water level is decided. |

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Using opposite-end pointers on an unsorted array.
- Moving both pointers when only one should move.
- Off-by-one in the loop condition (l < r vs l <= r).
- Forgetting to skip duplicates in 3Sum-style problems.

## Interview corner

<details><summary>Why does moving one pointer never skip the answer in sorted Two Sum?</summary>
If a[l] + a[r] is too small, a[l] paired with any element left of r is even smaller, so a[l] can't be in the answer and l can move. The same logic applies to r when the sum is too big.
</details>

<details><summary>When is two pointers better than a HashMap?</summary>
When the data is sorted or the problem needs O(1) extra space. A HashMap needs O(n) memory.
</details>

## Quick revision

- **Opposite ends:** sorted data, move the side that can improve the answer.
- **Slow/fast:** slow writes kept items, fast reads every item.
- **Cost:** O(n) time, O(1) space.
- **Duplicates:** skip equal neighbours after a match.
