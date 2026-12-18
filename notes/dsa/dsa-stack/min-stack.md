# Min Stack

> **Level:** Intermediate · Design a stack that also returns its minimum element in O(1).

## In one line

Design a stack that also returns its minimum element in O(1).

## Real-life analogy

Each plate in the pile has a sticky note saying 'smallest plate at or below me'. Whatever plate is on top, its note tells you the minimum instantly.

## Why it exists

- **Without it:** the brute force way is to scan the whole stack in getMin. That takes O(n) getMin time and O(n) extra space.
- **With it:** Push pairs [value, min so far]. getMin reads the top pair's min. That takes O(1) all time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **operation** → **stack of [val, min]** (`push -2`): First item: min is -2. _(top = -2, min = -2)_
2. **operation** → **stack of [val, min]** (`push 0`): min(0, -2) = -2 stored with it. _(top = 0, min = -2)_
3. **operation** → **stack of [val, min]** (`push -3`): New minimum -3. _(top = -3, min = -3)_
4. **stack of [val, min]** → **getMin** (`getMin → -3`): Read from the top pair.
5. **operation** → **stack of [val, min]** (`pop`): Top pair is now [0, -2], so the old min comes back. _(top = 0, min = -2)_
6. **getMin** → **output** (`0 -2`): top and getMin in O(1).

## Small example

**Problem** (Medium · LeetCode 155): Implement `push`, `pop`, `top` and `getMin`, all in O(1) time.

**Examples:**

- `push -2, push 0, push -3, getMin → -3`
- `pop, top → 0, getMin → -2`

```java
public class Main {
    static class MinStack {
        private final Deque<int[]> st = new ArrayDeque<>();   // {value, minSoFar}
        void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }
        void pop()       { st.pop(); }
        int top()        { return st.peek()[0]; }
        int getMin()     { return st.peek()[1]; }
    }

    public static void main(String[] args) {
        MinStack ms = new MinStack();
        ms.push(-2); ms.push(0); ms.push(-3);
        System.out.println(ms.getMin());
        ms.pop();
        System.out.println(ms.top() + " " + ms.getMin());
    }
}
```

**Expected output:**

```text
-3
0 -2
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | scan the whole stack in getMin. | O(n) getMin | O(n) |
| Optimal | Push pairs [value, min so far]. getMin reads the top pair's min. | O(1) all | O(n) |

### Key trick

The minimum only changes when you push or pop, so store it with each push.

### Follow-ups interviewers ask

- Max stack with popMax (LeetCode 716)? Needs a TreeMap plus a doubly linked list.
- O(1) extra space? Store differences from the current min (watch overflow).

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Updating a single min variable and losing the old min on pop.
- Using int differences that overflow.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(1) all time and O(n) extra space. A second stack of minimums works too.
</details>

<details><summary>Why not one min variable?</summary>
After popping the current minimum you'd need the previous minimum, which is gone.
</details>

## Quick revision

- **Problem:** Design a stack that also returns its minimum element in O(1).
- **Brute force:** scan the whole stack in getMin. O(n) getMin.
- **Optimal:** Push pairs [value, min so far]. getMin reads the top pair's min. O(1) all time, O(n) space.
- **Key trick:** The minimum only changes when you push or pop, so store it with each push.
