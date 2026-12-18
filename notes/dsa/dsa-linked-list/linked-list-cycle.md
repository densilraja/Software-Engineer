# Linked List Cycle

> **Level:** Beginner · Detect whether a linked list loops back on itself.

## In one line

Detect whether a linked list loops back on itself.

## Real-life analogy

Two runners on a track. If the track is a loop, the faster runner eventually laps the slower one. If it's a straight road, the fast runner just reaches the end.

## Why it exists

- **Without it:** the brute force way is to store visited nodes in a HashSet. That takes O(n) time and O(n) extra space.
- **With it:** slow moves 1, fast moves 2. If they meet, there's a cycle; if fast hits null, there isn't. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **slow (1 step)** → **list with loop** (`slow 2, fast 0`): After one move. _(slow = 2, fast = 0)_
2. **fast (2 steps)** → **list with loop** (`slow 0, fast 2`): fast went -4 → 2 through the back link. _(slow = 0, fast = 2)_
3. **fast (2 steps)** → **list with loop** (`slow -4, fast -4`): Same node. _(slow = -4, fast = -4)_
4. **list with loop** → **cycle?** (`true`): They met, so there is a cycle.

## Small example

**Problem** (Easy · LeetCode 141 · Blind 75): Given `head`, return `true` if some node's next points back to an earlier node.

**Examples:**

- `[3,2,0,-4], tail connects to index 1  →  true`
- `[1], no cycle                        →  false`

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

    static boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        ListNode h = build(3, 2, 0, -4);
        h.next.next.next.next = h.next;            // -4 points back to 2
        System.out.println(hasCycle(h) + " " + hasCycle(build(1)) + " " + hasCycle(build(1, 2, 3)));
    }
}
```

**Expected output:**

```text
true false false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | store visited nodes in a HashSet. | O(n) | O(n) |
| Optimal | slow moves 1, fast moves 2. If they meet, there's a cycle; if fast hits null, there isn't. | O(n) | O(1) |

### Key trick

Inside a cycle the gap shrinks by one each step, so they must meet.

### Follow-ups interviewers ask

- Where does the cycle start (LeetCode 142)? After meeting, move one pointer to head and step both by 1; they meet at the start.
- Cycle length? Keep one pointer still and count steps around.

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Comparing values instead of node references.
- Not checking fast.next before fast.next.next.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why does the cycle-start trick work?</summary>
If the distance from head to the start is a, then the meeting point is a steps (mod cycle length) before the start, so walking a steps from both reaches it.
</details>

## Quick revision

- **Problem:** Detect whether a linked list loops back on itself.
- **Brute force:** store visited nodes in a HashSet. O(n).
- **Optimal:** slow moves 1, fast moves 2. If they meet, there's a cycle; if fast hits null, there isn't. O(n) time, O(1) space.
- **Key trick:** Inside a cycle the gap shrinks by one each step, so they must meet.
