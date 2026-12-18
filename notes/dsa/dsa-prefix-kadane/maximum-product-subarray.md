# Maximum Product Subarray

> **Level:** Intermediate · Find the contiguous subarray with the largest product.

## In one line

Find the contiguous subarray with the largest product.

## Real-life analogy

A thermometer that can be multiplied by negative numbers: the coldest reading can suddenly become the hottest. So you watch both the hottest and the coldest readings.

## Why it exists

- **Without it:** the brute force way is to try every subarray with a running product. That takes O(n²) time and O(1) extra space.
- **With it:** Keep hi and lo (max and min product ending here). For each x: if x < 0 swap them; hi = max(x, hi·x), lo = min(x, lo·x). That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next number** → **max product ending here** (`-2`): [-2,3,-4]: start hi = lo = -2. _(x = -2, hi = -2, lo = -2, best = -2)_
2. **next number** → **max product ending here** (`3`): hi = max(3, -6) = 3, lo = min(3, -6) = -6. _(x = 3, hi = 3, lo = -6, best = 3)_
3. **next number** → **min product ending here** (`-4: swap`): Negative: swap so hi = -6, lo = 3. _(x = -4, hi = -6, lo = 3)_
4. **min product ending here** → **max product ending here** (`hi = 24`): hi = max(-4, -6 × -4) = 24, lo = min(-4, 3 × -4) = -12. _(hi = 24, lo = -12, best = 24)_
5. **max product ending here** → **best** (`24`): The whole array multiplies to 24.

## Small example

**Problem** (Medium · LeetCode 152 · Blind 75): Given `nums`, return the largest product of any non-empty contiguous subarray.

**Examples:**

- `[2,3,-2,4]   →  6`
- `[-2,0,-1]    →  0`
- `[-2,3,-4]    →  24`

```java
public class Main {
    static int maxProduct(int[] nums) {
        int hi = nums[0], lo = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int x = nums[i];
            if (x < 0) { int t = hi; hi = lo; lo = t; }
            hi = Math.max(x, hi * x);
            lo = Math.min(x, lo * x);
            best = Math.max(best, hi);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxProduct(new int[]{2, 3, -2, 4}));
        System.out.println(maxProduct(new int[]{-2, 0, -1}));
        System.out.println(maxProduct(new int[]{-2, 3, -4}));
    }
}
```

**Expected output:**

```text
6
0
24
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every subarray with a running product. | O(n²) | O(1) |
| Optimal | Keep hi and lo (max and min product ending here). For each x: if x < 0 swap them; hi = max(x, hi·x), lo = min(x, lo·x). | O(n) | O(1) |

### Key trick

The minimum product can become the maximum after multiplying by a negative.

### Follow-ups interviewers ask

- Very large values? Use long or double.
- Return the subarray? Track start indices like Kadane.

## Real project use

Dashboards answer 'total sales between two dates' from cumulative totals instead of re-adding every row, image libraries use 2-D prefix sums (integral images) for fast blur and face detection, and trading tools use Kadane-style scans to find the best profit streak.

## Common mistakes

- Tracking only the max (fails on [-2,3,-4]).
- Forgetting zero resets both hi and lo.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why swap when x is negative?</summary>
Multiplying by a negative turns the biggest into the smallest and vice versa.
</details>

## Quick revision

- **Problem:** Find the contiguous subarray with the largest product.
- **Brute force:** try every subarray with a running product. O(n²).
- **Optimal:** Keep hi and lo (max and min product ending here). For each x: if x < 0 swap them; hi = max(x, hi·x), lo = min(x, lo·x). O(n) time, O(1) space.
- **Key trick:** The minimum product can become the maximum after multiplying by a negative.
