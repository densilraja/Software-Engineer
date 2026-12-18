# House Robber II

> **Level:** Intermediate · Same as House Robber, but the houses are in a circle so the first and last are neighbours.

## In one line

Same as House Robber, but the houses are in a circle so the first and last are neighbours.

## Real-life analogy

Houses around a roundabout: you can't take both the first and the last house, so solve once without the first and once without the last.

## Why it exists

- **Without it:** the brute force way is to try every valid subset. That takes O(2^n) time and O(n) extra space.
- **With it:** Answer = max(rob(0..n-2), rob(1..n-1)); handle n = 1 separately. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **houses in a circle** → **skip last** (`[1,2,3] without last`): [1,2]: best 2. _(caseA = 2)_
2. **houses in a circle** → **skip first** (`[1,2,3] without first`): [2,3]: best 3. _(caseB = 3)_
3. **skip last** → **max** (`max(2, 3) = 3`): 1 and 3 are neighbours in the circle, so 4 is not allowed.

## Small example

**Problem** (Medium · LeetCode 213 · Blind 75): Given `nums` in a circle, return the max money without robbing two adjacent houses.

**Examples:**

- `[2,3,2]     →  3`
- `[1,2,3,1]   →  4`
- `[1,2,3]     →  3`

```java
public class Main {
    static int robLine(int[] a, int lo, int hi) {
        int prev2 = 0, prev1 = 0;
        for (int i = lo; i <= hi; i++) { int cur = Math.max(prev1, prev2 + a[i]); prev2 = prev1; prev1 = cur; }
        return prev1;
    }
    static int rob(int[] nums) {
        if (nums.length == 1) return nums[0];
        return Math.max(robLine(nums, 0, nums.length - 2), robLine(nums, 1, nums.length - 1));
    }

    public static void main(String[] args) {
        System.out.println(rob(new int[]{2, 3, 2}) + " " + rob(new int[]{1, 2, 3, 1}) + " " + rob(new int[]{1, 2, 3}) + " " + rob(new int[]{5}));
    }
}
```

**Expected output:**

```text
3 4 3 5
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every valid subset. | O(2^n) | O(n) |
| Optimal | Answer = max(rob(0..n-2), rob(1..n-1)); handle n = 1 separately. | O(n) | O(1) |

### Key trick

Break the circle by excluding one end at a time.

### Follow-ups interviewers ask

- Circular maximum subarray uses a similar 'two linear cases' idea.
- Delete and Earn (LeetCode 740) reduces to House Robber.

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Forgetting n = 1.
- Running the linear version once on the whole array.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why do two linear runs cover everything?</summary>
Any valid choice excludes the first house or the last house (or both).
</details>

## Quick revision

- **Problem:** Same as House Robber, but the houses are in a circle so the first and last are neighbours.
- **Brute force:** try every valid subset. O(2^n).
- **Optimal:** Answer = max(rob(0..n-2), rob(1..n-1)); handle n = 1 separately. O(n) time, O(1) space.
- **Key trick:** Break the circle by excluding one end at a time.
