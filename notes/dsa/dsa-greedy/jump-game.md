# Jump Game

> **Level:** Intermediate · Decide whether you can reach the last index when each value is your maximum jump from there.

## In one line

Decide whether you can reach the last index when each value is your maximum jump from there.

## Real-life analogy

Crossing a river on stepping stones where each stone says how far you can leap. Keep track of the farthest stone you could possibly reach.

## Why it exists

- **Without it:** the brute force way is to DFS or DP from each index trying every jump. That takes O(n²) time and O(n) extra space.
- **With it:** far = max(far, i + nums[i]) while i <= far; true if far >= n - 1. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **index i** → **farthest reach** (`i 0: 0 + 3`): [3,2,1,0,4]. _(i = 0, far = 3)_
2. **index i** → **farthest reach** (`i 1: 1 + 2`): Still 3. _(i = 1, far = 3)_
3. **index i** → **farthest reach** (`i 2, i 3`): Both reach only 3. _(i = 3, far = 3)_
4. **i <= far?** → **reach end?** (`i 4 > far`): Stuck at the 0: false.

## Small example

**Problem** (Medium · LeetCode 55 · Blind 75): Given `nums`, start at index 0; nums[i] is the max jump length from i. Return `true` if the last index is reachable.

**Examples:**

- `[2,3,1,1,4]  →  true`
- `[3,2,1,0,4]  →  false`

```java
public class Main {
    static boolean canJump(int[] nums) {
        int far = 0;
        for (int i = 0; i < nums.length && i <= far; i++) far = Math.max(far, i + nums[i]);
        return far >= nums.length - 1;
    }

    public static void main(String[] args) {
        System.out.println(canJump(new int[]{2, 3, 1, 1, 4}) + " " + canJump(new int[]{3, 2, 1, 0, 4}));
    }
}
```

**Expected output:**

```text
true false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DFS or DP from each index trying every jump. | O(n²) | O(n) |
| Optimal | far = max(far, i + nums[i]) while i <= far; true if far >= n - 1. | O(n) | O(1) |

### Key trick

You don't need the path, only how far you can reach.

### Follow-ups interviewers ask

- Minimum jumps? Jump Game II.
- Jump Game III (LeetCode 1306) with exact jumps both ways: BFS.

## Real project use

Huffman coding (used in ZIP and JPEG) builds codes greedily, Dijkstra and Prim are greedy graph algorithms, CPU schedulers pick the shortest or highest-priority job, and cash machines hand out notes greedily for standard currency denominations.

## Common mistakes

- Continuing the loop after i passes far.
- DP when O(n) greedy works.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why is greedy safe?</summary>
If you can reach index i, you can reach every index before it, so only the farthest point matters.
</details>

## Quick revision

- **Problem:** Decide whether you can reach the last index when each value is your maximum jump from there.
- **Brute force:** DFS or DP from each index trying every jump. O(n²).
- **Optimal:** far = max(far, i + nums[i]) while i <= far; true if far >= n - 1. O(n) time, O(1) space.
- **Key trick:** You don't need the path, only how far you can reach.
