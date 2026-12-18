# Maximum Product Subarray (DP view)

> **Level:** Intermediate · The same problem as in Prefix Sum & Kadane, written as an explicit DP with two states.

## In one line

The same problem as in Prefix Sum & Kadane, written as an explicit DP with two states.

## Real-life analogy

Keeping two running records at every step: the best and the worst you could be. A negative number can turn the worst into the best.

## Why it exists

- **Without it:** the brute force way is to all subarrays. That takes O(n²) time and O(1) extra space.
- **With it:** maxDp[i] = max(x, x·maxDp[i-1], x·minDp[i-1]); minDp[i] = min(same three). Answer = max over maxDp. That takes O(n) time and O(1) with variables extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **nums[i]** → **maxDp** (`2`): [2,3,-2,4]. _(maxDp = 2, minDp = 2, best = 2)_
2. **nums[i]** → **maxDp** (`3: 6`): 2 × 3 = 6, the best so far. _(maxDp = 6, minDp = 3, best = 6)_
3. **nums[i]** → **minDp** (`-2: min -12`): maxDp becomes -2. _(maxDp = -2, minDp = -12)_
4. **nums[i]** → **maxDp** (`4: max(4, -8, -48)`): maxDp 4, best stays 6. _(maxDp = 4, minDp = -48)_
5. **maxDp** → **best** (`6`): [2,3].

## Small example

**Problem** (Medium · LeetCode 152): Given `nums`, return the largest product of a contiguous subarray.

**Examples:**

- `[2,3,-2,4]  →  6`
- `[-2,3,-4]   →  24`

```java
public class Main {
    static int maxProduct(int[] nums) {
        int maxDp = nums[0], minDp = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int x = nums[i];
            int a = x * maxDp, b = x * minDp;
            maxDp = Math.max(x, Math.max(a, b));
            minDp = Math.min(x, Math.min(a, b));
            best = Math.max(best, maxDp);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxProduct(new int[]{2, 3, -2, 4}) + " " + maxProduct(new int[]{-2, 3, -4}) + " " + maxProduct(new int[]{-2, 0, -1}));
    }
}
```

**Expected output:**

```text
6 24 0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | all subarrays. | O(n²) | O(1) |
| Optimal | maxDp[i] = max(x, x·maxDp[i-1], x·minDp[i-1]); minDp[i] = min(same three). Answer = max over maxDp. | O(n) | O(1) with variables |

### Key trick

When one state isn't enough, carry two.

### Follow-ups interviewers ask

- Stock problems with cooldown use several states per day.
- Longest subarray with positive product (LeetCode 1567).

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Updating max before computing min from the old max (use temporaries).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) with variables extra space.
</details>

<details><summary>How is this different from the Kadane page?</summary>
Same answer. This page writes it as a DP with named states, which is how you'd extend it to harder state-machine DPs.
</details>

## Quick revision

- **Problem:** The same problem as in Prefix Sum & Kadane, written as an explicit DP with two states.
- **Brute force:** all subarrays. O(n²).
- **Optimal:** maxDp[i] = max(x, x·maxDp[i-1], x·minDp[i-1]); minDp[i] = min(same three). Answer = max over maxDp. O(n) time, O(1) with variables space.
- **Key trick:** When one state isn't enough, carry two.
