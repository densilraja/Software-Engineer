# DSA: Stack

> **Level:** Intermediate · A stack gives you the most recently added item first (LIFO). A monotonic stack keeps its items in increasing or decreasing order, popping anything that breaks the order, which answers 'next greater/smaller' questions in one pass.

## In one line

A stack gives you the most recently added item first (LIFO). A monotonic stack keeps its items in increasing or decreasing order, popping anything that breaks the order, which answers 'next greater/smaller' questions in one pass.

## Real-life analogy

A pile of plates in a canteen. You put a plate on top and take one from the top. The plate you put last is the first one you use.

## Why it exists

- **Without it:** for every element you scan to the right to find the next bigger one: O(n²). Bracket matching needs messy counters that break with mixed bracket types.
- **With it:** each element is pushed once and popped once, so next-greater problems run in O(n), and the top of the stack always holds the bracket that must close next.

## How it works

Each numbered step below matches one move in the animation above.

1. **next index i** → **stack (decreasing)** (`push 2, push 1`): 1 is smaller than 2, both wait. _(i = 1, stack = [2, 1], res = [-1,-1,-1,-1,-1])_
2. **stack (decreasing)** → **pop smaller** (`2 pops 1`): a[2] = 2 is greater than 1, so res[1] = 2. _(i = 2, stack = [2, 2], res = [-1,2,-1,-1,-1])_
3. **stack (decreasing)** → **pop smaller** (`4 pops 2, 2`): res[2] = 4 and res[0] = 4. _(i = 3, stack = [4], res = [4,2,4,-1,-1])_
4. **next index i** → **stack (decreasing)** (`push 3`): 3 is smaller than 4, it waits. _(i = 4, stack = [4, 3])_
5. **stack (decreasing)** → **result** (`[4, 2, 4, -1, -1]`): Whatever is left never found a bigger value.

## Small example

In Java, use ArrayDeque as a stack (push, pop, peek). The legacy Stack class is synchronized and slower.

```java
public class Main {
    // Next greater element to the right for every index (-1 if none)
    static int[] nextGreater(int[] a) {
        int[] res = new int[a.length];
        Arrays.fill(res, -1);
        Deque<Integer> st = new ArrayDeque<>();     // indices, values decreasing
        for (int i = 0; i < a.length; i++) {
            while (!st.isEmpty() && a[st.peek()] < a[i]) res[st.pop()] = a[i];
            st.push(i);
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(nextGreater(new int[]{2, 1, 2, 4, 3})));
        Deque<Character> st = new ArrayDeque<>();
        for (char c : "abc".toCharArray()) st.push(c);
        StringBuilder sb = new StringBuilder();
        while (!st.isEmpty()) sb.append(st.pop());
        System.out.println(sb);                   // reversed: LIFO
    }
}
```

**Expected output:**

```text
[4, 2, 4, -1, -1]
cba
```

## Hands-on: more code and commands

### How to recognise this pattern

- Matching pairs: brackets, tags, open/close events.
- Next greater, next smaller, previous greater, 'how many days until warmer'.
- Evaluate or parse an expression (postfix, nested calls, decode strings).
- Undo, back navigation, or 'remove adjacent duplicates'.
- Largest rectangle or area bounded by the nearest smaller bar.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Valid Parentheses](#lesson=dsa-stack/valid-parentheses) | Easy | Push each opener. On a closer, the stack must be non-empty and its top must be the matching opener. |
| 2 | [Next Greater Element I](#lesson=dsa-stack/next-greater-element) | Easy | Monotonic stack over nums2 fills map[value] = next greater. Then answer nums1 from the map. |
| 3 | [Implement Queue using Stacks](#lesson=dsa-stack/queue-using-stacks) | Easy | Two stacks: push goes to in. For pop/peek, if out is empty, move all of in to out (reversing the order), then use out's top. |
| 4 | [Implement Stack using Queues](#lesson=dsa-stack/stack-using-queues) | Easy | One queue: after offer(x), poll and re-offer the previous size elements, so x moves to the front. pop and top are then O(1). |
| 5 | [Min Stack](#lesson=dsa-stack/min-stack) | Medium | Push pairs [value, min so far]. getMin reads the top pair's min. |
| 6 | [Evaluate Reverse Polish Notation](#lesson=dsa-stack/evaluate-rpn) | Medium | Stack: number → push; operator → b = pop, a = pop, push a op b. |
| 7 | [Generate Parentheses](#lesson=dsa-stack/generate-parentheses) | Medium | Backtracking with counts: add '(' if open < n, add ')' if close < open. The current string acts as a stack. |
| 8 | [Daily Temperatures](#lesson=dsa-stack/daily-temperatures) | Medium | Stack of indices with decreasing temperatures. A warmer day pops colder days and sets ans[j] = i - j. |
| 9 | [Car Fleet](#lesson=dsa-stack/car-fleet) | Medium | Sort cars by position descending. Time = (target - pos) / speed. A car forms a new fleet only if its time is greater than the fleet ahead (top of stack). |
| 10 | [Largest Rectangle in Histogram](#lesson=dsa-stack/largest-rectangle-histogram) | Hard | Stack of indices with increasing heights. When a shorter bar arrives, pop: height = h[pop], width = i - newTop - 1. Add a 0 sentinel at the end. |

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Using java.util.Stack instead of ArrayDeque.
- Calling pop or peek on an empty stack (check isEmpty first).
- Storing values when you need indices to compute distances.
- Choosing the wrong monotonic order (decreasing for next greater, increasing for next smaller).

## Interview corner

<details><summary>Why is a monotonic stack O(n) even with a while loop inside a for loop?</summary>
Each index is pushed once and popped at most once, so the total work over the whole run is at most 2n.
</details>

<details><summary>Why prefer ArrayDeque over Stack in Java?</summary>
Stack extends Vector, so every call is synchronized. ArrayDeque is faster and the Java docs recommend it.
</details>

## Quick revision

- **LIFO:** the last item pushed is the first popped.
- **Monotonic decreasing stack:** finds the next greater element.
- **Monotonic increasing stack:** finds the next smaller element.
- **Java:** Deque<Integer> st = new ArrayDeque<>(); push, pop, peek.
