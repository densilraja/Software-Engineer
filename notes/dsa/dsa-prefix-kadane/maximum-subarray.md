# Maximum Subarray

> **Level:** Intermediate · Find the contiguous subarray with the largest sum.

## In one line

Find the contiguous subarray with the largest sum.

## Real-life analogy

Carrying a bag of coins along a road where some stops give coins and some take them. If your bag ever goes into debt, throw it away and start a new bag at the next stop.

## Why it exists

- **Without it:** the brute force way is to try every start and end with a running sum. That takes O(n²) time and O(1) extra space.
- **With it:** Kadane: cur = max(x, cur + x), best = max(best, cur). That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next number** → **best ending here** (`-2`): Start with the first element. _(x = -2, cur = -2, best = -2)_
2. **next number** → **best ending here** (`1: restart`): -2 + 1 < 1, so drop the negative past. _(x = 1, cur = 1, best = 1)_
3. **next number** → **best ending here** (`-3`): 1 - 3 = -2 is bigger than -3, extend. _(x = -3, cur = -2)_
4. **next number** → **best ending here** (`4: restart`): Restart at 4, best = 4. _(x = 4, cur = 4, best = 4)_
5. **best ending here** → **best overall** (`-1, 2, 1`): Running sum 3, 5, 6: best = 6. _(x = 1, cur = 6, best = 6)_
6. **best overall** → **answer** (`6`): -5 and 4 bring cur to 1 and 5, never above 6.

## Small example

**Problem** (Medium · LeetCode 53 · Blind 75): Given an integer array `nums`, return the largest sum of any non-empty contiguous subarray.

**Examples:**

- `[-2,1,-3,4,-1,2,1,-5,4]  →  6 ([4,-1,2,1])`
- `[-3,-1,-2]               →  -1`

```java
public class Main {
    static int maxSubArray(int[] nums) {
        int cur = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSubArray(new int[]{-3, -1, -2}));
    }
}
```

**Expected output:**

```text
6
-1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every start and end with a running sum. | O(n²) | O(1) |
| Optimal | Kadane: cur = max(x, cur + x), best = max(best, cur). | O(n) | O(1) |

### Key trick

A negative running sum never helps what comes after it.

### Follow-ups interviewers ask

- Return the indices? Record start when you restart and end when best improves.
- Circular array (LeetCode 918)? max(normal Kadane, total - minimum subarray).

## Real project use

Dashboards answer 'total sales between two dates' from cumulative totals instead of re-adding every row, image libraries use 2-D prefix sums (integral images) for fast blur and face detection, and trading tools use Kadane-style scans to find the best profit streak.

## Common mistakes

- Starting cur and best at 0 (wrong when all numbers are negative).
- Allowing an empty subarray when the problem says non-empty.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. Divide and conquer gives O(n log n) and is a common follow-up.
</details>

<details><summary>Is Kadane greedy or DP?</summary>
Both views work: dp[i] = max(nums[i], dp[i-1] + nums[i]) is DP, and dropping a negative prefix is the greedy reading.
</details>

## Quick revision

- **Problem:** Find the contiguous subarray with the largest sum.
- **Brute force:** try every start and end with a running sum. O(n²).
- **Optimal:** Kadane: cur = max(x, cur + x), best = max(best, cur). O(n) time, O(1) space.
- **Key trick:** A negative running sum never helps what comes after it.
