# Two Sum II (Sorted Input)

> **Level:** Intermediate · In a sorted array, find the 1-based indices of two numbers that add up to the target, using O(1) extra space.

## In one line

In a sorted array, find the 1-based indices of two numbers that add up to the target, using O(1) extra space.

## Real-life analogy

Balancing a see-saw with weights sorted by size: if it tips too heavy, swap the heavy side for the next lighter weight; too light, swap the light side for the next heavier one.

## Why it exists

- **Without it:** the brute force way is to try every pair. That takes O(n²) time.
- **With it:** Start l at 0 and r at the end; if the sum is too small move l right, if too big move r left. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **l** → **sum vs 9** (`1 + 11 = 12`): [1,3,4,5,7,10,11]: too big. _(l = 0, r = 6, sum = 12)_
2. **sum vs 9** → **r** (`r--`): Drop 11. _(r = 5)_
3. **l** → **sum vs 9** (`1 + 10 = 11`): Still too big. _(sum = 11)_
4. **sum vs 9** → **r** (`r--`): Drop 10. _(r = 4)_
5. **l** → **sum vs 9** (`1 + 7 = 8`): Too small now. _(sum = 8)_
6. **sum vs 9** → **l** (`l++`): Drop 1. _(l = 1)_
7. **l** → **sum vs 9** (`3 + 7 = 10 → r--, 3 + 5 = 8 → l++`): Keep narrowing. _(l = 2, r = 3)_
8. **sum vs 9** → **Answer** (`4 + 5 = 9 → [3, 4]`): Found (1-based).

## Small example

**Problem** (Medium · LeetCode 167): Given 1-indexed sorted `numbers` and `target`, return `[i, j]` (1-based) with numbers[i] + numbers[j] == target. Use constant extra space.

**Examples:**

- `numbers = [2, 7, 11, 15], target = 9  →  [1, 2]`

```java
public class Main {
    static int[] twoSum(int[] numbers, int target) {
        int l = 0, r = numbers.length - 1;
        while (l < r) {
            int sum = numbers[l] + numbers[r];
            if (sum == target) return new int[]{l + 1, r + 1};
            if (sum < target) l++; else r--;
        }
        return new int[0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));
        System.out.println(Arrays.toString(twoSum(new int[]{1, 3, 4, 5, 7, 10, 11}, 9)));
    }
}
```

**Expected output:**

```text
[1, 2]
[3, 4]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every pair. | O(n²) | O(1) |
| Optimal | Start l at 0 and r at the end; if the sum is too small move l right, if too big move r left. | O(n) | O(1) |

### Key trick

Sorted order lets each comparison eliminate one element for good.

### Follow-ups interviewers ask

- Count all pairs? Handle runs of equal values when a match is found.
- Closest sum to target? Track the best difference.

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Returning 0-based indices.
- Using a HashMap, which breaks the O(1) space requirement.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why not binary search for each element?</summary>
That's O(n log n). Two pointers is O(n).
</details>

## Quick revision

- **Problem:** In a sorted array, find the 1-based indices of two numbers that add up to the target, using O(1) extra space.
- **Brute force:** try every pair. O(n²).
- **Optimal:** Start l at 0 and r at the end; if the sum is too small move l right, if too big move r left. O(n) time, O(1) space.
- **Key trick:** Sorted order lets each comparison eliminate one element for good.
