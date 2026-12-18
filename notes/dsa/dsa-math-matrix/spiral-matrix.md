# Spiral Matrix

> **Level:** Intermediate · Return all elements of a matrix in spiral order.

## In one line

Return all elements of a matrix in spiral order.

## Real-life analogy

Peeling an onion layer by layer: go right along the top, down the right side, left along the bottom, up the left side, then repeat inside.

## Why it exists

- **Without it:** the brute force way is to simulate with a direction array and a visited matrix. That takes O(m · n) time and O(m · n) extra space.
- **With it:** top, bottom, left, right boundaries; after each side, move that boundary inwards; check top <= bottom and left <= right before the bottom and left passes. That takes O(m · n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **top row →** → **right col ↓** (`1 2 3 4`): 3 × 4 matrix. top = 1. _(out = 1,2,3,4)_
2. **right col ↓** → **bottom row ←** (`8 12`): right = 2. _(out = ...,8,12)_
3. **bottom row ←** → **left col ↑** (`11 10 9`): bottom = 1. _(out = ...,11,10,9)_
4. **left col ↑** → **top row →** (`5`): left = 1. _(out = ...,5)_
5. **top row →** → **right col ↓** (`6 7`): Inner row; the checks stop a second pass over it. _(out = 1,2,3,4,8,12,11,10,9,5,6,7)_

## Small example

**Problem** (Medium · LeetCode 54 · Blind 75): Given an m × n `matrix`, return its elements in clockwise spiral order.

**Examples:**

- `[[1,2,3],[4,5,6],[7,8,9]]          →  [1,2,3,6,9,8,7,4,5]`
- `[[1,2,3,4],[5,6,7,8],[9,10,11,12]] →  [1,2,3,4,8,12,11,10,9,5,6,7]`

```java
public class Main {
    static List<Integer> spiralOrder(int[][] m) {
        List<Integer> res = new ArrayList<>();
        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) res.add(m[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) res.add(m[r][right]);
            right--;
            if (top <= bottom) { for (int c = right; c >= left; c--) res.add(m[bottom][c]); bottom--; }
            if (left <= right) { for (int r = bottom; r >= top; r--) res.add(m[r][left]); left++; }
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(spiralOrder(new int[][]{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}));
        System.out.println(spiralOrder(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}));
    }
}
```

**Expected output:**

```text
[1, 2, 3, 6, 9, 8, 7, 4, 5]
[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | simulate with a direction array and a visited matrix. | O(m · n) | O(m · n) |
| Optimal | top, bottom, left, right boundaries; after each side, move that boundary inwards; check top <= bottom and left <= right before the bottom and left passes. | O(m · n) | O(1) |

### Key trick

The two extra checks stop a single remaining row or column being read twice.

### Follow-ups interviewers ask

- Spiral Matrix II (LeetCode 59): fill 1..n² in spiral order.
- Diagonal traverse (LeetCode 498).

## Real project use

Image editors rotate and transpose pixel matrices, BigInteger in Java does grade-school multiplication on digit arrays, RSA encryption relies on fast modular exponentiation, and game boards and spreadsheets are matrices walked in spiral or layer order.

## Common mistakes

- Duplicating the middle row or column on non-square matrices.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(1) extra space.
</details>

<details><summary>When do the extra checks matter?</summary>
On a 3 × 4 matrix the last layer is a single row; without the check you'd walk it back again.
</details>

## Quick revision

- **Problem:** Return all elements of a matrix in spiral order.
- **Brute force:** simulate with a direction array and a visited matrix. O(m · n).
- **Optimal:** top, bottom, left, right boundaries; after each side, move that boundary inwards; check top <= bottom and left <= right before the bottom and left passes. O(m · n) time, O(1) space.
- **Key trick:** The two extra checks stop a single remaining row or column being read twice.
