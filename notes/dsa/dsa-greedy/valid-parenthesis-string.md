# Valid Parenthesis String

> **Level:** Intermediate · Check if a string of '(', ')' and '*' can be valid, where '*' can be '(', ')' or empty.

## In one line

Check if a string of '(', ')' and '*' can be valid, where '*' can be '(', ')' or empty.

## Real-life analogy

Counting people who might be in a room when some doors are marked 'maybe in, maybe out, maybe nobody'. You track the fewest and most people possibly inside.

## Why it exists

- **Without it:** the brute force way is to try all 3^k choices for stars. That takes O(3^k · n) time and O(n) extra space.
- **With it:** lo/hi = min/max possible open count. '(': both +1. ')': both -1. '*': lo - 1, hi + 1. If hi < 0 fail; clamp lo at 0. Valid if lo == 0 at the end. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **char** → **hi: most open** (`'('`): "(*))". _(lo = 1, hi = 1)_
2. **char** → **lo: fewest open** (`'*'`): Could close, open or vanish. _(lo = 0, hi = 2)_
3. **char** → **lo: fewest open** (`')'`): lo clamps at 0. _(lo = 0, hi = 1)_
4. **char** → **hi: most open** (`')'`): hi 0, still >= 0. _(lo = 0, hi = 0)_
5. **lo: fewest open** → **lo == 0?** (`true`): Treat '*' as '('.

## Small example

**Problem** (Medium · LeetCode 678): Given `s` with '(', ')' and '*', return `true` if some choice for each '*' makes s valid.

**Examples:**

- `"()"    →  true`
- `"(*)"   →  true`
- `"(*))"  →  true`
- `")*("   →  false`

```java
public class Main {
    static boolean checkValidString(String s) {
        int lo = 0, hi = 0;
        for (char c : s.toCharArray()) {
            if (c == '(') { lo++; hi++; }
            else if (c == ')') { lo--; hi--; }
            else { lo--; hi++; }
            if (hi < 0) return false;
            lo = Math.max(lo, 0);
        }
        return lo == 0;
    }

    public static void main(String[] args) {
        for (String s : new String[]{"()", "(*)", "(*))", ")*(", "((*"}) System.out.print(checkValidString(s) + " ");
        System.out.println();
    }
}
```

**Expected output:**

```text
true true true false false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try all 3^k choices for stars. | O(3^k · n) | O(n) |
| Optimal | lo/hi = min/max possible open count. '(': both +1. ')': both -1. '*': lo - 1, hi + 1. If hi < 0 fail; clamp lo at 0. Valid if lo == 0 at the end. | O(n) | O(1) |

### Key trick

You only need the range of open counts, not each possibility.

### Follow-ups interviewers ask

- Two stacks of indices (opens and stars) also work in O(n).
- DP over (index, open) is O(n²).

## Real project use

Huffman coding (used in ZIP and JPEG) builds codes greedily, Dijkstra and Prim are greedy graph algorithms, CPU schedulers pick the shortest or highest-priority job, and cash machines hand out notes greedily for standard currency denominations.

## Common mistakes

- Letting lo go negative.
- Not failing as soon as hi < 0.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why clamp lo to 0?</summary>
A negative open count is impossible; it just means some '*' must be empty or '(' instead.
</details>

## Quick revision

- **Problem:** Check if a string of '(', ')' and '*' can be valid, where '*' can be '(', ')' or empty.
- **Brute force:** try all 3^k choices for stars. O(3^k · n).
- **Optimal:** lo/hi = min/max possible open count. '(': both +1. ')': both -1. '*': lo - 1, hi + 1. If hi < 0 fail; clamp lo at 0. Valid if lo == 0 at the end. O(n) time, O(1) space.
- **Key trick:** You only need the range of open counts, not each possibility.
