# Find Pivot Index

> **Level:** Beginner · Find the leftmost index where the sum on its left equals the sum on its right.

## In one line

Find the leftmost index where the sum on its left equals the sum on its right.

## Real-life analogy

A see-saw with weights at each position. The pivot is where the weight on the left side balances the weight on the right side.

## Why it exists

- **Without it:** the brute force way is to for each index, sum the left and right parts again. That takes O(n²) time and O(1) extra space.
- **With it:** Compute total once. Walk with a left sum: right = total - left - nums[i]; if left == right return i; then left += nums[i]. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **index i** → **left == total - left - nums[i] ?** (`i = 0: 0 vs 27`): [1,7,3,6,5,6]: not balanced. _(i = 0, left = 0, right = 27)_
2. **index i** → **left == total - left - nums[i] ?** (`i = 1: 1 vs 20`): Still not. _(i = 1, left = 1, right = 20)_
3. **index i** → **left == total - left - nums[i] ?** (`i = 2: 8 vs 17`): Closer. _(i = 2, left = 8, right = 17)_
4. **index i** → **left == total - left - nums[i] ?** (`i = 3: 11 vs 11`): Balanced. _(i = 3, left = 11, right = 11)_
5. **left == total - left - nums[i] ?** → **Answer** (`3`): Index 3 is the pivot.

## Small example

**Problem** (Easy · LeetCode 724): Given `nums`, return the leftmost index i where the sum of elements strictly left of i equals the sum strictly right of i, or -1.

**Examples:**

- `[1,7,3,6,5,6]  →  3   (1+7+3 = 11 = 5+6)`
- `[1,2,3]        →  -1`
- `[2,1,-1]       →  0   (left sum 0 = 1 + -1)`

```java
public class Main {
    static int pivotIndex(int[] nums) {
        int total = 0;
        for (int x : nums) total += x;
        int left = 0;
        for (int i = 0; i < nums.length; i++) {
            if (left == total - left - nums[i]) return i;
            left += nums[i];
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(pivotIndex(new int[]{1, 7, 3, 6, 5, 6}));
        System.out.println(pivotIndex(new int[]{1, 2, 3}));
        System.out.println(pivotIndex(new int[]{2, 1, -1}));
    }
}
```

**Expected output:**

```text
3
-1
0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each index, sum the left and right parts again. | O(n²) | O(1) |
| Optimal | Compute total once. Walk with a left sum: right = total - left - nums[i]; if left == right return i; then left += nums[i]. | O(n) | O(1) |

### Key trick

You never need a right-sum array: the right side is total minus everything you have seen.

### Follow-ups interviewers ask

- Equal-sum split into two parts (no pivot element)? Look for left == total / 2.
- Same problem as LeetCode 1991 (Find the Middle Index).

## Real project use

Dashboards answer 'total sales between two dates' from cumulative totals instead of re-adding every row, image libraries use 2-D prefix sums (integral images) for fast blur and face detection, and trading tools use Kadane-style scans to find the best profit streak.

## Common mistakes

- Adding nums[i] to the left sum before comparing.
- Assuming values are positive; negatives are allowed and the formula still works.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why does index 0 work for [2,1,-1]?</summary>
Left of index 0 is empty (sum 0) and the right side sums to 1 + (-1) = 0.
</details>

## Quick revision

- **Problem:** Find the leftmost index where the sum on its left equals the sum on its right.
- **Brute force:** for each index, sum the left and right parts again. O(n²).
- **Optimal:** Compute total once. Walk with a left sum: right = total - left - nums[i]; if left == right return i; then left += nums[i]. O(n) time, O(1) space.
- **Key trick:** You never need a right-sum array: the right side is total minus everything you have seen.
