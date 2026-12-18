# Maximum Subarray (greedy view)

> **Level:** Intermediate · The same Maximum Subarray problem, explained as a greedy rule.

## In one line

The same Maximum Subarray problem, explained as a greedy rule.

## Real-life analogy

Walking with a running score. The moment your score drops below zero, carrying it forward can only hurt, so you start fresh.

## Why it exists

- **Without it:** the brute force way is to all subarrays. That takes O(n²) time and O(1) extra space.
- **With it:** sum += x; best = max(best, sum); if sum < 0, sum = 0. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next number** → **running sum** (`-2`): best -2, then reset. _(sum = 0, best = -2)_
2. **next number** → **running sum** (`1, -3`): sum 1 then -2: reset. _(sum = 0, best = 1)_
3. **next number** → **running sum** (`4, -1, 2, 1`): 4, 3, 5, 6. _(sum = 6, best = 6)_
4. **next number** → **running sum** (`-5, 4`): 1, then 5. _(sum = 5, best = 6)_
5. **running sum** → **best** (`6`): [4,-1,2,1] is the best subarray.

## Small example

**Problem** (Medium · LeetCode 53): Given `nums`, return the largest sum of a contiguous subarray.

**Examples:**

- `[-2,1,-3,4,-1,2,1,-5,4]  →  6`
- `[5,4,-1,7,8]             →  23`

```java
public class Main {
    static int maxSubArray(int[] nums) {
        int sum = 0, best = Integer.MIN_VALUE;
        for (int x : nums) {
            sum += x;
            best = Math.max(best, sum);
            if (sum < 0) sum = 0;          // greedy: drop a harmful prefix
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}) + " " + maxSubArray(new int[]{5, 4, -1, 7, 8}) + " " + maxSubArray(new int[]{-1}));
    }
}
```

**Expected output:**

```text
6 23 -1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | all subarrays. | O(n²) | O(1) |
| Optimal | sum += x; best = max(best, sum); if sum < 0, sum = 0. | O(n) | O(1) |

### Key trick

A negative prefix is never worth keeping.

### Follow-ups interviewers ask

- Same as Kadane's DP view on the Prefix Sum & Kadane page.
- Max sum circular subarray.

## Real project use

Huffman coding (used in ZIP and JPEG) builds codes greedily, Dijkstra and Prim are greedy graph algorithms, CPU schedulers pick the shortest or highest-priority job, and cash machines hand out notes greedily for standard currency denominations.

## Common mistakes

- Resetting before updating best (fails when all numbers are negative).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Is this different from Kadane?</summary>
It's the same algorithm. Here it's justified as a greedy choice: dropping a negative prefix never loses.
</details>

## Quick revision

- **Problem:** The same Maximum Subarray problem, explained as a greedy rule.
- **Brute force:** all subarrays. O(n²).
- **Optimal:** sum += x; best = max(best, sum); if sum < 0, sum = 0. O(n) time, O(1) space.
- **Key trick:** A negative prefix is never worth keeping.
