# Reverse Nodes in k-Group

> **Level:** Advanced · Reverse every block of k nodes; leave a shorter last block as it is.

## In one line

Reverse every block of k nodes; leave a shorter last block as it is.

## Real-life analogy

Flipping a row of cards in groups of three. If fewer than three cards are left at the end, leave them face up as they are.

## Why it exists

- **Without it:** the brute force way is to copy blocks into arrays, reverse, rebuild. That takes O(n) time and O(n) extra space.
- **With it:** groupPrev starts at a dummy. Find the k-th node; if missing, stop. Reverse the block, link groupPrev to the new first, and move groupPrev to the old first. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **groupPrev** → **find k-th node** (`k-th = 3`): [1,2,3,4,5], k = 3: a full block exists. _(block = [1,2,3], list = [1,2,3,4,5])_
2. **find k-th node** → **reverse block** (`reverse 1,2,3`): prev starts at 4, so 1 ends up pointing to 4. _(list = [3,2,1,4,5])_
3. **reverse block** → **groupPrev** (`groupPrev = 1`): The old first is now the block's tail. _(block = [4,5])_
4. **groupPrev** → **find k-th node** (`only 2 left`): No k-th node: stop.
5. **find k-th node** → **result** (`[3,2,1,4,5]`): Leftover 4, 5 unchanged.

## Small example

**Problem** (Hard · LeetCode 25): Given `head` and `k`, reverse the nodes k at a time and return the modified list. Leftover nodes (fewer than k) stay in order.

**Examples:**

- `[1,2,3,4,5], k = 2  →  [2,1,4,3,5]`
- `[1,2,3,4,5], k = 3  →  [3,2,1,4,5]`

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

    static ListNode reverseKGroup(ListNode head, int k) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode groupPrev = dummy;
        while (true) {
            ListNode kth = groupPrev;
            for (int i = 0; i < k && kth != null; i++) kth = kth.next;
            if (kth == null) break;                         // fewer than k left
            ListNode groupNext = kth.next, prev = groupNext, cur = groupPrev.next;
            while (cur != groupNext) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }
            ListNode oldFirst = groupPrev.next;
            groupPrev.next = kth;
            groupPrev = oldFirst;
        }
        return dummy.next;
    }

    public static void main(String[] args) {
        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 2)));
        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 3)));
    }
}
```

**Expected output:**

```text
[2, 1, 4, 3, 5]
[3, 2, 1, 4, 5]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | copy blocks into arrays, reverse, rebuild. | O(n) | O(n) |
| Optimal | groupPrev starts at a dummy. Find the k-th node; if missing, stop. Reverse the block, link groupPrev to the new first, and move groupPrev to the old first. | O(n) | O(1) |

### Key trick

Reverse with prev initialised to the node after the block, so the block's tail links up automatically.

### Follow-ups interviewers ask

- Swap Nodes in Pairs (LeetCode 24) is k = 2.
- Reverse alternate k groups?

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Reversing the last short block.
- Losing the connection to the next group.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why start prev at groupNext?</summary>
After reversing, the old first node becomes the block's last node and should point to the next group.
</details>

## Quick revision

- **Problem:** Reverse every block of k nodes; leave a shorter last block as it is.
- **Brute force:** copy blocks into arrays, reverse, rebuild. O(n).
- **Optimal:** groupPrev starts at a dummy. Find the k-th node; if missing, stop. Reverse the block, link groupPrev to the new first, and move groupPrev to the old first. O(n) time, O(1) space.
- **Key trick:** Reverse with prev initialised to the node after the block, so the block's tail links up automatically.
