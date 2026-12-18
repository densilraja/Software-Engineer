# Valid Sudoku

> **Level:** Intermediate · Check whether a partially filled 9×9 Sudoku board breaks any rule.

## In one line

Check whether a partially filled 9×9 Sudoku board breaks any rule.

## Real-life analogy

A teacher checking a seating chart: no student twice in a row, a column, or a small group. Keep one attendance list per row, per column and per group, and shout if a name repeats.

## Why it exists

- **Without it:** the brute force way is to scan each row, each column and each box separately with a fresh set each time. That takes O(81 × 3) time and O(9) extra space.
- **With it:** One pass over the cells; record strings like "5 in row 0", "5 in col 3", "5 in box 0-1" in a single HashSet; a failed add means a repeat. That takes O(81) time and O(81) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **cell (r, c) = d** → **row sets** (`5 in row 0`): Record digit 5 for row 0. _(r = 0, c = 0, d = 5)_
2. **cell (r, c) = d** → **column sets** (`5 in col 0`): And for column 0.
3. **cell (r, c) = d** → **box sets** (`5 in box 0-0`): And for box (0, 0).
4. **cell (r, c) = d** → **box sets** (`8 at (2,2)? 8 already in box 0-0`): If we changed (0,0) to 8, the 8 at (2,2) would repeat in box 0-0. _(r = 2, c = 2, d = 8)_
5. **box sets** → **Answer** (`false`): Any failed add means the board is invalid.

## Small example

**Problem** (Medium · LeetCode 36): Determine if a 9×9 board is valid: each row, column and 3×3 box contains digits 1-9 without repetition. Empty cells are '.'. The board need not be solvable.

**Examples:**

- `A board with two 8s in the top-left box  →  false`

```java
public class Main {
    static boolean isValidSudoku(char[][] b) {
        Set<String> seen = new HashSet<>();
        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++) {
                char d = b[r][c];
                if (d == '.') continue;
                if (!seen.add(d + " in row " + r) || !seen.add(d + " in col " + c)
                        || !seen.add(d + " in box " + r / 3 + "-" + c / 3)) return false;
            }
        return true;
    }

    public static void main(String[] args) {
        String[] rows = {"53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1", "7...2...6", ".6....28.", "...419..5", "....8..79"};
        char[][] board = new char[9][];
        for (int i = 0; i < 9; i++) board[i] = rows[i].toCharArray();
        System.out.println(isValidSudoku(board));
        board[0][0] = '8';                       // now two 8s in the top-left box (and column 0)
        System.out.println(isValidSudoku(board));
    }
}
```

**Expected output:**

```text
true
false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | scan each row, each column and each box separately with a fresh set each time. | O(81 × 3) | O(9) |
| Optimal | One pass over the cells; record strings like "5 in row 0", "5 in col 3", "5 in box 0-1" in a single HashSet; a failed add means a repeat. | O(81) | O(81) |

### Key trick

Box index = (r / 3) * 3 + c / 3, or encode the box as "r/3-c/3".

### Follow-ups interviewers ask

- Solve the Sudoku? Backtracking with the same row/column/box sets (Sudoku Solver).
- N×N boards? Same logic with √N boxes.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Wrong box index arithmetic.
- Treating '.' as a digit.
- Thinking the board must be solvable.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(81) time and O(81) extra space. Both are constant for a fixed 9×9 board; the point is clean single-pass code.
</details>

<details><summary>How do you compute which 3×3 box a cell belongs to?</summary>
Row r and column c belong to box (r / 3, c / 3) using integer division, or index (r / 3) * 3 + c / 3.
</details>

## Quick revision

- **Problem:** Check whether a partially filled 9×9 Sudoku board breaks any rule.
- **Brute force:** scan each row, each column and each box separately with a fresh set each time. O(81 × 3).
- **Optimal:** One pass over the cells; record strings like "5 in row 0", "5 in col 3", "5 in box 0-1" in a single HashSet; a failed add means a repeat. O(81) time, O(81) space.
- **Key trick:** Box index = (r / 3) * 3 + c / 3, or encode the box as "r/3-c/3".
