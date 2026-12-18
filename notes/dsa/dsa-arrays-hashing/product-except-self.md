# Product of Array Except Self

> **Level:** Intermediate · For each index, return the product of all other elements, without using division.

## In one line

For each index, return the product of all other elements, without using division.

## Real-life analogy

A row of people each holding a number. Ask each person: "what's the product of everyone to your left?" in one walk, then "everyone to your right?" walking back. Multiply the two answers.

## Why it exists

- **Without it:** the brute force way is to multiply all other elements for every index. That takes O(n²) time.
- **With it:** First pass stores the product of everything to the left in answer[i]; second pass multiplies in a running product of everything to the right. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **nums = [1, 2, 3, 4]** → **left pass** (`ans = [1, 1, 2, 6]`): Each slot holds the product of everything before it. _(ans = [1,1,2,6])_
2. **left pass** → **right pass** (`i = 3, right = 1`): Walk back. Index 3 has nothing on its right: 6 × 1 = 6. _(i = 3, right = 1, ans[3] = 6)_
3. **right pass** → **right pass** (`i = 2, right = 4`): Index 2: 2 × 4 = 8. _(i = 2, right = 4, ans[2] = 8)_
4. **right pass** (`i = 1 → 12, i = 0 → 24`): right grows to 12 then 24. _(right = 24)_
5. **right pass** → **Answer** (`[24, 12, 8, 6]`): Two passes, no division.

## Small example

**Problem** (Medium · LeetCode 238 · Blind 75): Given `nums`, return `answer` where `answer[i]` is the product of all elements except `nums[i]`, in O(n) without division.

**Examples:**

- `[1, 2, 3, 4]       →  [24, 12, 8, 6]`
- `[-1, 1, 0, -3, 3]  →  [0, 0, 9, 0, 0]`

```java
public class Main {
    static int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] ans = new int[n];
        ans[0] = 1;
        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];   // left products
        int right = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] *= right;                                            // times right products
            right *= nums[i];
        }
        return ans;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(productExceptSelf(new int[]{1, 2, 3, 4})));
        System.out.println(Arrays.toString(productExceptSelf(new int[]{-1, 1, 0, -3, 3})));
    }
}
```

**Expected output:**

```text
[24, 12, 8, 6]
[0, 0, 9, 0, 0]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | multiply all other elements for every index. | O(n²) | O(1) |
| Optimal | First pass stores the product of everything to the left in answer[i]; second pass multiplies in a running product of everything to the right. | O(n) | O(1) |

### Key trick

answer[i] = (product of left side) × (product of right side). Build the left products in the output array, then sweep right to left with one variable.

### Follow-ups interviewers ask

- Why not divide total by nums[i]? Zeros break it, and the problem forbids division.
- Range products for many queries? Prefix products, with care for zeros.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Using division (fails on zeros).
- Off-by-one: the left product for index 0 is 1, not nums[0].

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. The output array doesn't count as extra space.
</details>

<details><summary>How do zeros behave?</summary>
Prefix and suffix products handle them naturally: any index with a zero on either side gets 0, and the index of a single zero gets the product of the rest.
</details>

## Quick revision

- **Problem:** For each index, return the product of all other elements, without using division.
- **Brute force:** multiply all other elements for every index. O(n²).
- **Optimal:** First pass stores the product of everything to the left in answer[i]; second pass multiplies in a running product of everything to the right. O(n) time, O(1) space.
- **Key trick:** answer[i] = (product of left side) × (product of right side). Build the left products in the output array, then sweep right to left with one variable.
