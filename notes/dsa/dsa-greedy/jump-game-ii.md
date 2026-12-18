# Jump Game II

> **Level:** Intermediate · Find the minimum number of jumps to reach the last index.

## In one line

Find the minimum number of jumps to reach the last index.

## Real-life analogy

Taking the fewest bus rides. From every stop reachable with k rides, see how far one more ride can take you.

## Why it exists

- **Without it:** the brute force way is to DP: dp[i] = min(dp[j] + 1) for all j that reach i. That takes O(n²) time and O(n) extra space.
- **With it:** Keep curEnd and far. For i < n - 1: far = max(far, i + nums[i]); when i == curEnd, jumps++, curEnd = far. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **current range** → **farthest from range** (`i 0: far 2`): [2,3,1,1,4]. Range [0, 0]. _(i = 0, far = 2, end = 0)_
2. **farthest from range** → **jump: new range** (`jump 1`): Range becomes [1, 2]. _(jumps = 1, end = 2)_
3. **current range** → **farthest from range** (`i 1: far 4`): Index 1 can reach the end. _(i = 1, far = 4)_
4. **farthest from range** → **jump: new range** (`i 2 == end: jump 2`): Range [3, 4] contains the end. _(jumps = 2, end = 4)_
5. **jump: new range** → **jumps** (`2`): 0 → 1 → 4.

## Small example

**Problem** (Medium · LeetCode 45): Given `nums` (the end is always reachable), return the minimum number of jumps from index 0 to the last index.

**Examples:**

- `[2,3,1,1,4]  →  2`
- `[2,3,0,1,4]  →  2`

```java
public class Main {
    static int jump(int[] nums) {
        int jumps = 0, curEnd = 0, far = 0;
        for (int i = 0; i < nums.length - 1; i++) {
            far = Math.max(far, i + nums[i]);
            if (i == curEnd) { jumps++; curEnd = far; }
        }
        return jumps;
    }

    public static void main(String[] args) {
        System.out.println(jump(new int[]{2, 3, 1, 1, 4}) + " " + jump(new int[]{2, 3, 0, 1, 4}) + " " + jump(new int[]{0}));
    }
}
```

**Expected output:**

```text
2 2 0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DP: dp[i] = min(dp[j] + 1) for all j that reach i. | O(n²) | O(n) |
| Optimal | Keep curEnd and far. For i < n - 1: far = max(far, i + nums[i]); when i == curEnd, jumps++, curEnd = far. | O(n) | O(1) |

### Key trick

It's BFS where each level is a contiguous range.

### Follow-ups interviewers ask

- Video Stitching and Minimum Taps (LeetCode 1326) are the same range-greedy.
- With costs per jump? Dijkstra or DP.

## Real project use

Huffman coding (used in ZIP and JPEG) builds codes greedily, Dijkstra and Prim are greedy graph algorithms, CPU schedulers pick the shortest or highest-priority job, and cash machines hand out notes greedily for standard currency denominations.

## Common mistakes

- Looping to n - 1 inclusive (adds an extra jump).
- Jumping to the biggest value instead of the farthest reach.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why does it give the minimum?</summary>
Each range is everything reachable with exactly that many jumps, like BFS levels.
</details>

## Quick revision

- **Problem:** Find the minimum number of jumps to reach the last index.
- **Brute force:** DP: dp[i] = min(dp[j] + 1) for all j that reach i. O(n²).
- **Optimal:** Keep curEnd and far. For i < n - 1: far = max(far, i + nums[i]); when i == curEnd, jumps++, curEnd = far. O(n) time, O(1) space.
- **Key trick:** It's BFS where each level is a contiguous range.
