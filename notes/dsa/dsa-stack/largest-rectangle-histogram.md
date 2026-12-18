# Largest Rectangle in Histogram

> **Level:** Advanced · Find the largest rectangle that fits inside a histogram.

## In one line

Find the largest rectangle that fits inside a histogram.

## Real-life analogy

Laying a wooden plank across buildings of different heights. A plank at height h can stretch left and right until it meets a building shorter than h.

## Why it exists

- **Without it:** the brute force way is to for every bar, expand left and right while bars are at least as tall. That takes O(n²) time and O(1) extra space.
- **With it:** Stack of indices with increasing heights. When a shorter bar arrives, pop: height = h[pop], width = i - newTop - 1. Add a 0 sentinel at the end. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **bar i** → **pop: height × width** (`1 pops 2`): Height 2, width 1: area 2. _(i = 1, stack = [1], best = 2)_
2. **bar i** → **stack (increasing)** (`push 5, 6`): Increasing, so they wait. _(i = 3, stack = [1,5,6])_
3. **bar i** → **pop: height × width** (`2 pops 6`): Height 6, width 4 - 2 - 1 = 1: area 6. _(i = 4, best = 6)_
4. **bar i** → **pop: height × width** (`2 pops 5`): Height 5, width 4 - 1 - 1 = 2: area 10. _(stack = [1,2], best = 10)_
5. **bar i** → **pop: height × width** (`sentinel 0`): Pops 3 (area 3), 2 (area 8), 1 (area 6). _(i = 6, stack = [])_
6. **pop: height × width** → **best area** (`10`): Bars 5 and 6 at height 5.

## Small example

**Problem** (Hard · LeetCode 84): Given bar `heights` (width 1 each), return the area of the largest rectangle.

**Examples:**

- `[2,1,5,6,2,3]  →  10 (bars 5 and 6, height 5)`
- `[2,4]          →  4`

```java
public class Main {
    static int largestRectangleArea(int[] h) {
        Deque<Integer> st = new ArrayDeque<>();
        int best = 0;
        for (int i = 0; i <= h.length; i++) {
            int cur = i == h.length ? 0 : h[i];                // sentinel 0 at the end
            while (!st.isEmpty() && h[st.peek()] > cur) {
                int height = h[st.pop()];
                int width = st.isEmpty() ? i : i - st.peek() - 1;
                best = Math.max(best, height * width);
            }
            st.push(i);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}));
        System.out.println(largestRectangleArea(new int[]{2, 4}));
    }
}
```

**Expected output:**

```text
10
4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for every bar, expand left and right while bars are at least as tall. | O(n²) | O(1) |
| Optimal | Stack of indices with increasing heights. When a shorter bar arrives, pop: height = h[pop], width = i - newTop - 1. Add a 0 sentinel at the end. | O(n) | O(n) |

### Key trick

When a bar is popped, you know both its nearest smaller bar on the right (i) and on the left (new top).

### Follow-ups interviewers ask

- Maximal Rectangle in a binary matrix (LeetCode 85)? Build heights row by row and reuse this.
- Divide and conquer with the minimum bar is O(n log n) on average.

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Forgetting the final sentinel, so bars left on the stack are never measured.
- Wrong width when the stack becomes empty (width = i).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>Why an increasing stack?</summary>
Each bar waits until it meets a shorter bar; that shorter bar is the right edge of every rectangle using the popped height.
</details>

## Quick revision

- **Problem:** Find the largest rectangle that fits inside a histogram.
- **Brute force:** for every bar, expand left and right while bars are at least as tall. O(n²).
- **Optimal:** Stack of indices with increasing heights. When a shorter bar arrives, pop: height = h[pop], width = i - newTop - 1. Add a 0 sentinel at the end. O(n) time, O(n) space.
- **Key trick:** When a bar is popped, you know both its nearest smaller bar on the right (i) and on the left (new top).
