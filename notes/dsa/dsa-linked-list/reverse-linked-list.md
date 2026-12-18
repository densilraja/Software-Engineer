# Reverse Linked List

> **Level:** Beginner · Reverse a singly linked list.

## In one line

Reverse a singly linked list.

## Real-life analogy

A line of people each pointing at the person in front. Walk down the line and ask each person to turn around and point at the person behind instead.

## Why it exists

- **Without it:** the brute force way is to push values onto a stack and write them back. That takes O(n) time and O(n) extra space.
- **With it:** Iterate with prev = null, cur = head: save next, point cur.next to prev, advance both. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **cur** → **next** (`save 2`): [1,2,3]: next = 2 before changing 1.next. _(prev = null, cur = 1, next = 2)_
2. **cur** → **prev** (`1 → null`): Flip, then prev = 1, cur = 2. _(prev = 1, cur = 2, next = 3)_
3. **cur** → **prev** (`2 → 1`): prev = 2, cur = 3. _(prev = 2, cur = 3, next = null)_
4. **cur** → **prev** (`3 → 2`): prev = 3, cur = null: done. _(prev = 3, cur = null)_
5. **prev** → **new head** (`3 → 2 → 1`): prev is the new head.

## Small example

**Problem** (Easy · LeetCode 206 · Blind 75): Given `head`, reverse the list and return the new head.

**Examples:**

- `[1,2,3,4,5]  →  [5,4,3,2,1]`
- `[1,2]        →  [2,1]`
- `[]           →  []`

```java
public class Main {
    static class ListNode {
        int val; ListNode next;
        ListNode(int v) { val = v; }
    }

    static ListNode build(int... vals) {
        ListNode dummy = new ListNode(0), cur = dummy;
        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }
        return dummy.next;
    }

    static String show(ListNode h) {
        StringBuilder sb = new StringBuilder("[");
        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? ", " : "");
        return sb.append("]").toString();
    }

    static ListNode reverse(ListNode head) {
        ListNode prev = null, cur = head;
        while (cur != null) {
            ListNode next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        return prev;
    }

    public static void main(String[] args) {
        System.out.println(show(reverse(build(1, 2, 3, 4, 5))));
        System.out.println(show(reverse(build(1, 2))) + " " + show(reverse(null)));
    }
}
```

**Expected output:**

```text
[5, 4, 3, 2, 1]
[2, 1] []
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | push values onto a stack and write them back. | O(n) | O(n) |
| Optimal | Iterate with prev = null, cur = head: save next, point cur.next to prev, advance both. | O(n) | O(1) |

### Key trick

Save cur.next before you overwrite it.

### Follow-ups interviewers ask

- Reverse between positions left and right (LeetCode 92)?
- Recursive version: head.next.next = head; head.next = null.

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Returning head instead of prev.
- Forgetting to save next first.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. Recursive version: O(n) stack space.
</details>

<details><summary>What's the recursion depth?</summary>
n, so very long lists can overflow the stack; iterative is safer.
</details>

## Quick revision

- **Problem:** Reverse a singly linked list.
- **Brute force:** push values onto a stack and write them back. O(n).
- **Optimal:** Iterate with prev = null, cur = head: save next, point cur.next to prev, advance both. O(n) time, O(1) space.
- **Key trick:** Save cur.next before you overwrite it.
