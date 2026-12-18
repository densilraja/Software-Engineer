# Trapping Rain Water

> **Level:** Advanced · Given bar heights, compute how much rain water is trapped between them.

## In one line

Given bar heights, compute how much rain water is trapped between them.

## Real-life analogy

A row of buildings after rain. Water above each building is limited by the shorter of the tallest building to its left and to its right. Walk in from the lower side, because that side's limit is already known.

## Why it exists

- **Without it:** the brute force way is to for each bar, scan left and right for the tallest bars. That takes O(n²) time.
- **With it:** Two pointers with leftMax and rightMax; process the side with the smaller max, since its water level is decided. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **h[l] < h[r]?** → **l, leftMax** (`process left`): [4,2,0,3,2,5]: left is lower (4 < 5). _(l = 0, leftMax = 4, water = 0)_
2. **l, leftMax** → **water** (`i=1: 4 - 2 = 2`): Water at index 1 is limited by leftMax 4. _(l = 1, water = 2)_
3. **l, leftMax** → **water** (`i=2: 4 - 0 = 4`): Deeper here. _(l = 2, water = 6)_
4. **l, leftMax** → **water** (`i=3: 4 - 3 = 1`): Shallow. _(l = 3, water = 7)_
5. **l, leftMax** → **water** (`i=4: 4 - 2 = 2`): Last bar before the pointers meet. _(l = 4, water = 9)_
6. **water** (`total 9`): One pass, constant space.

## Small example

**Problem** (Hard · LeetCode 42): Given non-negative `height`, return total trapped water: sum over i of min(maxLeft[i], maxRight[i]) - height[i].

**Examples:**

- `[0,1,0,2,1,0,1,3,2,1,2,1]  →  6`

```java
public class Main {
    static int trap(int[] h) {
        int l = 0, r = h.length - 1, leftMax = 0, rightMax = 0, water = 0;
        while (l < r) {
            if (h[l] < h[r]) {
                leftMax = Math.max(leftMax, h[l]);
                water += leftMax - h[l];
                l++;
            } else {
                rightMax = Math.max(rightMax, h[r]);
                water += rightMax - h[r];
                r--;
            }
        }
        return water;
    }

    static int bruteForce(int[] h) {
        int water = 0;
        for (int i = 0; i < h.length; i++) {
            int lm = 0, rm = 0;
            for (int j = 0; j <= i; j++) lm = Math.max(lm, h[j]);
            for (int j = i; j < h.length; j++) rm = Math.max(rm, h[j]);
            water += Math.min(lm, rm) - h[i];
        }
        return water;
    }

    public static void main(String[] args) {
        int[] h = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
        System.out.println(trap(h) + " " + bruteForce(h));
        System.out.println(trap(new int[]{4, 2, 0, 3, 2, 5}));
    }
}
```

**Expected output:**

```text
6 6
9
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each bar, scan left and right for the tallest bars. | O(n²) | O(1) |
| Optimal | Two pointers with leftMax and rightMax; process the side with the smaller max, since its water level is decided. | O(n) | O(1) |

### Key trick

If leftMax < rightMax, the water at l depends only on leftMax (the right side is guaranteed to be at least as tall).

### Follow-ups interviewers ask

- 2D version (Trapping Rain Water II)? Min-heap from the boundary inwards.
- Monotonic stack solution also works in O(n).

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Using max instead of min of the two sides.
- Adding negative water when height > max (always update max first).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. A prefix/suffix max array version is O(n) space and easier to explain first.
</details>

<details><summary>Explain the prefix/suffix version.</summary>
Precompute maxLeft and maxRight arrays; water at i = min(maxLeft[i], maxRight[i]) - height[i]. Two pointers just avoids storing the arrays.
</details>

## Quick revision

- **Problem:** Given bar heights, compute how much rain water is trapped between them.
- **Brute force:** for each bar, scan left and right for the tallest bars. O(n²).
- **Optimal:** Two pointers with leftMax and rightMax; process the side with the smaller max, since its water level is decided. O(n) time, O(1) space.
- **Key trick:** If leftMax < rightMax, the water at l depends only on leftMax (the right side is guaranteed to be at least as tall).
