# N-Queens

> **Level:** Advanced · Place n queens on an n × n board so none attack each other, listing every solution.

## In one line

Place n queens on an n × n board so none attack each other, listing every solution.

## Real-life analogy

Seating n guests who all dislike each other at a square table grid so no two share a row, column or diagonal.

## Why it exists

- **Without it:** the brute force way is to try every placement of n queens on n² squares. That takes O(C(n², n)) time and O(n²) extra space.
- **With it:** Place one queen per row. Track used columns, r - c diagonals and r + c anti-diagonals in boolean arrays; skip attacked columns. That takes O(n!) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **row r** → **try column c** (`r0: c0`): n = 4: try the top-left corner. _(queens = (0,0))_
2. **try column c** → **attacked?** (`r1: c2`): c0 and c1 are attacked. _(queens = (0,0)(1,2))_
3. **attacked?** → **row r** (`r2: all attacked`): Dead end: backtrack to r1, try c3.
4. **row r** → **try column c** (`(0,0)(1,3)(2,1)`): Then row 3 is fully attacked: backtrack to r0.
5. **row r** → **try column c** (`r0: c1`): (0,1)(1,3)(2,0)(3,2) works. _(queens = (0,1)(1,3)(2,0)(3,2), found = 1)_
6. **try column c** → **solutions** (`2 solutions`): The second is its mirror. _(found = 2)_

## Small example

**Problem** (Hard · LeetCode 51): Return all distinct boards with n non-attacking queens ('Q' and '.').

**Examples:**

- `n = 4  →  [[.Q..,...Q,Q...,..Q.],[..Q.,Q...,...Q,.Q..]]`
- `n = 1  →  [[Q]]`

```java
public class Main {
    static List<List<String>> solveNQueens(int n) {
        List<List<String>> out = new ArrayList<>();
        char[][] b = new char[n][n];
        for (char[] row : b) Arrays.fill(row, '.');
        go(0, n, b, new boolean[n], new boolean[2 * n], new boolean[2 * n], out);
        return out;
    }
    static void go(int r, int n, char[][] b, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> out) {
        if (r == n) {
            List<String> board = new ArrayList<>();
            for (char[] row : b) board.add(new String(row));
            out.add(board);
            return;
        }
        for (int c = 0; c < n; c++) {
            if (col[c] || d1[r - c + n] || d2[r + c]) continue;
            col[c] = d1[r - c + n] = d2[r + c] = true; b[r][c] = 'Q';
            go(r + 1, n, b, col, d1, d2, out);
            col[c] = d1[r - c + n] = d2[r + c] = false; b[r][c] = '.';
        }
    }

    public static void main(String[] args) {
        System.out.println(solveNQueens(4));
        System.out.println(solveNQueens(1) + " " + solveNQueens(8).size());
    }
}
```

**Expected output:**

```text
[[.Q.., ...Q, Q..., ..Q.], [..Q., Q..., ...Q, .Q..]]
[[Q]] 92
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every placement of n queens on n² squares. | O(C(n², n)) | O(n²) |
| Optimal | Place one queen per row. Track used columns, r - c diagonals and r + c anti-diagonals in boolean arrays; skip attacked columns. | O(n!) | O(n) |

### Key trick

Cells on one diagonal share r - c; on the other they share r + c.

### Follow-ups interviewers ask

- Count only (LeetCode 52)? Same recursion, count instead of building boards.
- Bitmask version for speed.

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Checking attacks by scanning the board (slow).
- Negative index for r - c (add n - 1).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n!) time and O(n) extra space.
</details>

<details><summary>Why one queen per row?</summary>
Two queens in a row attack each other, so each row has exactly one; that removes a whole dimension of choices.
</details>

## Quick revision

- **Problem:** Place n queens on an n × n board so none attack each other, listing every solution.
- **Brute force:** try every placement of n queens on n² squares. O(C(n², n)).
- **Optimal:** Place one queen per row. Track used columns, r - c diagonals and r + c anti-diagonals in boolean arrays; skip attacked columns. O(n!) time, O(n) space.
- **Key trick:** Cells on one diagonal share r - c; on the other they share r + c.
