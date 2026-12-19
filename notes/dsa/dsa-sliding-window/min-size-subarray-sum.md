# Minimum Size Subarray Sum

> **Level:** Intermediate · Find the shortest contiguous subarray whose sum is at least target (all numbers positive).

## In one line

Find the shortest contiguous subarray whose sum is at least target (all numbers positive).

## Real-life analogy

Filling a delivery bag to at least ₹500. Keep adding items from the shelf on the right; once you cross ₹500, take items out from the left while you still stay above ₹500.

## Why it exists

- **Without it:** the brute force way is to try every start and extend until the sum reaches target. That takes O(n²) time and O(1) extra space.
- **With it:** Variable window: add nums[r]; while sum ≥ target, record r - l + 1 and remove nums[l++]. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **right edge (grow)** → **window sum** (`2+3+1+2 = 8`): [2,3,1,2,4,3]: grow until the sum reaches 7. _(l = 0, r = 3, sum = 8, best = 4)_
2. **left edge (shrink)** → **window sum** (`drop 2`): Shrink: the sum is 6, too small now. _(l = 1, sum = 6)_
3. **right edge (grow)** → **window sum** (`+4 = 10`): Grow again. _(r = 4, sum = 10, best = 4)_
4. **left edge (shrink)** → **window sum** (`drop 3, drop 1`): Sums 7 then 6: window [1,2,4] has length 3, then [2,4] is too small. _(l = 3, sum = 6, best = 3)_
5. **right edge (grow)** → **window sum** (`+3 = 9`): Grow; [2,4,3] then drop 2 gives [4,3] = 7. _(l = 4, r = 5, sum = 7, best = 2)_
6. **window sum** → **Answer** (`2`): [4,3] is the shortest.

## Small example

**Problem** (Medium · LeetCode 209): Given positive integers `nums` and `target`, return the minimal length of a contiguous subarray with sum ≥ target, or 0 if none exists.

**Examples:**

- `target = 7, nums = [2,3,1,2,4,3]  →  2  ([4,3])`
- `target = 4, nums = [1,4,4]  →  1`
- `target = 11, nums = [1,1,1,1,1,1,1,1]  →  0`

```java
public class Main {
    static int minSubArrayLen(int target, int[] nums) {
        int l = 0, sum = 0, best = Integer.MAX_VALUE;
        for (int r = 0; r < nums.length; r++) {
            sum += nums[r];
            while (sum >= target) {
                best = Math.min(best, r - l + 1);
                sum -= nums[l++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }

    public static void main(String[] args) {
        System.out.println(minSubArrayLen(7, new int[]{2, 3, 1, 2, 4, 3}));
        System.out.println(minSubArrayLen(4, new int[]{1, 4, 4}));
        System.out.println(minSubArrayLen(11, new int[]{1, 1, 1, 1, 1, 1, 1, 1}));
    }
}
```

**Expected output:**

```text
2
1
0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every start and extend until the sum reaches target. | O(n²) | O(1) |
| Optimal | Variable window: add nums[r]; while sum ≥ target, record r - l + 1 and remove nums[l++]. | O(n) | O(1) |

### Key trick

All values are positive, so shrinking always lowers the sum and growing always raises it. That is what makes the window valid.

### Follow-ups interviewers ask

- Negative numbers allowed (LeetCode 862)? The window trick breaks; use prefix sums with a monotonic deque.
- O(n log n) version: prefix sums plus binary search for each start.

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Using if instead of while when shrinking, which misses shorter windows.
- Returning Integer.MAX_VALUE instead of 0 when no window works.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. Each index enters and leaves the window at most once.
</details>

<details><summary>Why does this need positive numbers?</summary>
With negatives, removing an element from the left can increase the sum, so you can't tell whether to grow or shrink.
</details>

## Quick revision

- **Problem:** Find the shortest contiguous subarray whose sum is at least target (all numbers positive).
- **Brute force:** try every start and extend until the sum reaches target. O(n²).
- **Optimal:** Variable window: add nums[r]; while sum ≥ target, record r - l + 1 and remove nums[l++]. O(n) time, O(1) space.
- **Key trick:** All values are positive, so shrinking always lowers the sum and growing always raises it. That is what makes the window valid.
