# Reorder List

> **Level:** Intermediate · Reorder L0 → L1 → ... → Ln into L0 → Ln → L1 → Ln-1 → ...

## In one line

Reorder L0 → L1 → ... → Ln into L0 → Ln → L1 → Ln-1 → ...

## Real-life analogy

Shuffling a deck by taking one card from the top, then one from the bottom, then the next from the top, and so on.

## Why it exists

- **Without it:** the brute force way is to put nodes in an array and relink with two indices. That takes O(n) time and O(n) extra space.
- **With it:** 1) fast/slow to find the middle; 2) reverse the second half; 3) merge alternately. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **find middle** → **find middle** (`slow at 3`): [1,2,3,4,5]: middle is 3. _(first = [1,2,3], second = [4,5])_
2. **find middle** → **reverse 2nd half** (`cut after 3`): First half ends at 3.
3. **reverse 2nd half** → **weave halves** (`[5,4]`): Reverse the second half. _(second = [5,4])_
4. **weave halves** → **weave halves** (`1,5,2,4,3`): Take one from each half in turn. _(result = [1,5,2,4,3])_
5. **weave halves** → **result** (`[1,5,2,4,3]`): In place, O(1) extra memory.

## Small example

**Problem** (Medium · LeetCode 143 · Blind 75): Reorder the list in place to L0, Ln, L1, Ln-1, L2, Ln-2, ...

**Examples:**

- `[1,2,3,4]    →  [1,4,2,3]`
- `[1,2,3,4,5]  →  [1,5,2,4,3]`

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

    static void reorder(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) { slow = slow.next; fast = fast.next.next; }
        ListNode prev = null, cur = slow.next;
        slow.next = null;                                   // cut
        while (cur != null) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }
        for (ListNode a = head, b = prev; b != null; ) {     // weave
            ListNode an = a.next, bn = b.next;
            a.next = b; b.next = an;
            a = an; b = bn;
        }
    }

    public static void main(String[] args) {
        ListNode a = build(1, 2, 3, 4), b = build(1, 2, 3, 4, 5);
        reorder(a); reorder(b);
        System.out.println(show(a) + " " + show(b));
    }
}
```

**Expected output:**

```text
[1, 4, 2, 3] [1, 5, 2, 4, 3]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | put nodes in an array and relink with two indices. | O(n) | O(n) |
| Optimal | 1) fast/slow to find the middle; 2) reverse the second half; 3) merge alternately. | O(n) | O(1) |

### Key trick

It's three easy problems glued together.

### Follow-ups interviewers ask

- Palindrome Linked List (LeetCode 234)? Same middle + reverse, then compare.
- Odd Even Linked List (LeetCode 328)?

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Not cutting the first half (slow.next = null), which creates a cycle.
- Weaving in the wrong order.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why reverse the second half?</summary>
So you can walk it from the end towards the middle with a normal next pointer.
</details>

## Quick revision

- **Problem:** Reorder L0 → L1 → ... → Ln into L0 → Ln → L1 → Ln-1 → ...
- **Brute force:** put nodes in an array and relink with two indices. O(n).
- **Optimal:** 1) fast/slow to find the middle; 2) reverse the second half; 3) merge alternately. O(n) time, O(1) space.
- **Key trick:** It's three easy problems glued together.
