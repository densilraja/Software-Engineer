# Range Sum Query - Immutable

> **Level:** Beginner · Answer many 'sum from left to right' queries on a fixed array quickly.

## In one line

Answer many 'sum from left to right' queries on a fixed array quickly.

## Real-life analogy

A cricket scoreboard that shows the total after every over. To get runs scored between over 5 and over 10, subtract the two totals.

## Why it exists

- **Without it:** the brute force way is to loop from left to right on every query. That takes O(n) per query time and O(1) extra space.
- **With it:** Store pre[i+1] = pre[i] + nums[i]; answer pre[right+1] - pre[left]. That takes O(n) build, O(1) query time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **build prefix** → **pre array** (`[0,-2,-2,1,-4,-2,-3]`): One pass over [-2,0,3,-5,2,-1]. _(pre = [0,-2,-2,1,-4,-2,-3])_
2. **pre array** → **query** (`(0,2): pre[3] - pre[0]`): 1 - 0 = 1. _(query = (0,2), result = 1)_
3. **pre array** → **query** (`(2,5): pre[6] - pre[2]`): -3 - (-2) = -1. _(query = (2,5), result = -1)_
4. **pre array** → **query** (`(0,5): pre[6] - pre[0]`): -3 - 0 = -3. _(query = (0,5), result = -3)_
5. **query** → **answers** (`1 -1 -3`): Every query is O(1).

## Small example

**Problem** (Easy · LeetCode 303): Design `NumArray(int[] nums)` with `sumRange(left, right)` returning the sum of nums[left..right] inclusive. There will be many calls.

**Examples:**

- `nums = [-2,0,3,-5,2,-1]`
- `sumRange(0,2) → 1, sumRange(2,5) → -1, sumRange(0,5) → -3`

```java
public class Main {
    static class NumArray {
        private final int[] pre;
        NumArray(int[] nums) {
            pre = new int[nums.length + 1];
            for (int i = 0; i < nums.length; i++) pre[i + 1] = pre[i] + nums[i];
        }
        int sumRange(int left, int right) { return pre[right + 1] - pre[left]; }
    }

    public static void main(String[] args) {
        NumArray na = new NumArray(new int[]{-2, 0, 3, -5, 2, -1});
        System.out.println(na.sumRange(0, 2) + " " + na.sumRange(2, 5) + " " + na.sumRange(0, 5));
    }
}
```

**Expected output:**

```text
1 -1 -3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | loop from left to right on every query. | O(n) per query | O(1) |
| Optimal | Store pre[i+1] = pre[i] + nums[i]; answer pre[right+1] - pre[left]. | O(n) build, O(1) query | O(n) |

### Key trick

Pay O(n) once so every query is a subtraction.

### Follow-ups interviewers ask

- Array changes too (LeetCode 307)? Use a Fenwick tree or segment tree for O(log n) update and query.
- 2-D matrix (LeetCode 304)? pre[r][c] with inclusion-exclusion.

## Real project use

Dashboards answer 'total sales between two dates' from cumulative totals instead of re-adding every row, image libraries use 2-D prefix sums (integral images) for fast blur and face detection, and trading tools use Kadane-style scans to find the best profit streak.

## Common mistakes

- Using pre[right] - pre[left - 1] without handling left = 0.
- Rebuilding the prefix array on every query.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) build, O(1) query time and O(n) extra space.
</details>

<details><summary>Why the extra 0 at the start?</summary>
It makes pre[left] valid for left = 0, so there is no special case.
</details>

## Quick revision

- **Problem:** Answer many 'sum from left to right' queries on a fixed array quickly.
- **Brute force:** loop from left to right on every query. O(n) per query.
- **Optimal:** Store pre[i+1] = pre[i] + nums[i]; answer pre[right+1] - pre[left]. O(n) build, O(1) query time, O(n) space.
- **Key trick:** Pay O(n) once so every query is a subtraction.
