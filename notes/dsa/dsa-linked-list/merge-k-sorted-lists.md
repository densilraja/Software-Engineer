# Merge K Sorted Lists

> **Level:** Advanced · Merge k sorted lists into one sorted list.

## In one line

Merge k sorted lists into one sorted list.

## Real-life analogy

k checkout queues sorted by token number. A supervisor always calls the smallest token at the front of any queue.

## Why it exists

- **Without it:** the brute force way is to collect every value, sort, rebuild. That takes O(N log N) time and O(N) extra space.
- **With it:** PriorityQueue of the k heads by value. Pop the smallest, attach it, push its next. That takes O(N log k) time and O(k) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **k list heads** → **min-heap** (`heap {1, 1, 2}`): Push the three heads. _(heap = {1,1,2}, out = [])_
2. **min-heap** → **merged tail** (`pop 1, push 4`): From list 1. _(heap = {1,2,4}, out = [1])_
3. **min-heap** → **merged tail** (`pop 1, push 3`): From list 2. _(heap = {2,3,4}, out = [1,1])_
4. **min-heap** → **merged tail** (`pop 2, 3, 4, 4`): Each pop pushes that list's next node. _(heap = {5,6}, out = [1,1,2,3,4,4])_
5. **merged tail** → **result** (`[1,1,2,3,4,4,5,6]`): Heap empties. _(heap = {})_

## Small example

**Problem** (Hard · LeetCode 23 · Blind 75): Given an array of k sorted linked lists, merge them into one sorted list.

**Examples:**

- `[[1,4,5],[1,3,4],[2,6]]  →  [1,1,2,3,4,4,5,6]`
- `[]                       →  []`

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

    static ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);
        for (ListNode l : lists) if (l != null) pq.add(l);
        ListNode dummy = new ListNode(0), tail = dummy;
        while (!pq.isEmpty()) {
            ListNode n = pq.poll();
            tail.next = n; tail = n;
            if (n.next != null) pq.add(n.next);
        }
        return dummy.next;
    }

    public static void main(String[] args) {
        System.out.println(show(mergeKLists(new ListNode[]{build(1, 4, 5), build(1, 3, 4), build(2, 6)})));
        System.out.println(show(mergeKLists(new ListNode[0])));
    }
}
```

**Expected output:**

```text
[1, 1, 2, 3, 4, 4, 5, 6]
[]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | collect every value, sort, rebuild. | O(N log N) | O(N) |
| Optimal | PriorityQueue of the k heads by value. Pop the smallest, attach it, push its next. | O(N log k) | O(k) |

### Key trick

Only the k front nodes can be the next smallest.

### Follow-ups interviewers ask

- Merging k sorted arrays or files? Same heap of (value, source, index).
- External sort in databases uses the same k-way merge.

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Merging lists one by one into a growing result (O(N · k)).
- Adding null heads to the heap.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(N log k) time and O(k) extra space. Divide and conquer (merge pairs) is also O(N log k).
</details>

<details><summary>Why log k and not log N?</summary>
The heap never holds more than k nodes.
</details>

## Quick revision

- **Problem:** Merge k sorted lists into one sorted list.
- **Brute force:** collect every value, sort, rebuild. O(N log N).
- **Optimal:** PriorityQueue of the k heads by value. Pop the smallest, attach it, push its next. O(N log k) time, O(k) space.
- **Key trick:** Only the k front nodes can be the next smallest.
