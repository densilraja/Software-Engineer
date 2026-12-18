# Unique Paths

> **Level:** Intermediate · Count the paths from the top-left to the bottom-right of a grid moving only right or down.

## In one line

Count the paths from the top-left to the bottom-right of a grid moving only right or down.

## Real-life analogy

Walking through a city grid to a friend's house, only ever heading east or south. The number of routes to a corner is the routes to the corner north of it plus the corner west of it.

## Why it exists

- **Without it:** the brute force way is to recursion down and right. That takes O(2^(m+n)) time and O(m + n) extra space.
- **With it:** One row: row[j] += row[j-1] for each new row. That takes O(m · n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **row array** → **row[j] (up)** (`[1,1]`): m = 3, n = 2: first row. _(i = 0, row = [1,1])_
2. **row[j-1] (left)** → **row[j] (up)** (`row 1: [1,2]`): 1 + 1. _(i = 1, row = [1,2])_
3. **row[j-1] (left)** → **row[j] (up)** (`row 2: [1,3]`): 2 + 1. _(i = 2, row = [1,3])_
4. **row[j] (up)** → **row[n-1]** (`3`): Down-down-right, down-right-down, right-down-down.

## Small example

**Problem** (Medium · LeetCode 62 · Blind 75): Given `m` rows and `n` columns, return the number of unique paths moving right or down.

**Examples:**

- `m = 3, n = 7  →  28`
- `m = 3, n = 2  →  3`

```java
public class Main {
    static int uniquePaths(int m, int n) {
        int[] row = new int[n];
        Arrays.fill(row, 1);
        for (int i = 1; i < m; i++)
            for (int j = 1; j < n; j++) row[j] += row[j - 1];
        return row[n - 1];
    }

    public static void main(String[] args) {
        System.out.println(uniquePaths(3, 7) + " " + uniquePaths(3, 2) + " " + uniquePaths(1, 1));
    }
}
```

**Expected output:**

```text
28 3 1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion down and right. | O(2^(m+n)) | O(m + n) |
| Optimal | One row: row[j] += row[j-1] for each new row. | O(m · n) | O(n) |

### Key trick

row[j] already holds 'up', and row[j-1] was just updated to 'left'.

### Follow-ups interviewers ask

- Obstacles (LeetCode 63)? Set the cell to 0.
- Minimum Path Sum (LeetCode 64)? min instead of sum, plus cell cost.

## Real project use

git diff and code review tools use LCS-style DP to line up changed lines, spell checkers rank suggestions by edit distance, DNA sequence alignment in bioinformatics is 2-D DP, and cargo or ad-budget planners solve knapsack variants.

## Common mistakes

- Integer overflow for big grids in the combinatorics formula.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(n) extra space. Math: C(m + n - 2, m - 1).
</details>

<details><summary>Why is the formula C(m+n-2, m-1)?</summary>
Every path is a sequence of m-1 downs and n-1 rights; choose where the downs go.
</details>

## Quick revision

- **Problem:** Count the paths from the top-left to the bottom-right of a grid moving only right or down.
- **Brute force:** recursion down and right. O(2^(m+n)).
- **Optimal:** One row: row[j] += row[j-1] for each new row. O(m · n) time, O(n) space.
- **Key trick:** row[j] already holds 'up', and row[j-1] was just updated to 'left'.
