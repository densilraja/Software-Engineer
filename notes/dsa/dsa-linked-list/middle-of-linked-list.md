# Middle of the Linked List

> **Level:** Beginner · Return the middle node of a linked list (the second middle when the length is even).

## In one line

Return the middle node of a linked list (the second middle when the length is even).

## Real-life analogy

Two friends walk the same road. One walks, the other jogs at double speed. When the jogger reaches the end, the walker is exactly halfway.

## Why it exists

- **Without it:** the brute force way is to count the nodes, then walk count / 2 steps. That takes O(n) time and O(1) extra space.
- **With it:** Slow and fast pointers: slow = slow.next, fast = fast.next.next while fast and fast.next exist. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **1→2→3→4→5** (`both at 1`): Start at the head. _(slow = 1, fast = 1)_
2. **slow (1 step)** → **1→2→3→4→5** (`slow → 2, fast → 3`): First move. _(slow = 2, fast = 3)_
3. **fast (2 steps)** → **1→2→3→4→5** (`slow → 3, fast → 5`): Second move. _(slow = 3, fast = 5)_
4. **fast (2 steps)** (`fast.next == null`): Fast is on the last node, so stop.
5. **slow (1 step)** → **Answer** (`3`): Slow is on the middle node.

## Small example

**Problem** (Easy · LeetCode 876): Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second one.

**Examples:**

- `1→2→3→4→5    →  3`
- `1→2→3→4→5→6  →  4`

```java
public class Main {
    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }

    static ListNode build(int... vals) {
        ListNode dummy = new ListNode(0), cur = dummy;
        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }
        return dummy.next;
    }

    static ListNode middleNode(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    public static void main(String[] args) {
        System.out.println(middleNode(build(1, 2, 3, 4, 5)).val);
        System.out.println(middleNode(build(1, 2, 3, 4, 5, 6)).val);
    }
}
```

**Expected output:**

```text
3
4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | count the nodes, then walk count / 2 steps. | O(n) | O(1) |
| Optimal | Slow and fast pointers: slow = slow.next, fast = fast.next.next while fast and fast.next exist. | O(n) | O(1) |

### Key trick

Fast covers twice the distance, so when it finishes, slow has covered half.

### Follow-ups interviewers ask

- First middle for even length? Loop while fast.next != null && fast.next.next != null.
- Used inside: palindrome linked list, merge sort on a list, reorder list.

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Checking fast.next.next without checking fast.next first (NullPointerException).
- Returning the first middle when the problem asks for the second.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. One pass.
</details>

<details><summary>Why is one pass better than counting?</summary>
Both are O(n) and do about the same number of steps. The slow/fast version needs only one traversal and never needs the length, which is handy when the list is long or you are combining it with other work in the same loop.
</details>

## Quick revision

- **Problem:** Return the middle node of a linked list (the second middle when the length is even).
- **Brute force:** count the nodes, then walk count / 2 steps. O(n).
- **Optimal:** Slow and fast pointers: slow = slow.next, fast = fast.next.next while fast and fast.next exist. O(n) time, O(1) space.
- **Key trick:** Fast covers twice the distance, so when it finishes, slow has covered half.
