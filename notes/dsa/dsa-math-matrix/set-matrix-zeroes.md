# Set Matrix Zeroes

> **Level:** Intermediate · If a cell is 0, set its whole row and column to 0, in place.

## In one line

If a cell is 0, set its whole row and column to 0, in place.

## Real-life analogy

Instead of a separate notebook of which rows and columns to clear, you write tick marks in the margin row and margin column of the sheet itself.

## Why it exists

- **Without it:** the brute force way is to copy the matrix, or store zero rows and columns in two sets. That takes O(m · n) time and O(m + n) extra space.
- **With it:** Mark row[i][0] and row[0][j] when cell is 0 (track column 0 with a flag). Clear cells from (1,1) using the marks, then row 0, then column 0. That takes O(m · n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **scan cells** → **mark row 0 / col 0** (`0 at (1,1)`): [[1,1,1],[1,0,1],[1,1,1]]: mark m[1][0] and m[0][1]. _(marks = row 1, col 1)_
2. **mark row 0 / col 0** → **clear bottom-up** (`row 2`): Only column 1 is marked: [1,0,1].
3. **mark row 0 / col 0** → **clear bottom-up** (`row 1`): Row marked: [0,0,0].
4. **clear bottom-up** → **result** (`row 0 last`): [1,0,1]. Marks used before being overwritten.

## Small example

**Problem** (Medium · LeetCode 73 · Blind 75): Given an m × n `matrix`, if an element is 0, set its entire row and column to 0, using O(1) extra space.

**Examples:**

- `[[1,1,1],[1,0,1],[1,1,1]]       →  [[1,0,1],[0,0,0],[1,0,1]]`
- `[[0,1,2,0],[3,4,5,2],[1,3,1,5]] →  [[0,0,0,0],[0,4,5,0],[0,3,1,0]]`

```java
public class Main {
    static void setZeroes(int[][] m) {
        int R = m.length, C = m[0].length;
        boolean col0 = false;
        for (int r = 0; r < R; r++) {
            if (m[r][0] == 0) col0 = true;
            for (int c = 1; c < C; c++) if (m[r][c] == 0) { m[r][0] = 0; m[0][c] = 0; }
        }
        for (int r = R - 1; r >= 0; r--) {                     // bottom-up keeps row 0 marks until last
            for (int c = C - 1; c >= 1; c--) if (m[r][0] == 0 || m[0][c] == 0) m[r][c] = 0;
            if (col0) m[r][0] = 0;
        }
    }

    public static void main(String[] args) {
        int[][] a = {{1, 1, 1}, {1, 0, 1}, {1, 1, 1}};
        int[][] b = {{0, 1, 2, 0}, {3, 4, 5, 2}, {1, 3, 1, 5}};
        setZeroes(a); setZeroes(b);
        System.out.println(Arrays.deepToString(a));
        System.out.println(Arrays.deepToString(b));
    }
}
```

**Expected output:**

```text
[[1, 0, 1], [0, 0, 0], [1, 0, 1]]
[[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | copy the matrix, or store zero rows and columns in two sets. | O(m · n) | O(m + n) |
| Optimal | Mark row[i][0] and row[0][j] when cell is 0 (track column 0 with a flag). Clear cells from (1,1) using the marks, then row 0, then column 0. | O(m · n) | O(1) |

### Key trick

Process the marker row and column last so you don't erase the marks.

### Follow-ups interviewers ask

- Game of Life (LeetCode 289) also encodes old and new state in place.
- Sparse matrices? Store only zero positions.

## Real project use

Image editors rotate and transpose pixel matrices, BigInteger in Java does grade-school multiplication on digit arrays, RSA encryption relies on fast modular exponentiation, and game boards and spreadsheets are matrices walked in spiral or layer order.

## Common mistakes

- Clearing as you scan (zeros spread to everything).
- Clearing row 0 before using it as markers.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(1) extra space.
</details>

<details><summary>Why a separate flag for column 0?</summary>
matrix[0][0] can only mark one of row 0 or column 0, so the other needs its own variable.
</details>

## Quick revision

- **Problem:** If a cell is 0, set its whole row and column to 0, in place.
- **Brute force:** copy the matrix, or store zero rows and columns in two sets. O(m · n).
- **Optimal:** Mark row[i][0] and row[0][j] when cell is 0 (track column 0 with a flag). Clear cells from (1,1) using the marks, then row 0, then column 0. O(m · n) time, O(1) space.
- **Key trick:** Process the marker row and column last so you don't erase the marks.
