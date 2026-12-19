# Squares of a Sorted Array

> **Level:** Beginner · Return the squares of a sorted array (which can hold negatives) in sorted order.

## In one line

Return the squares of a sorted array (which can hold negatives) in sorted order.

## Real-life analogy

Temperatures sorted from -7 to 10 degrees. The biggest squares come from the two extremes, so you keep comparing the coldest and the hottest reading.

## Why it exists

- **Without it:** the brute force way is to square every value and sort. That takes O(n log n) time and O(n) extra space.
- **With it:** Two pointers at both ends; put the larger square at the back of the result and move that pointer. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **right end** → **result (filled from back)** (`10² = 100 > 16`): [-4,-1,0,3,10]: the right end wins. _(l = 0, r = 4, res = _,_,_,_,100)_
2. **left end** → **result (filled from back)** (`(-4)² = 16 > 9`): Now the left end wins. _(l = 0, r = 3, res = _,_,_,16,100)_
3. **right end** → **result (filled from back)** (`3² = 9 > 1`): Right again. _(l = 1, r = 3, res = _,_,9,16,100)_
4. **left end** → **result (filled from back)** (`(-1)² = 1 > 0`): Left. _(l = 1, r = 2, res = _,1,9,16,100)_
5. **result (filled from back)** → **Result** (`[0,1,9,16,100]`): The last slot gets 0.

## Small example

**Problem** (Easy · LeetCode 977): Given `nums` sorted in non-decreasing order, return an array of the squares of each number, also sorted.

**Examples:**

- `[-4,-1,0,3,10]  →  [0,1,9,16,100]`
- `[-7,-3,2,3,11]  →  [4,9,9,49,121]`

```java
public class Main {
    static int[] sortedSquares(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        int l = 0, r = n - 1;
        for (int w = n - 1; w >= 0; w--) {
            int left = nums[l] * nums[l], right = nums[r] * nums[r];
            if (left > right) { res[w] = left; l++; }
            else { res[w] = right; r--; }
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(sortedSquares(new int[]{-4, -1, 0, 3, 10})));
        System.out.println(Arrays.toString(sortedSquares(new int[]{-7, -3, 2, 3, 11})));
    }
}
```

**Expected output:**

```text
[0, 1, 9, 16, 100]
[4, 9, 9, 49, 121]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | square every value and sort. | O(n log n) | O(n) |
| Optimal | Two pointers at both ends; put the larger square at the back of the result and move that pointer. | O(n) | O(n) |

### Key trick

After squaring, the array looks like a valley: largest at the ends, smallest in the middle.

### Follow-ups interviewers ask

- Return the squares in descending order? Fill the result from the front instead.
- Sorted array of values after applying a quadratic f(x) = ax² + bx + c (LeetCode 360): same two-pointer idea.

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Filling from the front and getting the smallest values wrong.
- Comparing raw values instead of absolute values or squares.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space. The output array itself is the only extra space.
</details>

<details><summary>Why does the largest square sit at an end?</summary>
The array is sorted, so the largest absolute value is either the most negative (left) or the most positive (right) number.
</details>

## Quick revision

- **Problem:** Return the squares of a sorted array (which can hold negatives) in sorted order.
- **Brute force:** square every value and sort. O(n log n).
- **Optimal:** Two pointers at both ends; put the larger square at the back of the result and move that pointer. O(n) time, O(n) space.
- **Key trick:** After squaring, the array looks like a valley: largest at the ends, smallest in the middle.
