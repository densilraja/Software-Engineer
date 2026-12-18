# Search a 2D Matrix

> **Level:** Intermediate · Search a matrix whose rows are sorted and each row starts after the previous row ends.

## In one line

Search a matrix whose rows are sorted and each row starts after the previous row ends.

## Real-life analogy

A book where every page continues from the last. Page numbers and line numbers together are just one long sorted list.

## Why it exists

- **Without it:** the brute force way is to scan every cell. That takes O(m · n) time and O(1) extra space.
- **With it:** Binary search index 0..m·n-1 and map mid to matrix[mid / n][mid % n]. That takes O(log(m · n)) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **lo** → **mid → [r][c]** (`mid 5 → [1][1] = 11`): Target 3: 11 > 3, go left. _(lo = 0, hi = 11, mid = 5)_
2. **mid → [r][c]** → **hi** (`hi = 4`): Search indices 0..4. _(hi = 4)_
3. **lo** → **mid → [r][c]** (`mid 2 → [0][2] = 5`): 5 > 3, go left. _(mid = 2, hi = 1)_
4. **lo** → **mid → [r][c]** (`mid 0 → 1`): 1 < 3, go right: lo = 1. _(mid = 0, lo = 1)_
5. **lo** → **mid → [r][c]** (`mid 1 → [0][1] = 3`): Found. _(mid = 1)_
6. **mid → [r][c]** → **found?** (`true`): log2(12) ≈ 4 checks.

## Small example

**Problem** (Medium · LeetCode 74): Given an m × n matrix where rows are sorted and row i's first value > row i-1's last value, return whether `target` exists.

**Examples:**

- `[[1,3,5,7],[10,11,16,20],[23,30,34,60]], target 3   →  true`
- `same matrix, target 13                              →  false`

```java
public class Main {
    static boolean searchMatrix(int[][] m, int target) {
        int rows = m.length, cols = m[0].length, lo = 0, hi = rows * cols - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int v = m[mid / cols][mid % cols];
            if (v == target) return true;
            if (v < target) lo = mid + 1; else hi = mid - 1;
        }
        return false;
    }

    public static void main(String[] args) {
        int[][] m = {{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};
        System.out.println(searchMatrix(m, 3) + " " + searchMatrix(m, 13));
    }
}
```

**Expected output:**

```text
true false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | scan every cell. | O(m · n) | O(1) |
| Optimal | Binary search index 0..m·n-1 and map mid to matrix[mid / n][mid % n]. | O(log(m · n)) | O(1) |

### Key trick

Index i in the flattened array is row i / n, column i % n.

### Follow-ups interviewers ask

- Search a 2D Matrix II (rows and columns sorted, LeetCode 240)? Start top-right and walk left or down: O(m + n).
- Two binary searches (row, then column) also work.

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- Using mid / m instead of mid / n.
- Overflow when m · n is large (use long if needed).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log(m · n)) time and O(1) extra space.
</details>

<details><summary>Why does flattening work?</summary>
The row rule makes the whole matrix sorted in reading order.
</details>

## Quick revision

- **Problem:** Search a matrix whose rows are sorted and each row starts after the previous row ends.
- **Brute force:** scan every cell. O(m · n).
- **Optimal:** Binary search index 0..m·n-1 and map mid to matrix[mid / n][mid % n]. O(log(m · n)) time, O(1) space.
- **Key trick:** Index i in the flattened array is row i / n, column i % n.
