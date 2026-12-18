# Sliding Window Maximum

> **Level:** Advanced · Return the maximum of every window of size k as it slides across the array.

## In one line

Return the maximum of every window of size k as it slides across the array.

## Real-life analogy

A queue for a talent show where a taller person joining sends everyone shorter in front of them home, because those people can never be the tallest while the newcomer is around.

## Why it exists

- **Without it:** the brute force way is to compute the max of each window by scanning k elements. That takes O(n · k) time and O(1) extra space.
- **With it:** Deque of indices with decreasing values. Pop back while smaller than the new value, pop front if out of window, front is the max. That takes O(n) time and O(k) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **new index i** → **deque (decreasing)** (`1, then 3`): 3 arrives, 1 is smaller so it is popped. _(i = 1, deque = [3])_
2. **new index i** → **deque (decreasing)** (`-1`): Smaller than 3, kept behind it. First window done. _(i = 2, deque = [3, -1], res = [3])_
3. **new index i** → **deque (decreasing)** (`-3`): Kept. Front 3 still inside window. _(i = 3, deque = [3, -1, -3], res = [3,3])_
4. **deque (decreasing)** → **pop expired / smaller** (`5 clears all`): 3 has expired; -1 and -3 are smaller than 5. _(i = 4, deque = [5], res = [3,3,5])_
5. **new index i** → **deque (decreasing)** (`3, then 6, then 7`): 6 clears 5 and 3, 7 clears 6. _(i = 7, deque = [7])_
6. **deque (decreasing)** → **result** (`[3,3,5,5,6,7]`): Each window max read from the front. _(res = [3,3,5,5,6,7])_

## Small example

**Problem** (Hard · LeetCode 239): Given `nums` and window size `k`, return an array of the max of each window.

**Examples:**

- `nums = [1,3,-1,-3,5,3,6,7], k = 3  →  [3,3,5,5,6,7]`

```java
public class Main {
    static int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> dq = new ArrayDeque<>();            // indices, values decreasing
        int[] res = new int[nums.length - k + 1];
        for (int i = 0; i < nums.length; i++) {
            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();        // out of window
            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast(); // useless
            dq.offerLast(i);
            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3)));
    }
}
```

**Expected output:**

```text
[3, 3, 5, 5, 6, 7]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | compute the max of each window by scanning k elements. | O(n · k) | O(1) |
| Optimal | Deque of indices with decreasing values. Pop back while smaller than the new value, pop front if out of window, front is the max. | O(n) | O(k) |

### Key trick

A smaller element to the left of a bigger one can never be a future maximum, so drop it.

### Follow-ups interviewers ask

- Window minimum? Keep the deque increasing.
- Shortest subarray with sum at least K (LeetCode 862) uses a monotonic deque on prefix sums.

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Storing values instead of indices (can't tell when they leave).
- Adding to the result before the first window is full.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(k) extra space. A TreeMap or heap gives O(n log k) and is also acceptable.
</details>

<details><summary>Why is it O(n)?</summary>
Each index is pushed once and popped at most once.
</details>

## Quick revision

- **Problem:** Return the maximum of every window of size k as it slides across the array.
- **Brute force:** compute the max of each window by scanning k elements. O(n · k).
- **Optimal:** Deque of indices with decreasing values. Pop back while smaller than the new value, pop front if out of window, front is the max. O(n) time, O(k) space.
- **Key trick:** A smaller element to the left of a bigger one can never be a future maximum, so drop it.
