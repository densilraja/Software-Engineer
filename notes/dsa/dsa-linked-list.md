# DSA: Linked List

> **Level:** Intermediate · A linked list is a chain of nodes where each node holds a value and a pointer to the next node. Most problems are about changing those pointers in the right order without losing part of the chain.

## In one line

A linked list is a chain of nodes where each node holds a value and a pointer to the next node. Most problems are about changing those pointers in the right order without losing part of the chain.

## Real-life analogy

A treasure hunt where each clue tells you where the next clue is hidden. To insert a new clue you change one clue's directions; but if you change them before noting the old directions, the rest of the hunt is lost.

## Why it exists

- **Without it:** you copy values into an array, solve there and rebuild: O(n) extra memory, and interviewers usually forbid it.
- **With it:** you rewire pointers in place with O(1) extra memory, using a dummy head so the first node isn't a special case and fast/slow pointers to find positions in one pass.

## How it works

Each numbered step below matches one move in the animation above.

1. **slow** → **list** (`both at 1`): Start together at the head. _(slow = 1, fast = 1)_
2. **fast** → **list** (`slow 2, fast 3`): Fast moves twice as far. _(slow = 2, fast = 3)_
3. **fast** → **list** (`slow 3, fast 5`): fast.next is null now. _(slow = 3, fast = 5)_
4. **slow** → **middle** (`3`): When fast reaches the end, slow is halfway.

## Small example

The three tools: a dummy node before the head, the prev/cur/next reversal, and fast/slow pointers.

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

    static ListNode middle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
        return slow;
    }

    static ListNode removeValue(ListNode head, int val) {
        ListNode dummy = new ListNode(0);       // dummy head: no special case for the first node
        dummy.next = head;
        for (ListNode cur = dummy; cur.next != null; )
            if (cur.next.val == val) cur.next = cur.next.next; else cur = cur.next;
        return dummy.next;
    }

    public static void main(String[] args) {
        System.out.println(middle(build(1, 2, 3, 4, 5)).val);
        System.out.println(show(removeValue(build(6, 1, 6, 2, 6), 6)));
    }
}
```

**Expected output:**

```text
3
[1, 2]
```

## Hands-on: more code and commands

### How to recognise this pattern

- The input is a ListNode head.
- "In place" or O(1) extra memory on a list.
- Middle of the list, k-th from the end, or cycle detection (fast/slow).
- Reverse all or part of a list.
- Merge sorted lists, or design a cache with O(1) moves (doubly linked list + HashMap).

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Reverse Linked List](#lesson=dsa-linked-list/reverse-linked-list) | Easy | Iterate with prev = null, cur = head: save next, point cur.next to prev, advance both. |
| 2 | [Merge Two Sorted Lists](#lesson=dsa-linked-list/merge-two-sorted-lists) | Easy | Dummy tail; attach the smaller head and advance it; attach the leftover list at the end. |
| 3 | [Linked List Cycle](#lesson=dsa-linked-list/linked-list-cycle) | Easy | slow moves 1, fast moves 2. If they meet, there's a cycle; if fast hits null, there isn't. |
| 4 | [Middle of the Linked List](#lesson=dsa-linked-list/middle-of-linked-list) | Easy | Slow and fast pointers: slow = slow.next, fast = fast.next.next while fast and fast.next exist. |
| 5 | [Reorder List](#lesson=dsa-linked-list/reorder-list) | Medium | 1) fast/slow to find the middle; 2) reverse the second half; 3) merge alternately. |
| 6 | [Remove Nth Node From End of List](#lesson=dsa-linked-list/remove-nth-from-end) | Medium | Dummy before head. Move fast n + 1 steps, then move fast and slow together until fast is null. slow.next is the node to remove. |
| 7 | [Copy List with Random Pointer](#lesson=dsa-linked-list/copy-list-random-pointer) | Medium | Pass 1: map each old node to a new node. Pass 2: copy.next = map(old.next), copy.random = map(old.random). |
| 8 | [Add Two Numbers](#lesson=dsa-linked-list/add-two-numbers) | Medium | Walk both lists with carry; node value = sum % 10, carry = sum / 10; keep going while either list or carry remains. |
| 9 | [Find the Duplicate Number](#lesson=dsa-linked-list/find-duplicate-number) | Medium | i → nums[i] forms a linked list with a cycle. Floyd: find the meeting point, then reset one pointer to 0 and move both by 1 until they meet. |
| 10 | [LRU Cache](#lesson=dsa-linked-list/lru-cache) | Medium | HashMap key → node; doubly linked list ordered by recency with dummy head and tail. get/put move the node to the front; evict tail.prev. |
| 11 | [Merge K Sorted Lists](#lesson=dsa-linked-list/merge-k-sorted-lists) | Hard | PriorityQueue of the k heads by value. Pop the smallest, attach it, push its next. |
| 12 | [Reverse Nodes in k-Group](#lesson=dsa-linked-list/reverse-nodes-k-group) | Hard | groupPrev starts at a dummy. Find the k-th node; if missing, stop. Reverse the block, link groupPrev to the new first, and move groupPrev to the old first. |

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Losing the rest of the list by overwriting next before saving it.
- Null pointer on fast.next.next (check fast != null && fast.next != null).
- Special-casing the head instead of using a dummy node.
- Returning the old head after reversing.

## Interview corner

<details><summary>Why use a dummy node?</summary>
Inserting or deleting at the head becomes the same code as anywhere else, and dummy.next is always the real head at the end.
</details>

<details><summary>Array vs linked list?</summary>
Arrays give O(1) random access and better cache use. Linked lists give O(1) insert/delete when you already hold the node, but O(n) access by index.
</details>

## Quick revision

- **Reverse:** next = cur.next; cur.next = prev; prev = cur; cur = next.
- **Middle:** slow moves 1, fast moves 2.
- **Cycle:** fast and slow meet if there is a cycle (Floyd).
- **Dummy head:** removes the special case for the first node.
