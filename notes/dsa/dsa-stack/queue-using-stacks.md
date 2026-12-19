# Implement Queue using Stacks

> **Level:** Beginner · Build a FIFO queue using only two LIFO stacks, with amortized O(1) operations.

## In one line

Build a FIFO queue using only two LIFO stacks, with amortized O(1) operations.

## Real-life analogy

Plates stacked in a box (in-stack). When you need the oldest plate, tip the whole pile into a second box (out-stack): now the oldest plate is on top. Keep serving from the second box until it is empty.

## Why it exists

- **Without it:** the brute force way is to on every pop, move everything to a second stack, pop, and move it all back. That takes O(n) per pop time and O(n) extra space.
- **With it:** Two stacks: push goes to in. For pop/peek, if out is empty, move all of in to out (reversing the order), then use out's top. That takes amortized O(1) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **push(x)** → **in-stack** (`push 1, push 2`): Both go on the in-stack; 2 is on top. _(in = [1, 2], out = [])_
2. **in-stack** → **out-stack** (`move all`): peek(): out is empty, so pour in into out. Now 1 is on top. _(in = [], out = [2, 1])_
3. **out-stack** → **pop() / peek()** (`peek → 1, pop → 1`): The oldest element comes out first. _(out = [2])_
4. **push(x)** → **in-stack** (`push 3`): New items still go to in. _(in = [3], out = [2])_
5. **out-stack** → **pop() / peek()** (`pop → 2`): out is not empty, so no refill. _(out = [])_
6. **in-stack** → **out-stack** (`move 3, pop → 3`): out is empty again: refill, then pop. _(in = [], out = [])_

## Small example

**Problem** (Easy · LeetCode 232): Implement `MyQueue` with push, pop, peek and empty using only stack operations (push to top, peek/pop from top, size, isEmpty).

**Examples:**

- `push(1), push(2), peek() → 1, pop() → 1, empty() → false`

```java
public class Main {
    static class MyQueue {
        private final Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
        void push(int x) { in.push(x); }
        int pop() { peek(); return out.pop(); }
        int peek() {
            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
            return out.peek();
        }
        boolean empty() { return in.isEmpty() && out.isEmpty(); }
    }

    public static void main(String[] args) {
        MyQueue q = new MyQueue();
        q.push(1); q.push(2);
        System.out.println(q.peek());
        System.out.println(q.pop());
        q.push(3);
        System.out.println(q.pop() + " " + q.pop() + " " + q.empty());
    }
}
```

**Expected output:**

```text
1
1
2 3 true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | on every pop, move everything to a second stack, pop, and move it all back. | O(n) per pop | O(n) |
| Optimal | Two stacks: push goes to in. For pop/peek, if out is empty, move all of in to out (reversing the order), then use out's top. | amortized O(1) | O(n) |

### Key trick

Only refill the out-stack when it is empty; otherwise its order is already correct.

### Follow-ups interviewers ask

- Why amortized and not worst case? One pop can move n elements, but that cost is paid once per element.
- In Java, use ArrayDeque as a stack (push/pop), not the old synchronized Stack class.

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Moving elements back and forth on every call.
- Refilling out while it still has elements, which breaks the order.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
amortized O(1) time and O(n) extra space. Each element moves from in to out at most once.
</details>

<details><summary>What does amortized O(1) mean here?</summary>
Over any sequence of n operations, the total work is O(n), so the average cost per operation is O(1) even if one pop is expensive.
</details>

## Quick revision

- **Problem:** Build a FIFO queue using only two LIFO stacks, with amortized O(1) operations.
- **Brute force:** on every pop, move everything to a second stack, pop, and move it all back. O(n) per pop.
- **Optimal:** Two stacks: push goes to in. For pop/peek, if out is empty, move all of in to out (reversing the order), then use out's top. amortized O(1) time, O(n) space.
- **Key trick:** Only refill the out-stack when it is empty; otherwise its order is already correct.
