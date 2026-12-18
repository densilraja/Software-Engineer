# Generate Parentheses

> **Level:** Intermediate · Generate every valid string of n pairs of parentheses.

## In one line

Generate every valid string of n pairs of parentheses.

## Real-life analogy

Building a path of steps up '(' and down ')'. You may go up only n times in total and never go below ground level.

## Why it exists

- **Without it:** the brute force way is to generate all 2^(2n) strings and keep the valid ones. That takes O(2^(2n) · n) time and O(n) extra space.
- **With it:** Backtracking with counts: add '(' if open < n, add ')' if close < open. The current string acts as a stack. That takes O(4^n / √n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **current string** → **add '('** (`"((("`): n = 3: add '(' while allowed. _(s = (((, open = 3, close = 0, found = 0)_
2. **current string** → **add ')'** (`"((()))"`): Now only ')' is allowed. _(s = ((())), close = 3, found = 1)_
3. **current string** → **add ')'** (`back to "(("`): Undo and try ')' at position 3: "(()". _(s = ((), open = 2, close = 1)_
4. **current string** → **results** (`"(()())", "(())()"`): Two more from this branch. _(found = 3)_
5. **current string** → **results** (`"()(())", "()()()"`): Starting "()" gives the last two. _(found = 5)_
6. **results** → **results** (`5 strings`): Catalan(3) = 5.

## Small example

**Problem** (Medium · LeetCode 22): Given `n`, return all combinations of well-formed parentheses with n pairs.

**Examples:**

- `n = 3  →  ["((()))","(()())","(())()","()(())","()()()"]`
- `n = 1  →  ["()"]`

```java
public class Main {
    static List<String> generate(int n) {
        List<String> out = new ArrayList<>();
        build(new StringBuilder(), 0, 0, n, out);
        return out;
    }

    static void build(StringBuilder sb, int open, int close, int n, List<String> out) {
        if (sb.length() == 2 * n) { out.add(sb.toString()); return; }
        if (open < n)     { sb.append('('); build(sb, open + 1, close, n, out); sb.setLength(sb.length() - 1); }
        if (close < open) { sb.append(')'); build(sb, open, close + 1, n, out); sb.setLength(sb.length() - 1); }
    }

    public static void main(String[] args) {
        System.out.println(generate(3));
        System.out.println(generate(1));
    }
}
```

**Expected output:**

```text
[((())), (()()), (())(), ()(()), ()()()]
[()]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | generate all 2^(2n) strings and keep the valid ones. | O(2^(2n) · n) | O(n) |
| Optimal | Backtracking with counts: add '(' if open < n, add ')' if close < open. The current string acts as a stack. | O(4^n / √n) | O(n) |

### Key trick

Only build valid prefixes, so nothing is thrown away.

### Follow-ups interviewers ask

- Count them only? That's the Catalan number C(n) = (2n)! / ((n+1)! n!).
- Remove invalid parentheses (LeetCode 301)? BFS by removals.

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Allowing close > open.
- Using String concatenation in a loop without undoing (use StringBuilder and setLength).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(4^n / √n) time and O(n) extra space.
</details>

<details><summary>Why is this listed under Stack?</summary>
The string being built is a stack of open brackets: ')' is only allowed when there is an unmatched '(' on it.
</details>

## Quick revision

- **Problem:** Generate every valid string of n pairs of parentheses.
- **Brute force:** generate all 2^(2n) strings and keep the valid ones. O(2^(2n) · n).
- **Optimal:** Backtracking with counts: add '(' if open < n, add ')' if close < open. The current string acts as a stack. O(4^n / √n) time, O(n) space.
- **Key trick:** Only build valid prefixes, so nothing is thrown away.
