# Design a Chess Game

> **Level:** Advanced · Design chess: board, pieces with polymorphic move rules, turns, move validation including check, checkmate and stalemate, special moves and move history.

## In one line

Chess is a board of squares, pieces that each know how they move, and a game that only accepts moves that don't leave your own king in check.

## Real-life analogy

A chess arbiter at a tournament. Each piece follows its own movement rules, but the arbiter also checks one global rule: you can never make a move that leaves your king under attack.

## Why it exists

- **Without it:** one giant `isValidMove` with a branch for every piece, and check detection copied in several places.
- **With it:** each Piece subclass implements its own movement (polymorphism), and the Game validates king safety by simulating the move.

## How it works

Each numbered step below matches one move in the animation above.

1. **White** → **Game** (`move e2 e4`): The game checks it's White's turn and there is a white piece on e2.
2. **Game** → **Piece.canMove()** (`pawn rule`): Each piece class knows its own movement: a pawn may move two squares from its start rank.
3. **Piece.canMove()** → **Board** (`path clear?`): Sliding moves need empty squares in between.
4. **Game** → **King safe?** (`would own king be in check?`): The move is simulated; if it leaves your own king attacked, it is illegal.
5. **Game** → **Move history** (`record 1. e4`): The move is recorded and the turn passes to Black.
6. **King safe?** (`no legal moves + in check`): If the side to move is in check with no legal moves, it's checkmate; without check, stalemate.

## Small example

```java
import java.util.*;

enum Color { WHITE, BLACK }

abstract class Piece {
    final Color color;
    Piece(Color c) { color = c; }
    abstract boolean canMove(Board b, int fr, int fc, int tr, int tc);
    abstract char symbol();
}

class Rook extends Piece {
    Rook(Color c) { super(c); }
    boolean canMove(Board b, int fr, int fc, int tr, int tc) { return (fr == tr || fc == tc) && b.pathClear(fr, fc, tr, tc); }
    char symbol() { return 'R'; }
}
class Bishop extends Piece {
    Bishop(Color c) { super(c); }
    boolean canMove(Board b, int fr, int fc, int tr, int tc) { return Math.abs(fr - tr) == Math.abs(fc - tc) && b.pathClear(fr, fc, tr, tc); }
    char symbol() { return 'B'; }
}
class Knight extends Piece {
    Knight(Color c) { super(c); }
    boolean canMove(Board b, int fr, int fc, int tr, int tc) { int dr = Math.abs(fr - tr), dc = Math.abs(fc - tc); return dr * dc == 2; }
    char symbol() { return 'N'; }
}

class Board {
    final Piece[][] sq = new Piece[8][8];
    boolean pathClear(int fr, int fc, int tr, int tc) {
        int dr = Integer.signum(tr - fr), dc = Integer.signum(tc - fc);
        for (int r = fr + dr, c = fc + dc; r != tr || c != tc; r += dr, c += dc) if (sq[r][c] != null) return false;
        return true;
    }
    String move(Color turn, int fr, int fc, int tr, int tc) {
        Piece p = sq[fr][fc];
        if (p == null || p.color != turn) return "no " + turn + " piece there";
        if (sq[tr][tc] != null && sq[tr][tc].color == turn) return "own piece on target";
        if (!p.canMove(this, fr, fc, tr, tc)) return p.symbol() + " cannot move like that";
        String cap = sq[tr][tc] == null ? "" : " captures " + sq[tr][tc].symbol();
        sq[tr][tc] = p; sq[fr][fc] = null;
        return p.symbol() + " moved" + cap;
    }
}

public class Main {
    public static void main(String[] args) {
        Board b = new Board();
        b.sq[0][0] = new Rook(Color.WHITE);
        b.sq[0][3] = new Bishop(Color.WHITE);
        b.sq[7][0] = new Knight(Color.BLACK);
        b.sq[0][1] = new Knight(Color.WHITE);
        System.out.println(b.move(Color.WHITE, 0, 0, 0, 5));   // blocked by own knight on b1
        System.out.println(b.move(Color.WHITE, 0, 0, 7, 0));   // rook up the file
        System.out.println(b.move(Color.WHITE, 0, 1, 2, 2));   // knight jump
        System.out.println(b.move(Color.WHITE, 0, 3, 1, 3));   // bishop straight: illegal
    }
}
```

