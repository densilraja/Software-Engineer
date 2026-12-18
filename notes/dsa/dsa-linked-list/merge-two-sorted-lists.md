# Merge Two Sorted Lists

> **Level:** Beginner · Merge two sorted lists into one sorted list.

## In one line

Merge two sorted lists into one sorted list.

## Real-life analogy

Two sorted piles of exam papers by roll number. Keep taking the top paper with the smaller roll number and put it on one combined pile.

## Why it exists

- **Without it:** the brute force way is to collect all values, sort, build a new list. That takes O((m + n) log(m + n)) time and O(m + n) extra space.
- **With it:** Dummy tail; attach the smaller head and advance it; attach the leftover list at the end. That takes O(m + n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **list a** → **merged tail** (`1 (a)`): 1 <= 1: take from a on ties. _(a = 2, b = 1, merged = [1])_
2. **list b** → **merged tail** (`1 (b)`): 2 > 1: take from b. _(b = 3, merged = [1,1])_
3. **list a** → **merged tail** (`2, then b 3`): Alternate by smaller value. _(a = 4, b = 4, merged = [1,1,2,3])_
4. **list a** → **merged tail** (`4 (a)`): a is empty now. _(a = null, merged = [1,1,2,3,4])_
5. **list b** → **dummy.next** (`attach [4]`): Leftover b is linked in one step. _(merged = [1,1,2,3,4,4])_

## Small example

**Problem** (Easy · LeetCode 21 · Blind 75): Given heads `list1` and `list2` sorted ascending, splice them into one sorted list and return its head.

**Examples:**

- `[1,2,4] and [1,3,4]  →  [1,1,2,3,4,4]`
- `[] and [0]           →  [0]`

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

    static ListNode merge(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0), tail = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = a != null ? a : b;
        return dummy.next;
    }

    public static void main(String[] args) {
        System.out.println(show(merge(build(1, 2, 4), build(1, 3, 4))));
        System.out.println(show(merge(null, build(0))));
    }
}
```

**Expected output:**

```text
[1, 1, 2, 3, 4, 4]
[0]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | collect all values, sort, build a new list. | O((m + n) log(m + n)) | O(m + n) |
| Optimal | Dummy tail; attach the smaller head and advance it; attach the leftover list at the end. | O(m + n) | O(1) |

### Key trick

When one list runs out, attach the whole other list in one step.

### Follow-ups interviewers ask

- Merge K sorted lists? Use a heap.
- Merge sort on a linked list (LeetCode 148)? Split with fast/slow, merge with this.

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Forgetting the leftover tail.
- Creating new nodes instead of re-linking (allowed, but more memory).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m + n) time and O(1) extra space.
</details>

<details><summary>Is this stable?</summary>
Yes if you take from list1 on ties (<=).
</details>

## Quick revision

- **Problem:** Merge two sorted lists into one sorted list.
- **Brute force:** collect all values, sort, build a new list. O((m + n) log(m + n)).
- **Optimal:** Dummy tail; attach the smaller head and advance it; attach the leftover list at the end. O(m + n) time, O(1) space.
- **Key trick:** When one list runs out, attach the whole other list in one step.
