# Design Tic Tac Toe

> **Level:** Intermediate · Design an n × n Tic Tac Toe game: players, board, turns, move validation, an O(1) win check and extensions like undo and bots.

## In one line

Tic Tac Toe is a board, two players taking turns, and a winner check that can be done in O(1) per move with row, column and diagonal counters.

## Real-life analogy

Scoring in a classroom game. Instead of re-reading the whole board after every move, the teacher keeps a tally for each row, column and diagonal. The moment any tally hits three for one player, the game is over.

## Why it exists

- **Without it:** after every move the code scans the whole board (O(n²)), and players, board and rules are mixed into one class.
- **With it:** each move updates a few counters, and Game, Board and Player are separate and easy to extend to bigger boards or bots.

## How it works

Each numbered step below matches one move in the animation above.

1. **Player X** → **Game** (`move(0,0)`): The game checks it's X's turn and the cell is empty.
2. **Game** → **Board** (`place X`): The board records the mark.
3. **Game** → **Counters** (`row0+1, col0+1, diag+1`): Instead of scanning the board, keep counters: +1 for X, -1 for O.
4. **Player O** → **Game** (`move(1,1)`): Turns alternate.
5. **Counters** → **Result** (`row0 = +3`): When any counter reaches +n or -n, that player wins. Each move is O(1).
6. **Game** (`9 moves, no winner`): If the board fills with no winner it's a draw.

## Small example

```java
class TicTacToe {
    private final int n;
    private final char[][] board;
    private final int[] rows, cols;
    private int diag, anti, moves;
    private char turn = 'X';
    private boolean over;

    TicTacToe(int n) {
        this.n = n; board = new char[n][n]; rows = new int[n]; cols = new int[n];
        for (char[] r : board) java.util.Arrays.fill(r, '.');
    }

    String move(int r, int c) {
        if (over) return "game over";
        if (r < 0 || c < 0 || r >= n || c >= n || board[r][c] != '.') return "invalid move";
        board[r][c] = turn;
        int v = turn == 'X' ? 1 : -1;
        rows[r] += v; cols[c] += v;
        if (r == c) diag += v;
        if (r + c == n - 1) anti += v;
        moves++;
        if (Math.abs(rows[r]) == n || Math.abs(cols[c]) == n || Math.abs(diag) == n || Math.abs(anti) == n) {
            over = true; return turn + " wins";
        }
        if (moves == n * n) { over = true; return "draw"; }
        turn = turn == 'X' ? 'O' : 'X';
        return "next: " + turn;
    }
}

public class Main {
    public static void main(String[] args) {
        TicTacToe g = new TicTacToe(3);
        int[][] seq = { {0,0}, {1,1}, {1,1}, {0,1}, {0,2}, {2,2}, {2,0}, {2,1} };
        for (int[] m : seq) System.out.println("(" + m[0] + "," + m[1] + ") " + g.move(m[0], m[1]));
    }
}
```

**Expected output:**

```text
(0,0) next: O
(1,1) next: X
(1,1) invalid move
(0,1) next: O
(0,2) next: X
(2,2) next: O
(2,0) O wins
(2,1) game over
```

O blocks the top row at (0,2) and then completes the anti-diagonal (0,2), (1,1), (2,0). The invalid move did not switch turns, and no moves are accepted after the win.

## Hands-on: more code and commands

### 1. Requirements

- n × n board (default 3), two players (human or bot), alternate turns.
- Reject moves out of range or on taken cells.
- Detect win (full row, column or diagonal) or draw.
- Optional: undo, replay, scoreboard over multiple games, k-in-a-row on bigger boards.

### 2. Classes

```text
Game (board, players, currentIndex, status, moves stack)
Board (n, cells, place(), isFull())
Player (name, symbol) ← HumanPlayer, BotPlayer (Strategy: RandomMove, MinimaxMove)
Move (row, col, player)
WinChecker (counters for rows, cols, diag, anti)
GameStatus: IN_PROGRESS, WIN, DRAW
```

### 3. Undo using a move stack

```java
private final Deque<int[]> history = new ArrayDeque<>();

void undo() {
    int[] m = history.pop();                 // {r, c, value}
    board[m[0]][m[1]] = '.';
    rows[m[0]] -= m[2]; cols[m[1]] -= m[2];
    if (m[0] == m[1]) diag -= m[2];
    if (m[0] + m[1] == n - 1) anti -= m[2];
    moves--; turn = turn == 'X' ? 'O' : 'X';
}
```

### 4. A bot as a strategy

```java
interface MoveStrategy { int[] next(char[][] board); }

class FirstFreeCell implements MoveStrategy {
    public int[] next(char[][] b) {
        for (int r = 0; r < b.length; r++) for (int c = 0; c < b.length; c++) if (b[r][c] == '.') return new int[]{r, c};
        throw new IllegalStateException("board full");
    }
}
```

A Minimax strategy can be swapped in for an unbeatable bot.

### 5. Patterns used

- **Strategy:** bot move selection.
- **Command / Memento:** move history for undo.
- **Factory:** create human or bot players.

## Real project use

The same structure (board, players, turns, rule checker, move history) is reused in every turn-based game: chess, Ludo, Snake and Ladder, card games. See [Chess](#lesson=lld-problems/chess) and [Snake and Ladder](#lesson=lld-problems/snake-and-ladder).

## Common mistakes

- Scanning the whole board after every move.
- Switching turns after an invalid move.
- Hard-coding 3 instead of n.
- Forgetting the anti-diagonal (r + c == n - 1).

## Interview corner

<details><summary>How do you check the winner in O(1)?</summary>
Keep counters per row, per column and for both diagonals. Add +1 for X and -1 for O on each move. If any counter touched by the move reaches +n or -n, that player has won.
</details>

<details><summary>How would you add a computer player?</summary>
Make Player use a MoveStrategy. A human strategy reads input; a bot strategy picks a move (random, rule-based or minimax). Game code doesn't change.
</details>

<details><summary>How would you support undo?</summary>
Push each move onto a stack. Undo pops it, clears the cell, subtracts its value from the counters and switches the turn back.
</details>

## Quick revision

- **Classes:** Game, Board, Player, Move, status enum.
- **Win check:** row, column, diagonal and anti-diagonal counters, O(1).
- **Validation:** in range, empty cell, correct turn.
- **Extensions:** undo stack, bot Strategy, n × n boards.
