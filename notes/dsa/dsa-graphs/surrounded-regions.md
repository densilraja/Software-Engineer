# Surrounded Regions

> **Level:** Intermediate · Capture regions of 'O' that are completely surrounded by 'X'.

## In one line

Capture regions of 'O' that are completely surrounded by 'X'.

## Real-life analogy

A flood: water from outside the walls reaches some courtyards. Any courtyard the water can't reach is enclosed, so you fill it in.

## Why it exists

- **Without it:** the brute force way is to for each O region, check if it touches the border. That takes O((m·n)²) time and O(m·n) extra space.
- **With it:** DFS from border O's marking them 'S'. Then flip remaining O → X and S → O. That takes O(m · n) time and O(m · n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **border O's** → **mark connected as S** (`(3,1) is O`): Only border O; it's not connected to the inner ones. _(safe = 1)_
2. **mark connected as S** → **O → X, S → O** (`inner (1,1),(1,2),(2,2)`): Never reached from the border. _(captured = 3)_
3. **O → X, S → O** → **board** (`flip`): Captured become X; S goes back to O.

## Small example

**Problem** (Medium · LeetCode 130): Flip every 'O' to 'X' unless it is connected (4-directionally) to an 'O' on the border.

**Examples:**

- `[[X,X,X,X],[X,O,O,X],[X,X,O,X],[X,O,X,X]]  →  [[X,X,X,X],[X,X,X,X],[X,X,X,X],[X,O,X,X]]`

```java
public class Main {
    static void mark(char[][] b, int r, int c) {
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != 'O') return;
        b[r][c] = 'S';
        mark(b, r + 1, c); mark(b, r - 1, c); mark(b, r, c + 1); mark(b, r, c - 1);
    }
    static void solve(char[][] b) {
        int R = b.length, C = b[0].length;
        for (int r = 0; r < R; r++) { mark(b, r, 0); mark(b, r, C - 1); }
        for (int c = 0; c < C; c++) { mark(b, 0, c); mark(b, R - 1, c); }
        for (char[] row : b) for (int c = 0; c < C; c++) row[c] = row[c] == 'S' ? 'O' : 'X';
    }

    public static void main(String[] args) {
        char[][] b = {"XXXX".toCharArray(), "XOOX".toCharArray(), "XXOX".toCharArray(), "XOXX".toCharArray()};
        solve(b);
        for (char[] row : b) System.out.println(new String(row));
    }
}
```

**Expected output:**

```text
XXXX
XXXX
XXXX
XOXX
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each O region, check if it touches the border. | O((m·n)²) | O(m·n) |
| Optimal | DFS from border O's marking them 'S'. Then flip remaining O → X and S → O. | O(m · n) | O(m · n) |

### Key trick

Find what's safe instead of what's captured.

### Follow-ups interviewers ask

- Number of Enclaves (LeetCode 1020) counts the captured cells.
- Union-Find with a virtual border node also works.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Flipping during the first pass.
- Forgetting corner cells.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(m · n) extra space.
</details>

<details><summary>Why start from the border?</summary>
Only border-connected O's survive, and all of them are reachable from the border.
</details>

## Quick revision

- **Problem:** Capture regions of 'O' that are completely surrounded by 'X'.
- **Brute force:** for each O region, check if it touches the border. O((m·n)²).
- **Optimal:** DFS from border O's marking them 'S'. Then flip remaining O → X and S → O. O(m · n) time, O(m · n) space.
- **Key trick:** Find what's safe instead of what's captured.
