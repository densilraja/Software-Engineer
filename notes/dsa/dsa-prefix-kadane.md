# DSA: Prefix Sum & Kadane

> **Level:** Intermediate · A prefix sum array stores pre[i] = a[0] + ... + a[i-1], so the sum of any range [l, r] is pre[r+1] - pre[l]. Kadane's algorithm keeps the best sum of a subarray ending at each index.

## In one line

A prefix sum array stores pre[i] = a[0] + ... + a[i-1], so the sum of any range [l, r] is pre[r+1] - pre[l]. Kadane's algorithm keeps the best sum of a subarray ending at each index.

## Real-life analogy

A car's odometer. To know how far you drove between two towns you don't re-add every kilometre; you subtract the odometer reading at the first town from the reading at the second.

## Why it exists

- **Without it:** every range sum re-adds the elements (O(n) each), and the best subarray needs every pair of start and end: O(n²).
- **With it:** one O(n) pass builds the prefix array, then each range sum is O(1). Kadane finds the best subarray in a single O(n) pass.

## How it works

Each numbered step below matches one move in the animation above.

1. **input a[i]** → **running total** (`pre[0] = 0`): Start with an empty total. _(i = 0, pre = [0])_
2. **input a[i]** → **running total** (`+3, -2, +5`): Totals so far: 3, 1, 6. _(i = 3, pre = [0,3,1,6])_
3. **input a[i]** → **running total** (`-1, +4`): Totals 5 and 9: prefix array done. _(i = 5, pre = [0,3,1,6,5,9])_
4. **running total** → **range query** (`pre[4] - pre[1]`): Sum of a[1..3] = 5 - 3. _(l = 1, r = 3)_
5. **range query** → **answer** (`2`): -2 + 5 - 1 = 2, found in O(1). _(sum = 2)_

## Small example

Prefix sums for range queries, prefix sums plus a HashMap for 'count subarrays with sum k', and Kadane for 'best contiguous subarray'.

```java
public class Main {
    static int[] prefix(int[] a) {
        int[] pre = new int[a.length + 1];
        for (int i = 0; i < a.length; i++) pre[i + 1] = pre[i] + a[i];
        return pre;
    }

    static int kadane(int[] a) {
        int cur = a[0], best = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);   // extend or restart
            best = Math.max(best, cur);
        }
        return best;
    }

    public static void main(String[] args) {
        int[] a = {3, -2, 5, -1, 4};
        int[] pre = prefix(a);
        System.out.println(Arrays.toString(pre));
        System.out.println("sum[1..3] = " + (pre[4] - pre[1]));
        System.out.println("best = " + kadane(a));
    }
}
```

**Expected output:**

```text
[0, 3, 1, 6, 5, 9]
sum[1..3] = 2
best = 9
```

## Hands-on: more code and commands

### How to recognise this pattern

- Many range-sum queries on an array that doesn't change.
- Count or find subarrays whose sum equals k (negatives allowed).
- Equal number of 0s and 1s (turn 0 into -1, then look for sum 0).
- Maximum or minimum sum of a contiguous subarray.
- Sliding window fails because numbers can be negative.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Range Sum Query - Immutable](#lesson=dsa-prefix-kadane/range-sum-query) | Easy | Store pre[i+1] = pre[i] + nums[i]; answer pre[right+1] - pre[left]. |
| 2 | [Running Sum of 1D Array](#lesson=dsa-prefix-kadane/running-sum) | Easy | nums[i] += nums[i - 1] for i from 1, in place. |
| 3 | [Find Pivot Index](#lesson=dsa-prefix-kadane/find-pivot-index) | Easy | Compute total once. Walk with a left sum: right = total - left - nums[i]; if left == right return i; then left += nums[i]. |
| 4 | [Maximum Subarray](#lesson=dsa-prefix-kadane/maximum-subarray) | Medium | Kadane: cur = max(x, cur + x), best = max(best, cur). |
| 5 | [Maximum Product Subarray](#lesson=dsa-prefix-kadane/maximum-product-subarray) | Medium | Keep hi and lo (max and min product ending here). For each x: if x < 0 swap them; hi = max(x, hi·x), lo = min(x, lo·x). |
| 6 | [Subarray Sum Equals K](#lesson=dsa-prefix-kadane/subarray-sum-equals-k) | Medium | map of prefix sum → count, seeded {0:1}. For each x: sum += x; ans += map[sum - k]; map[sum]++. |
| 7 | [Contiguous Array](#lesson=dsa-prefix-kadane/contiguous-array) | Medium | Running balance (+1 for 1, -1 for 0). Store the first index of each balance, seeded {0: -1}. If seen before, length = i - first. |

## Real project use

Dashboards answer 'total sales between two dates' from cumulative totals instead of re-adding every row, image libraries use 2-D prefix sums (integral images) for fast blur and face detection, and trading tools use Kadane-style scans to find the best profit streak.

## Common mistakes

- Off-by-one: forgetting the extra leading 0 in the prefix array.
- Not seeding the HashMap with {0: 1} (or {0: -1} for lengths).
- Resetting Kadane's current sum to 0 when all numbers are negative (start from a[0] instead).
- Integer overflow on big sums: use long.

## Interview corner

<details><summary>Why does prefix sum + HashMap work with negatives when sliding window doesn't?</summary>
It doesn't depend on the sum growing as the window grows. It just asks: have I seen an earlier prefix equal to current - k?
</details>

<details><summary>What is the idea behind Kadane?</summary>
If the best subarray ending at i-1 has a negative sum, it can only hurt, so start fresh at i. Otherwise extend it.
</details>

## Quick revision

- **Range sum:** pre[r+1] - pre[l].
- **Subarray sum k:** count of earlier prefixes equal to pre - k.
- **Kadane:** cur = max(x, cur + x), best = max(best, cur).
- **Seed:** map.put(0, 1) for counts, map.put(0, -1) for lengths.
