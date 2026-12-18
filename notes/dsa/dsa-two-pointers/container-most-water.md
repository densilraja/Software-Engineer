# Container With Most Water

> **Level:** Intermediate · Pick two vertical lines that, with the x-axis, hold the most water.

## In one line

Pick two vertical lines that, with the x-axis, hold the most water.

## Real-life analogy

Holding a tarpaulin between two poles of different heights to catch rain. Water spills over the shorter pole, so to catch more you must replace the shorter pole, never the taller one.

## Why it exists

- **Without it:** the brute force way is to compute the area for every pair. That takes O(n²) time.
- **With it:** Start with the widest pair; record the area, then move the pointer at the shorter line inwards. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **l** → **area = width × min height** (`8 × min(1,7) = 8`): Widest pair first. _(l = 0, r = 8, best = 8)_
2. **l** (`1 < 7 → l++`): Left wall is shorter: move it. _(l = 1)_
3. **l** → **area = width × min height** (`7 × min(8,7) = 49`): A much better area. _(best = 49)_
4. **r** (`7 < 8 → r--`): Right wall is shorter now. _(r = 7)_
5. **area = width × min height** → **best** (`no larger area later`): Every later pair is narrower and can't beat 49. _(best = 49)_

## Small example

**Problem** (Medium · LeetCode 11 · Blind 75): Given `height`, find i < j maximizing (j - i) × min(height[i], height[j]).

**Examples:**

- `[1, 8, 6, 2, 5, 4, 8, 3, 7]  →  49   (lines at 1 and 8: width 7 × height 7)`

```java
public class Main {
    static int maxArea(int[] h) {
        int l = 0, r = h.length - 1, best = 0;
        while (l < r) {
            best = Math.max(best, (r - l) * Math.min(h[l], h[r]));
            if (h[l] < h[r]) l++; else r--;
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7}));
        System.out.println(maxArea(new int[]{1, 1}));
    }
}
```

**Expected output:**

```text
49
1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | compute the area for every pair. | O(n²) | O(1) |
| Optimal | Start with the widest pair; record the area, then move the pointer at the shorter line inwards. | O(n) | O(1) |

### Key trick

Moving the taller line can never help: width shrinks and height is still capped by the shorter line.

### Follow-ups interviewers ask

- Trapping Rain Water is different: it sums water over every bar, not one container.

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Moving the taller line.
- Using max instead of min for the height.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Prove moving the shorter side is safe.</summary>
Any container that keeps the shorter line and a closer partner has smaller width and height at most that shorter line, so it can't beat the current area. That line is done.
</details>

## Quick revision

- **Problem:** Pick two vertical lines that, with the x-axis, hold the most water.
- **Brute force:** compute the area for every pair. O(n²).
- **Optimal:** Start with the widest pair; record the area, then move the pointer at the shorter line inwards. O(n) time, O(1) space.
- **Key trick:** Moving the taller line can never help: width shrinks and height is still capped by the shorter line.
