# Find Minimum in Rotated Sorted Array

> **Level:** Intermediate · Find the smallest value in a sorted array that has been rotated.

## In one line

Find the smallest value in a sorted array that has been rotated.

## Real-life analogy

A clock face starting at some hour. Somewhere the numbers drop back from 12 to 1, and that drop is the minimum.

## Why it exists

- **Without it:** the brute force way is to scan for the minimum. That takes O(n) time and O(1) extra space.
- **With it:** If nums[mid] > nums[hi], the drop is right of mid: lo = mid + 1. Else hi = mid. That takes O(log n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **lo** → **nums[mid] vs nums[hi]** (`mid 3: 7 > 2`): [4,5,6,7,0,1,2]: the drop is to the right. _(lo = 0, hi = 6, mid = 3)_
2. **nums[mid] vs nums[hi]** → **lo** (`lo = 4`): Search [0,1,2]. _(lo = 4)_
3. **lo** → **nums[mid] vs nums[hi]** (`mid 5: 1 < 2`): mid..hi sorted, minimum at mid or left. _(mid = 5)_
4. **nums[mid] vs nums[hi]** → **hi** (`hi = 5`): Range [4..5]. _(hi = 5)_
5. **lo** → **nums[mid] vs nums[hi]** (`mid 4: 0 < 1`): hi = 4 = lo. _(mid = 4, hi = 4)_
6. **nums[mid] vs nums[hi]** → **minimum** (`0`): nums[4] = 0.

## Small example

**Problem** (Medium · LeetCode 153 · Blind 75): Given a rotated sorted array of distinct values, return the minimum in O(log n).

**Examples:**

- `[3,4,5,1,2]        →  1`
- `[4,5,6,7,0,1,2]    →  0`
- `[11,13,15,17]      →  11`

```java
public class Main {
    static int findMin(int[] nums) {
        int lo = 0, hi = nums.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] > nums[hi]) lo = mid + 1;   // drop is to the right
            else hi = mid;                            // mid..hi sorted, min is at mid or left
        }
        return nums[lo];
    }

    public static void main(String[] args) {
        System.out.println(findMin(new int[]{3, 4, 5, 1, 2}));
        System.out.println(findMin(new int[]{4, 5, 6, 7, 0, 1, 2}));
        System.out.println(findMin(new int[]{11, 13, 15, 17}));
    }
}
```

**Expected output:**

```text
1
0
11
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | scan for the minimum. | O(n) | O(1) |
| Optimal | If nums[mid] > nums[hi], the drop is right of mid: lo = mid + 1. Else hi = mid. | O(log n) | O(1) |

### Key trick

Compare with hi, not lo: hi tells you which side is still sorted.

### Follow-ups interviewers ask

- With duplicates (LeetCode 154)? When equal, hi-- (worst case O(n)).
- How many times was it rotated? The index of the minimum.

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- Comparing with nums[lo], which fails on an unrotated array.
- Using lo <= hi with hi = mid (infinite loop).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log n) time and O(1) extra space.
</details>

<details><summary>Why hi = mid and not mid - 1?</summary>
mid itself may be the minimum.
</details>

## Quick revision

- **Problem:** Find the smallest value in a sorted array that has been rotated.
- **Brute force:** scan for the minimum. O(n).
- **Optimal:** If nums[mid] > nums[hi], the drop is right of mid: lo = mid + 1. Else hi = mid. O(log n) time, O(1) space.
- **Key trick:** Compare with hi, not lo: hi tells you which side is still sorted.