**Expected output:**

```text
R cannot move like that
R moved captures N
N moved
B cannot move like that
```

## Hands-on: more code and commands

### 1. Requirements

- Standard 8×8 board, two players, White moves first, alternate turns.
- All piece rules, captures, check, checkmate, stalemate.
- Special moves: castling, en passant, pawn promotion.
- Move history in algebraic notation, undo, resign, draw offer, timers.

### 2. Classes

```text
Game (board, players, turn, status, moves[])     Player (name, color, clock)
Board (squares[8][8], pieceAt, kingSquare(color), isAttacked(square, byColor))
Piece (abstract: color, hasMoved; canMove(), symbol()) ← King, Queen, Rook, Bishop, Knight, Pawn
Move (from, to, piece, captured, promotion, isCastle, isEnPassant)
GameStatus: ACTIVE, CHECK, CHECKMATE, STALEMATE, RESIGNED, DRAW
PieceFactory (initial setup)
```

### 3. The king-safety rule

```java
boolean isLegal(Move m, Color side) {
    if (!m.piece().canMove(board, m)) return false;
    Board copy = board.copy();          // or apply + undo on the same board
    copy.apply(m);
    return !copy.isAttacked(copy.kingSquare(side), side.opposite());
}

GameStatus statusAfterMove(Color sideToMove) {
    boolean inCheck = board.isAttacked(board.kingSquare(sideToMove), sideToMove.opposite());
    boolean hasMove = board.allMoves(sideToMove).stream().anyMatch(m -> isLegal(m, sideToMove));
    if (!hasMove) return inCheck ? GameStatus.CHECKMATE : GameStatus.STALEMATE;
    return inCheck ? GameStatus.CHECK : GameStatus.ACTIVE;
}
```

### 4. Special moves in brief

- **Castling:** king and rook haven't moved, squares between are empty, king not in check and doesn't pass through an attacked square.
- **En passant:** only immediately after an opponent pawn moves two squares past yours.
- **Promotion:** pawn reaching the last rank becomes a queen (or chosen piece) via the factory.

### 5. Patterns used

- **Polymorphism / Strategy:** each piece's movement.
- **Factory:** initial setup and promotion.
- **Command / Memento:** moves stored for undo and replay.
- **State:** game status.

## Real project use

Chess.com and Lichess engines, board-game apps and puzzle trainers use this structure; bitboards replace arrays when speed matters.

## Common mistakes

- Validating piece movement but not king safety.
- Forgetting path blocking for sliding pieces.
- Confusing checkmate and stalemate.
- Special moves implemented as hacks inside the Pawn or King class without the move history they depend on.

## Interview corner

<details><summary>How do you model pieces?</summary>
An abstract Piece with color and an abstract canMove; King, Queen, Rook, Bishop, Knight and Pawn implement their own rules. The Game and Board never branch on piece type.
</details>

<details><summary>How do you detect check and checkmate?</summary>
Check: the king's square is attacked by any enemy piece. After each move, if the side to move has no legal move (every move leaves its king attacked), it's checkmate when in check and stalemate otherwise.
</details>

<details><summary>How do you support undo?</summary>
Store each Move with captured piece and flags (castle, en passant, promotion, hasMoved changes), and implement undo by reversing those changes, popping from the history stack.
</details>

## Quick revision

- **Pieces:** abstract Piece + subclasses with canMove.
- **Board:** squares, path checks, attack checks.
- **Legal move:** piece rule + doesn't leave own king in check.
- **End:** no legal moves → checkmate (in check) or stalemate.
- **Patterns:** polymorphism, Factory, Command/Memento, State.
