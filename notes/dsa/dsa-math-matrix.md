# DSA: Math & Matrix

> **Level:** Intermediate · Matrix problems are mostly about index maths: which cell moves where, and in what order to visit cells. Math problems usually need one clever observation, like a cycle, a carry, or halving the exponent.

## In one line

Matrix problems are mostly about index maths: which cell moves where, and in what order to visit cells. Math problems usually need one clever observation, like a cycle, a carry, or halving the exponent.

## Real-life analogy

Turning a printed photo by 90 degrees: you can flip it along the diagonal and then mirror it, instead of moving each pixel by hand.

## Why it exists

- **Without it:** you allocate a new matrix for every transformation, or loop n times to compute a power.
- **With it:** you rotate in place with O(1) extra memory, and compute x^n in O(log n) multiplications.

## How it works

Each numbered step below matches one move in the animation above.

1. **original** → **transpose** (`transpose`): Rows become columns. _(m = [[1,4,7],[2,5,8],[3,6,9]])_
2. **transpose** → **reverse rows** (`reverse each row`): Mirror left to right. _(m = [[7,4,1],[8,5,2],[9,6,3]])_
3. **reverse rows** → **rotated** (`90° clockwise`): O(1) extra space.

## Small example

Transpose then reverse each row rotates a square matrix 90 degrees clockwise.

```java
public class Main {
    static void rotate(int[][] m) {
        int n = m.length;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }   // transpose
        for (int[] row : m)
            for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; } // mirror
    }

    public static void main(String[] args) {
        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        rotate(m);
        System.out.println(Arrays.deepToString(m));
        System.out.println("2^10 = " + (long) Math.pow(2, 10) + ", 10 % 3 = " + (10 % 3) + ", -7 % 3 = " + (-7 % 3) + ", floorMod = " + Math.floorMod(-7, 3));
    }
}
```

**Expected output:**

```text
[[7, 4, 1], [8, 5, 2], [9, 6, 3]]
2^10 = 1024, 10 % 3 = 1, -7 % 3 = -1, floorMod = 2
```

## Hands-on: more code and commands

### How to recognise this pattern

- Rotate, transpose, spiral or diagonal order on a matrix.
- "In place" with O(1) extra space on a matrix: use the first row/column as markers.
- Digits of a number or very long numbers as strings or arrays.
- A process that repeats until it reaches 1 or loops: cycle detection.
- x^n or n! with huge n: fast power, modular arithmetic.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Rotate Image](#lesson=dsa-math-matrix/rotate-image) | Medium | Transpose in place, then reverse each row. |
| 2 | [Spiral Matrix](#lesson=dsa-math-matrix/spiral-matrix) | Medium | top, bottom, left, right boundaries; after each side, move that boundary inwards; check top <= bottom and left <= right before the bottom and left passes. |
| 3 | [Set Matrix Zeroes](#lesson=dsa-math-matrix/set-matrix-zeroes) | Medium | Mark row[i][0] and row[0][j] when cell is 0 (track column 0 with a flag). Clear cells from (1,1) using the marks, then row 0, then column 0. |
| 4 | [Happy Number](#lesson=dsa-math-matrix/happy-number) | Easy | Floyd's fast/slow on the sequence: if fast reaches 1, true; if slow == fast elsewhere, false. |
| 5 | [Plus One](#lesson=dsa-math-matrix/plus-one) | Easy | From the end: if digit < 9, increment and return; else set 0 and continue. If all were 9, return [1, 0, ..., 0]. |
| 6 | [Pow(x, n)](#lesson=dsa-math-matrix/pow-x-n) | Medium | Use long N = n; if negative, x = 1/x, N = -N. While N > 0: if N is odd, res *= x; x *= x; N /= 2. |
| 7 | [Multiply Strings](#lesson=dsa-math-matrix/multiply-strings) | Medium | res[m + n]. For each i, j: mul = d1 · d2 + res[i + j + 1]; res[i + j + 1] = mul % 10; res[i + j] += mul / 10. Skip leading zeros. |
| 8 | [Detect Squares](#lesson=dsa-math-matrix/detect-squares) | Medium | Map point → count, and a list of distinct points. For query (x, y), each stored (px, py) with |px - x| == |py - y| != 0 is a diagonal; add cnt(px,py) · cnt(x,py) · cnt(px,y). |

## Real project use

Image editors rotate and transpose pixel matrices, BigInteger in Java does grade-school multiplication on digit arrays, RSA encryption relies on fast modular exponentiation, and game boards and spreadsheets are matrices walked in spiral or layer order.

## Common mistakes

- Overflow: int squares and products quickly exceed 2^31 (use long).
- Java's % keeps the sign of the dividend (-7 % 3 = -1); use Math.floorMod for a non-negative result.
- Off-by-one on spiral boundaries.
- Using a temporary matrix when the problem asks for in place.

## Interview corner

<details><summary>How does fast power work?</summary>
x^n = (x^(n/2))^2, times x if n is odd. Each step halves n, so it takes O(log n) multiplications.
</details>

<details><summary>How do you mark rows and columns in place?</summary>
Use the first row and first column as flag storage, with one extra variable for whether the first column itself must be cleared.
</details>

## Quick revision

- **Rotate 90° clockwise:** transpose, then reverse each row.
- **Spiral:** shrink top, bottom, left and right boundaries.
- **Fast power:** square the base, halve the exponent.
- **Overflow:** use long, Math.addExact or modulo.
