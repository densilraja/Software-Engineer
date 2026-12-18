# Remove Nth Node From End of List

> **Level:** Intermediate · Delete the n-th node counting from the end, in one pass.

## In one line

Delete the n-th node counting from the end, in one pass.

## Real-life analogy

Holding a stick of length n while walking. When the front of the stick reaches the end of the road, the back of the stick is at the spot you want.

## Why it exists

- **Without it:** the brute force way is to count the length L, then walk L - n steps. That takes O(n) two passes time and O(1) extra space.
- **With it:** Dummy before head. Move fast n + 1 steps, then move fast and slow together until fast is null. slow.next is the node to remove. That takes O(n) one pass time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **dummy → head** → **fast** (`fast moves 3`): [1,2,3,4,5], n = 2: fast at node 3. _(fast = 3, slow = dummy)_
2. **fast** → **slow** (`move together`): fast 4, slow 1; fast 5, slow 2; fast null, slow 3. _(fast = null, slow = 3)_
3. **slow** → **result** (`3.next = 5`): Skip node 4. _(removed = 4)_
4. **dummy → head** → **result** (`[1,2,3,5]`): dummy.next is the head.

## Small example

**Problem** (Medium · LeetCode 19 · Blind 75): Given `head` and `n`, remove the n-th node from the end and return the head.

**Examples:**

- `[1,2,3,4,5], n = 2  →  [1,2,3,5]`
- `[1], n = 1          →  []`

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

    static ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode fast = dummy, slow = dummy;
        for (int i = 0; i <= n; i++) fast = fast.next;
        while (fast != null) { fast = fast.next; slow = slow.next; }
        slow.next = slow.next.next;
        return dummy.next;
    }

    public static void main(String[] args) {
        System.out.println(show(removeNthFromEnd(build(1, 2, 3, 4, 5), 2)));
        System.out.println(show(removeNthFromEnd(build(1), 1)) + " " + show(removeNthFromEnd(build(1, 2), 2)));
    }
}
```

**Expected output:**

```text
[1, 2, 3, 5]
[] [2]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | count the length L, then walk L - n steps. | O(n) two passes | O(1) |
| Optimal | Dummy before head. Move fast n + 1 steps, then move fast and slow together until fast is null. slow.next is the node to remove. | O(n) one pass | O(1) |

### Key trick

The gap between the two pointers stays n + 1, and the dummy handles removing the head.

### Follow-ups interviewers ask

- Return the k-th node from the end only? Same with gap k.
- Swap nodes (LeetCode 1721)? Find k-th from start and end.

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Starting from head instead of dummy (fails when removing the head).
- Gap of n instead of n + 1.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) one pass time and O(1) extra space.
</details>

<details><summary>Why n + 1 steps?</summary>
slow must stop at the node before the one to delete.
</details>

## Quick revision

- **Problem:** Delete the n-th node counting from the end, in one pass.
- **Brute force:** count the length L, then walk L - n steps. O(n) two passes.
- **Optimal:** Dummy before head. Move fast n + 1 steps, then move fast and slow together until fast is null. slow.next is the node to remove. O(n) one pass time, O(1) space.
- **Key trick:** The gap between the two pointers stays n + 1, and the dummy handles removing the head.
