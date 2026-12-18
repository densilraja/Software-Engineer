# Max Consecutive Ones III

> **Level:** Intermediate · Flip at most k zeros to ones and return the longest run of ones.

## In one line

Flip at most k zeros to ones and return the longest run of ones.

## Real-life analogy

A road with potholes where you have k bags of cement. You want the longest stretch you can make smooth, so you look for the longest stretch with at most k potholes.

## Why it exists

- **Without it:** the brute force way is to for every start, extend until more than k zeros. That takes O(n²) time and O(1) extra space.
- **With it:** Grow right counting zeros; while zeros > k, move left and un-count. Track max length. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **right grows** → **zeros in window** (`[1,1,1,0,0]`): Two zeros allowed: window [0..4], length 5. _(l = 0, r = 4, zeros = 2, best = 5)_
2. **right grows** → **zeros in window** (`third 0`): zeros = 3 > k. _(r = 5, zeros = 3)_
3. **left shrinks** → **zeros in window** (`l moves to 4`): Skip past the first zero at index 3. _(l = 4, zeros = 2)_
4. **right grows** → **zeros in window** (`add 1,1,1,1`): Window [4..9] has 2 zeros, length 6. _(r = 9, best = 6)_
5. **right grows** → **zeros in window** (`last 0`): zeros = 3, shrink to l = 5, length 6 again. _(l = 5, r = 10)_
6. **zeros in window** → **best length** (`6`): Longest run after flipping two zeros.

## Small example

**Problem** (Medium · LeetCode 1004): Given a binary array `nums` and integer `k`, return the max number of consecutive 1s if you can flip at most k zeros.

**Examples:**

- `nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2  →  6`

```java
public class Main {
    static int longestOnes(int[] nums, int k) {
        int l = 0, zeros = 0, best = 0;
        for (int r = 0; r < nums.length; r++) {
            if (nums[r] == 0) zeros++;
            while (zeros > k) if (nums[l++] == 0) zeros--;
            best = Math.max(best, r - l + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(longestOnes(new int[]{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0}, 2));
        System.out.println(longestOnes(new int[]{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1}, 3));
    }
}
```

**Expected output:**

```text
6
10
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for every start, extend until more than k zeros. | O(n²) | O(1) |
| Optimal | Grow right counting zeros; while zeros > k, move left and un-count. Track max length. | O(n) | O(1) |

### Key trick

Reword the problem: longest subarray with at most k zeros.

### Follow-ups interviewers ask

- k = 1 is Max Consecutive Ones II.
- Stream of bits? Keep a queue of the last k zero positions.

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Actually flipping values in the array.
- Using if instead of while to shrink.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Same pattern as which problem?</summary>
Longest Repeating Character Replacement with two letters: the 'other' letter is 0.
</details>

## Quick revision

- **Problem:** Flip at most k zeros to ones and return the longest run of ones.
- **Brute force:** for every start, extend until more than k zeros. O(n²).
- **Optimal:** Grow right counting zeros; while zeros > k, move left and un-count. Track max length. O(n) time, O(1) space.
- **Key trick:** Reword the problem: longest subarray with at most k zeros.
