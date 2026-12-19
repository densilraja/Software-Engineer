# Maximum Average Subarray I

> **Level:** Beginner · Find the largest average of any contiguous subarray of length k.

## In one line

Find the largest average of any contiguous subarray of length k.

## Real-life analogy

Finding your best 7-day stretch of steps. Each new day you add today's steps and subtract the day that fell out of the week, instead of adding seven numbers again.

## Why it exists

- **Without it:** the brute force way is to sum every window of size k from scratch. That takes O(n·k) time and O(1) extra space.
- **With it:** Sum the first k values, then slide: sum += nums[i] - nums[i - k], tracking the maximum sum. Divide once at the end. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **window of 4** (`[1,12,-5,-6]`): First window sum is 2. _(sum = 2, best = 2)_
2. **add nums[i]** → **window of 4** (`+50, -1`): Slide: 50 enters, 1 leaves. _(sum = 51, best = 51)_
3. **drop nums[i-4]** → **window of 4** (`+3, -12`): 3 enters, 12 leaves. _(sum = 42, best = 51)_
4. **window of 4** → **Answer** (`51 / 4 = 12.75`): Divide the best sum once.

## Small example

**Problem** (Easy · LeetCode 643): Given `nums` and `k`, return the maximum average value of a contiguous subarray of length k.

**Examples:**

- `nums = [1,12,-5,-6,50,3], k = 4  →  12.75`
- `nums = [5], k = 1  →  5.0`

```java
public class Main {
    static double findMaxAverage(int[] nums, int k) {
        int sum = 0;
        for (int i = 0; i < k; i++) sum += nums[i];
        int best = sum;
        for (int i = k; i < nums.length; i++) {
            sum += nums[i] - nums[i - k];
            best = Math.max(best, sum);
        }
        return (double) best / k;
    }

    public static void main(String[] args) {
        System.out.println(findMaxAverage(new int[]{1, 12, -5, -6, 50, 3}, 4));
        System.out.println(findMaxAverage(new int[]{5}, 1));
    }
}
```

**Expected output:**

```text
12.75
5.0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | sum every window of size k from scratch. | O(n·k) | O(1) |
| Optimal | Sum the first k values, then slide: sum += nums[i] - nums[i - k], tracking the maximum sum. Divide once at the end. | O(n) | O(1) |

### Key trick

Compare sums, not averages: dividing by the same k does not change which window is best.

### Follow-ups interviewers ask

- Window of size at least k (LeetCode 644)? Binary search on the average with prefix sums.
- Moving average of a stream (LeetCode 346)? Keep a queue of the last k values.

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Dividing with integers (use double).
- Starting max at 0 when every window sum can be negative.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why start best at the first window's sum and not 0?</summary>
All numbers could be negative, so 0 might be larger than every real window.
</details>

## Quick revision

- **Problem:** Find the largest average of any contiguous subarray of length k.
- **Brute force:** sum every window of size k from scratch. O(n·k).
- **Optimal:** Sum the first k values, then slide: sum += nums[i] - nums[i - k], tracking the maximum sum. Divide once at the end. O(n) time, O(1) space.
- **Key trick:** Compare sums, not averages: dividing by the same k does not change which window is best.
