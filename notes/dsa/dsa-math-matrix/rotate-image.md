# Rotate Image

> **Level:** Intermediate · Rotate an n × n matrix 90 degrees clockwise in place.

## In one line

Rotate an n × n matrix 90 degrees clockwise in place.

## Real-life analogy

Flipping a photo along its diagonal and then mirroring it gives the same result as turning it a quarter turn.

## Why it exists

- **Without it:** the brute force way is to copy into a new matrix: new[j][n-1-i] = old[i][j]. That takes O(n²) time and O(n²) extra space.
- **With it:** Transpose in place, then reverse each row. That takes O(n²) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **matrix** → **transpose** (`swap (0,1)↔(1,0) ...`): Swap across the main diagonal. _(m = [[1,4,7],[2,5,8],[3,6,9]])_
2. **transpose** → **reverse rows** (`[1,4,7] → [7,4,1]`): Then every row. _(m = [[7,4,1],[8,5,2],[9,6,3]])_
3. **reverse rows** → **rotated** (`done`): In place.

## Small example

**Problem** (Medium · LeetCode 48 · Blind 75): Rotate the square `matrix` 90° clockwise without allocating another matrix.

**Examples:**

- `[[1,2,3],[4,5,6],[7,8,9]]  →  [[7,4,1],[8,5,2],[9,6,3]]`

```java
public class Main {
    static void rotate(int[][] m) {
        int n = m.length;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }
        for (int[] row : m)
            for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; }
    }

    public static void main(String[] args) {
        int[][] a = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        int[][] b = {{5, 1, 9, 11}, {2, 4, 8, 10}, {13, 3, 6, 7}, {15, 14, 12, 16}};
        rotate(a); rotate(b);
        System.out.println(Arrays.deepToString(a));
        System.out.println(Arrays.deepToString(b));
    }
}
```

**Expected output:**

```text
[[7, 4, 1], [8, 5, 2], [9, 6, 3]]
[[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | copy into a new matrix: new[j][n-1-i] = old[i][j]. | O(n²) | O(n²) |
| Optimal | Transpose in place, then reverse each row. | O(n²) | O(1) |

### Key trick

Two easy in-place steps make one hard one.

### Follow-ups interviewers ask

- Counter-clockwise? Transpose then reverse each column (or reverse rows first).
- Rotate 180°? Reverse rows and reverse each row.

## Real project use

Image editors rotate and transpose pixel matrices, BigInteger in Java does grade-school multiplication on digit arrays, RSA encryption relies on fast modular exponentiation, and game boards and spreadsheets are matrices walked in spiral or layer order.

## Common mistakes

- Transposing the whole matrix twice (loop j from i + 1, not 0).
- Reversing columns instead of rows.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n²) time and O(1) extra space. Or rotate four cells at a time layer by layer.
</details>

<details><summary>Why j from i + 1?</summary>
Otherwise every pair is swapped twice and the matrix ends up unchanged.
</details>

## Quick revision

- **Problem:** Rotate an n × n matrix 90 degrees clockwise in place.
- **Brute force:** copy into a new matrix: new[j][n-1-i] = old[i][j]. O(n²).
- **Optimal:** Transpose in place, then reverse each row. O(n²) time, O(1) space.
- **Key trick:** Two easy in-place steps make one hard one.
