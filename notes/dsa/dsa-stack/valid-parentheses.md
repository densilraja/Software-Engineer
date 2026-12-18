# Valid Parentheses

> **Level:** Beginner · Check that every bracket is closed by the same type in the right order.

## In one line

Check that every bracket is closed by the same type in the right order.

## Real-life analogy

Nested boxes: the last box you opened must be the first one you close.

## Why it exists

- **Without it:** the brute force way is to repeatedly delete "()", "[]" and "{}" until nothing changes. That takes O(n²) time and O(n) extra space.
- **With it:** Push each opener. On a closer, the stack must be non-empty and its top must be the matching opener. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next char** → **stack of expected closers** (`'{' → push '}'`): "{[]}": remember what must close it. _(c = {, stack = [}])_
2. **next char** → **stack of expected closers** (`'[' → push ']'`): Nested opener. _(c = [, stack = [}, ]])_
3. **next char** → **match top?** (`']' == top`): Pop ']' and it matches. _(c = ], stack = [}])_
4. **next char** → **match top?** (`'}' == top`): Pop '}' and it matches. _(c = }, stack = [])_
5. **match top?** → **result** (`true`): Stack is empty at the end.

## Small example

**Problem** (Easy · LeetCode 20 · Blind 75): Given a string of `()[]{}`, return `true` if brackets close in the correct order and type.

**Examples:**

- `"()[]{}"  →  true`
- `"(]"      →  false`
- `"([)]"    →  false`
- `"{[]}"    →  true`

```java
public class Main {
    static boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') st.push(')');
            else if (c == '[') st.push(']');
            else if (c == '{') st.push('}');
            else if (st.isEmpty() || st.pop() != c) return false;
        }
        return st.isEmpty();
    }

    public static void main(String[] args) {
        for (String s : new String[]{"()[]{}", "(]", "([)]", "{[]}"})
            System.out.println(s + " " + isValid(s));
    }
}
```

**Expected output:**

```text
()[]{} true
(] false
([)] false
{[]} true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | repeatedly delete "()", "[]" and "{}" until nothing changes. | O(n²) | O(n) |
| Optimal | Push each opener. On a closer, the stack must be non-empty and its top must be the matching opener. | O(n) | O(n) |

### Key trick

Push the expected closer instead of the opener, then compare directly.

### Follow-ups interviewers ask

- Minimum additions to make it valid (LeetCode 921)? Count unmatched opens and closes.
- Longest valid parentheses (LeetCode 32)? Stack of indices.

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Forgetting to check the stack is empty at the end.
- Popping from an empty stack on a leading closer.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>Can you do it with counters?</summary>
Only with one bracket type. With mixed types, "([)]" passes the counters but is invalid.
</details>

## Quick revision

- **Problem:** Check that every bracket is closed by the same type in the right order.
- **Brute force:** repeatedly delete "()", "[]" and "{}" until nothing changes. O(n²).
- **Optimal:** Push each opener. On a closer, the stack must be non-empty and its top must be the matching opener. O(n) time, O(n) space.
- **Key trick:** Push the expected closer instead of the opener, then compare directly.
