# Evaluate Reverse Polish Notation

> **Level:** Intermediate · Evaluate an expression written in postfix form, like 2 1 + 3 *.

## In one line

Evaluate an expression written in postfix form, like 2 1 + 3 *.

## Real-life analogy

A calculator with a tray of numbers. Each time you press an operator, it takes the last two numbers from the tray, combines them and puts the result back.

## Why it exists

- **Without it:** the brute force way is to repeatedly find the first operator, compute with the two tokens before it and rebuild the list. That takes O(n²) time and O(n) extra space.
- **With it:** Stack: number → push; operator → b = pop, a = pop, push a op b. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **token** → **operand stack** (`push 4, 13, 5`): ["4","13","5","/","+"] _(token = 5, stack = [4, 13, 5])_
2. **operand stack** → **apply operator** (`13 / 5 = 2`): b = 5, a = 13, integer division. _(token = /, stack = [4, 2])_
3. **operand stack** → **apply operator** (`4 + 2 = 6`): Pop 2 and 4, push 6. _(token = +, stack = [6])_
4. **operand stack** → **result** (`6`): One value left: the answer.

## Small example

**Problem** (Medium · LeetCode 150): Given tokens of integers and `+ - * /` in reverse Polish notation, return the value. Division truncates towards zero.

**Examples:**

- `["2","1","+","3","*"]  →  9`
- `["4","13","5","/","+"]  →  6`

```java
public class Main {
    static int evalRPN(String[] tokens) {
        Deque<Integer> st = new ArrayDeque<>();
        for (String t : tokens) {
            switch (t) {
                case "+" -> st.push(st.pop() + st.pop());
                case "*" -> st.push(st.pop() * st.pop());
                case "-" -> { int b = st.pop(), a = st.pop(); st.push(a - b); }
                case "/" -> { int b = st.pop(), a = st.pop(); st.push(a / b); }
                default  -> st.push(Integer.parseInt(t));
            }
        }
        return st.pop();
    }

    public static void main(String[] args) {
        System.out.println(evalRPN(new String[]{"2", "1", "+", "3", "*"}));
        System.out.println(evalRPN(new String[]{"4", "13", "5", "/", "+"}));
    }
}
```

**Expected output:**

```text
9
6
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | repeatedly find the first operator, compute with the two tokens before it and rebuild the list. | O(n²) | O(n) |
| Optimal | Stack: number → push; operator → b = pop, a = pop, push a op b. | O(n) | O(n) |

### Key trick

Pop order matters: the second pop is the left operand.

### Follow-ups interviewers ask

- Basic Calculator (LeetCode 224/227)? Stack with signs and precedence.
- Convert infix to postfix? Shunting-yard algorithm.

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Doing b - a instead of a - b.
- Using Integer.parseInt on '-' (check operators first).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>Why are brackets not needed in RPN?</summary>
The order of tokens already says what to compute first.
</details>

## Quick revision

- **Problem:** Evaluate an expression written in postfix form, like 2 1 + 3 *.
- **Brute force:** repeatedly find the first operator, compute with the two tokens before it and rebuild the list. O(n²).
- **Optimal:** Stack: number → push; operator → b = pop, a = pop, push a op b. O(n) time, O(n) space.
- **Key trick:** Pop order matters: the second pop is the left operand.
