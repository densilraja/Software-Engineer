# Detect Squares

> **Level:** Intermediate · Store points and count axis-aligned squares that can be formed with a query point.

## In one line

Store points and count axis-aligned squares that can be formed with a query point.

## Real-life analogy

Given one corner of a square floor tile, look for its opposite corner among the pins on a board; once found, the other two corners are fixed.

## Why it exists

- **Without it:** the brute force way is to try every triple of stored points. That takes O(n³) time and O(n) extra space.
- **With it:** Map point → count, and a list of distinct points. For query (x, y), each stored (px, py) with |px - x| == |py - y| != 0 is a diagonal; add cnt(px,py) · cnt(x,py) · cnt(px,y). That takes O(n) per count time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **query (11,10)** → **diagonal candidate** (`(3,10)?`): dy = 0: not a diagonal.
2. **query (11,10)** → **diagonal candidate** (`(3,2)`): dx = 8, dy = 8: diagonal.
3. **diagonal candidate** → **other two corners** (`(11,2) and (3,10)`): Both exist: 1 × 1 × 1. _(count = 1)_
4. **other two corners** → **count** (`after another (11,2): 2`): 1 × 2 × 1. _(count = 2)_

## Small example

**Problem** (Medium · LeetCode 2013): Implement `add(point)` (duplicates allowed) and `count(point)` returning how many ways to pick three stored points that form a positive-area axis-aligned square with the query.

**Examples:**

- `add [3,10], [11,2], [3,2]; count [11,10] → 1; count [14,8] → 0`
- `add [11,2] again; count [11,10] → 2`

```java
public class Main {
    static class DetectSquares {
        private final Map<Long, Integer> cnt = new HashMap<>();
        private final List<int[]> pts = new ArrayList<>();
        private static long key(int x, int y) { return ((long) x << 32) | (y & 0xffffffffL); }

        void add(int[] p) {
            if (cnt.merge(key(p[0], p[1]), 1, Integer::sum) == 1) pts.add(p);
        }
        int count(int[] q) {
            int res = 0, x = q[0], y = q[1];
            for (int[] p : pts) {
                if (Math.abs(p[0] - x) != Math.abs(p[1] - y) || p[0] == x) continue;
                res += cnt.get(key(p[0], p[1])) * cnt.getOrDefault(key(x, p[1]), 0) * cnt.getOrDefault(key(p[0], y), 0);
            }
            return res;
        }
    }

    public static void main(String[] args) {
        DetectSquares ds = new DetectSquares();
        ds.add(new int[]{3, 10}); ds.add(new int[]{11, 2}); ds.add(new int[]{3, 2});
        System.out.print(ds.count(new int[]{11, 10}) + " " + ds.count(new int[]{14, 8}) + " ");
        ds.add(new int[]{11, 2});
        System.out.println(ds.count(new int[]{11, 10}));
    }
}
```

**Expected output:**

```text
1 0 2
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every triple of stored points. | O(n³) | O(n) |
| Optimal | Map point → count, and a list of distinct points. For query (x, y), each stored (px, py) with \|px - x\| == \|py - y\| != 0 is a diagonal; add cnt(px,py) · cnt(x,py) · cnt(px,y). | O(n) per count | O(n) |

### Key trick

The diagonal corner fixes the whole square.

### Follow-ups interviewers ask

- Count squares at any rotation? Needs pairs of points as a side.
- Number of rectangles: group points by x.

## Real project use

Image editors rotate and transpose pixel matrices, BigInteger in Java does grade-school multiplication on digit arrays, RSA encryption relies on fast modular exponentiation, and game boards and spreadsheets are matrices walked in spiral or layer order.

## Common mistakes

- Allowing zero-size squares.
- Not multiplying counts for duplicate points.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) per count time and O(n) extra space.
</details>

<details><summary>Why multiply counts?</summary>
Each copy of each corner gives a different choice of three points.
</details>

## Quick revision

- **Problem:** Store points and count axis-aligned squares that can be formed with a query point.
- **Brute force:** try every triple of stored points. O(n³).
- **Optimal:** Map point → count, and a list of distinct points. For query (x, y), each stored (px, py) with |px - x| == |py - y| != 0 is a diagonal; add cnt(px,py) · cnt(x,py) · cnt(px,y). O(n) per count time, O(n) space.
- **Key trick:** The diagonal corner fixes the whole square.
