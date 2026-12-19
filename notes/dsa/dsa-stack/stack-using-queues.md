# Implement Stack using Queues

> **Level:** Beginner · Build a LIFO stack using only a FIFO queue.

## In one line

Build a LIFO stack using only a FIFO queue.

## Real-life analogy

A single-file ticket queue where the newest arrival should be served first. Each time someone joins, everyone in front of them walks around to the back, so the newcomer ends up at the front.

## Why it exists

- **Without it:** the brute force way is to two queues: on pop, move n-1 elements to the other queue and take the last one. That takes O(n) per pop time and O(n) extra space.
- **With it:** One queue: after offer(x), poll and re-offer the previous size elements, so x moves to the front. pop and top are then O(1). That takes O(n) push, O(1) pop time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **push(x)** → **queue (front → back)** (`push 1`): Queue is [1]. _(queue = [1])_
2. **push(x)** → **queue (front → back)** (`push 2`): Queue is [1, 2]: 2 is at the back. _(queue = [1, 2])_
3. **queue (front → back)** → **rotate size-1** (`move 1 to back`): Rotate once: [2, 1]. The newest is at the front. _(queue = [2, 1])_
4. **push(x)** → **queue (front → back)** (`push 3 + rotate 2`): [2,1,3] becomes [3,2,1]. _(queue = [3, 2, 1])_
5. **queue (front → back)** → **pop() / top()** (`top → 3, pop → 3`): The front is the most recent push. _(queue = [2, 1])_

## Small example

**Problem** (Easy · LeetCode 225): Implement `MyStack` with push, pop, top and empty using only queue operations (offer to back, peek/poll from front, size, isEmpty).

**Examples:**

- `push(1), push(2), top() → 2, pop() → 2, empty() → false`

```java
public class Main {
    static class MyStack {
        private final Queue<Integer> q = new ArrayDeque<>();
        void push(int x) {
            q.offer(x);
            for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll());
        }
        int pop() { return q.poll(); }
        int top() { return q.peek(); }
        boolean empty() { return q.isEmpty(); }
    }

    public static void main(String[] args) {
        MyStack s = new MyStack();
        s.push(1); s.push(2); s.push(3);
        System.out.println(s.top());
        System.out.println(s.pop() + " " + s.pop());
        System.out.println(s.empty());
    }
}
```

**Expected output:**

```text
3
3 2
false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | two queues: on pop, move n-1 elements to the other queue and take the last one. | O(n) per pop | O(n) |
| Optimal | One queue: after offer(x), poll and re-offer the previous size elements, so x moves to the front. pop and top are then O(1). | O(n) push, O(1) pop | O(n) |

### Key trick

Pay the cost at push time by rotating once; then the front of the queue is always the stack's top.

### Follow-ups interviewers ask

- Which side should be cheap? Choose based on whether pushes or pops are more frequent.
- Can a queue-based stack be amortized O(1)? Not with plain queues; stacks from queues are inherently O(n) on one side.

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Rotating size times instead of size - 1 times (the new element ends up at the back again).
- Using Deque methods like pollLast, which breaks the 'queue only' rule.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) push, O(1) pop time and O(n) extra space.
</details>

<details><summary>Why rotate size - 1 elements?</summary>
Before the push there were size - 1 older elements. Moving each of them behind the new one leaves the new element at the front.
</details>

## Quick revision

- **Problem:** Build a LIFO stack using only a FIFO queue.
- **Brute force:** two queues: on pop, move n-1 elements to the other queue and take the last one. O(n) per pop.
- **Optimal:** One queue: after offer(x), poll and re-offer the previous size elements, so x moves to the front. pop and top are then O(1). O(n) push, O(1) pop time, O(n) space.
- **Key trick:** Pay the cost at push time by rotating once; then the front of the queue is always the stack's top.
