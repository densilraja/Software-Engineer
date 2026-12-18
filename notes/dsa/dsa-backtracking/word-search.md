# Word Search

> **Level:** Intermediate · Check whether a word can be traced through adjacent cells of a grid.

## In one line

Check whether a word can be traced through adjacent cells of a grid.

## Real-life analogy

Tracing a word on a phone's swipe keyboard grid, where you can only slide to neighbouring keys and can't use a key twice.

## Why it exists

- **Without it:** the brute force way is to try all paths of length L from every cell without the early character check. That takes O(m · n · 4^L) time and O(L) extra space.
- **With it:** DFS(r, c, i): out of bounds or board[r][c] != word[i] → false. Mark the cell, recurse into 4 neighbours, restore. That takes O(m · n · 3^L) time and O(L) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **cell (r, c)** → **matches word[i]?** (`(0,0) A`): "ABCCED": i = 0 matches. _(i = 0, path = A)_
2. **mark #, try 4 neighbours** → **matches word[i]?** (`B, C`): Right, right. _(i = 2, path = ABC)_
3. **mark #, try 4 neighbours** → **matches word[i]?** (`down: C`): (1,2). _(i = 3, path = ABCC)_
4. **mark #, try 4 neighbours** → **matches word[i]?** (`down: E, left: D`): (2,2) then (2,1). _(i = 5, path = ABCCED)_
5. **matches word[i]?** → **found?** (`true`): "ABCB" fails because B would be reused.

## Small example

**Problem** (Medium · LeetCode 79 · Blind 75): Given an m × n `board` and `word`, return `true` if the word exists using horizontally or vertically adjacent cells, each at most once.

**Examples:**

- `board [[A,B,C,E],[S,F,C,S],[A,D,E,E]], "ABCCED"  →  true`
- `same board, "ABCB"                                 →  false`

```java
public class Main {
    static boolean exist(char[][] b, String w) {
        for (int r = 0; r < b.length; r++)
            for (int c = 0; c < b[0].length; c++)
                if (dfs(b, w, r, c, 0)) return true;
        return false;
    }
    static boolean dfs(char[][] b, String w, int r, int c, int i) {
        if (i == w.length()) return true;
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;
        char ch = b[r][c];
        b[r][c] = '#';
        boolean ok = dfs(b, w, r + 1, c, i + 1) || dfs(b, w, r - 1, c, i + 1)
                  || dfs(b, w, r, c + 1, i + 1) || dfs(b, w, r, c - 1, i + 1);
        b[r][c] = ch;
        return ok;
    }

    public static void main(String[] args) {
        char[][] b = {{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};
        System.out.println(exist(b, "ABCCED") + " " + exist(b, "SEE") + " " + exist(b, "ABCB"));
    }
}
```

**Expected output:**

```text
true true false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try all paths of length L from every cell without the early character check. | O(m · n · 4^L) | O(L) |
| Optimal | DFS(r, c, i): out of bounds or board[r][c] != word[i] → false. Mark the cell, recurse into 4 neighbours, restore. | O(m · n · 3^L) | O(L) |

### Key trick

Temporarily overwrite the cell with '#' instead of a separate visited array.

### Follow-ups interviewers ask

- Many words? Word Search II with a trie.
- Prune: if the board lacks enough of some letter, return false early.

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Not restoring the cell (breaks other paths).
- Reusing a cell in the same path.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n · 3^L) time and O(L) extra space.
</details>

<details><summary>Why 3^L and not 4^L?</summary>
After the first step you never go straight back to the cell you came from.
</details>

## Quick revision

- **Problem:** Check whether a word can be traced through adjacent cells of a grid.
- **Brute force:** try all paths of length L from every cell without the early character check. O(m · n · 4^L).
- **Optimal:** DFS(r, c, i): out of bounds or board[r][c] != word[i] → false. Mark the cell, recurse into 4 neighbours, restore. O(m · n · 3^L) time, O(L) space.
- **Key trick:** Temporarily overwrite the cell with '#' instead of a separate visited array.
