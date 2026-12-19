# Running Sum of 1D Array

> **Level:** Beginner · Turn an array into its running (prefix) sums.

## In one line

Turn an array into its running (prefix) sums.

## Real-life analogy

A wallet passbook: each line shows the transaction and the balance after it. The balance is the previous balance plus today's amount.

## Why it exists

- **Without it:** the brute force way is to for each i, add nums[0..i] again. That takes O(n²) time and O(n) extra space.
- **With it:** nums[i] += nums[i - 1] for i from 1, in place. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **running total** (`start = 1`): [1,2,3,4]: the first value stays. _(i = 0, total = 1)_
2. **nums[i]** → **running total** (`1 + 2 = 3`): Add the running total. _(i = 1, total = 3)_
3. **nums[i]** → **running total** (`3 + 3 = 6`): Keep going. _(i = 2, total = 6)_
4. **nums[i]** → **running total** (`6 + 4 = 10`): Last value. _(i = 3, total = 10)_
5. **running total** → **Result** (`[1,3,6,10]`): One pass, in place.

## Small example

**Problem** (Easy · LeetCode 1480): Given `nums`, return `runningSum` where `runningSum[i] = nums[0] + ... + nums[i]`.

**Examples:**

- `[1,2,3,4]   →  [1,3,6,10]`
- `[1,1,1,1,1] →  [1,2,3,4,5]`
- `[3,1,2,10,1] → [3,4,6,16,17]`

```java
public class Main {
    static int[] runningSum(int[] nums) {
        for (int i = 1; i < nums.length; i++) nums[i] += nums[i - 1];
        return nums;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(runningSum(new int[]{1, 2, 3, 4})));
        System.out.println(Arrays.toString(runningSum(new int[]{3, 1, 2, 10, 1})));
    }
}
```

**Expected output:**

```text
[1, 3, 6, 10]
[3, 4, 6, 16, 17]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each i, add nums[0..i] again. | O(n²) | O(n) |
| Optimal | nums[i] += nums[i - 1] for i from 1, in place. | O(n) | O(1) |

### Key trick

This is the prefix sum array, the building block for every range-sum question.

### Follow-ups interviewers ask

- Sum of nums[l..r] in O(1)? prefix[r] - prefix[l - 1] (Range Sum Query).
- 2D version? prefix[i][j] = cell + top + left - top-left.

## Real project use

Dashboards answer 'total sales between two dates' from cumulative totals instead of re-adding every row, image libraries use 2-D prefix sums (integral images) for fast blur and face detection, and trading tools use Kadane-style scans to find the best profit streak.

## Common mistakes

- Starting the loop at 0 and reading nums[-1].
- Overflow on long arrays of large values (use long).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>What is a prefix sum used for in real systems?</summary>
Cumulative totals: running wallet balance, orders so far today, or a time-series dashboard that needs the sum between any two times.
</details>

## Quick revision

- **Problem:** Turn an array into its running (prefix) sums.
- **Brute force:** for each i, add nums[0..i] again. O(n²).
- **Optimal:** nums[i] += nums[i - 1] for i from 1, in place. O(n) time, O(1) space.
- **Key trick:** This is the prefix sum array, the building block for every range-sum question.
