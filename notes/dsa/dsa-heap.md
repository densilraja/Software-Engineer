# DSA: Heap / Priority Queue

> **Level:** Intermediate · A heap is a complete binary tree stored in an array where every parent is smaller (min-heap) or larger (max-heap) than its children, so the top is always the minimum or maximum.

## In one line

A heap is a complete binary tree stored in an array where every parent is smaller (min-heap) or larger (max-heap) than its children, so the top is always the minimum or maximum.

## Real-life analogy

A hospital emergency room. Patients don't leave in arrival order; the most urgent one is always seen next, and each new arrival is slotted in by urgency.

## Why it exists

- **Without it:** finding the minimum each time means scanning or re-sorting: O(n) per operation.
- **With it:** peek is O(1), and offer and poll are O(log n) because the tree height is log n.

## How it works

Each numbered step below matches one move in the animation above.

1. **next number** → **min-heap (size <= 3)** (`5, 1, 8`): Fill up to size 3. _(heap = {1,5,8})_
2. **next number** → **min-heap (size <= 3)** (`3`): Size 4: poll the smallest (1). _(heap = {3,5,8})_
3. **min-heap (size <= 3)** → **poll smallest** (`9 → drop 3`): 9 gets in, 3 leaves. _(heap = {5,8,9})_
4. **min-heap (size <= 3)** → **poll smallest** (`2 → drop 2`): 2 is smaller than the top, it leaves at once. _(heap = {5,8,9})_
5. **min-heap (size <= 3)** → **top 3** (`[5, 8, 9]`): O(n log k) instead of sorting everything.

## Small example

Java's PriorityQueue is a min-heap by default. Pass Collections.reverseOrder() or (a, b) -> b - a for a max-heap.

```java
public class Main {
    public static void main(String[] args) {
        PriorityQueue<Integer> min = new PriorityQueue<>();
        PriorityQueue<Integer> max = new PriorityQueue<>(Collections.reverseOrder());
        for (int x : new int[]{5, 1, 8, 3, 9, 2}) { min.offer(x); max.offer(x); }
        System.out.println("min top " + min.peek() + ", max top " + max.peek());

        // Top 3 largest with a size-3 MIN-heap
        PriorityQueue<Integer> top = new PriorityQueue<>();
        for (int x : new int[]{5, 1, 8, 3, 9, 2}) {
            top.offer(x);
            if (top.size() > 3) top.poll();      // drop the smallest of the 4
        }
        List<Integer> res = new ArrayList<>(top);
        Collections.sort(res);
        System.out.println("top 3 " + res);
    }
}
```

**Expected output:**

```text
min top 1, max top 9
top 3 [5, 8, 9]
```

## Hands-on: more code and commands

### How to recognise this pattern

- Top K, K closest, K most frequent.
- Repeatedly take the smallest or largest and put something back (stones, tasks).
- Merge K sorted lists or arrays.
- Running median or 'median of a stream' (two heaps).
- Shortest path with weights (Dijkstra) or scheduling by time.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Kth Largest Element in a Stream](#lesson=dsa-heap/kth-largest-stream) | Easy | Min-heap capped at size k. add: offer, poll if size > k, return peek. |
| 2 | [Last Stone Weight](#lesson=dsa-heap/last-stone-weight) | Easy | Max-heap; poll two, offer the difference if non-zero. |
| 3 | [K Closest Points to Origin](#lesson=dsa-heap/k-closest-points) | Medium | Max-heap of size k on x² + y²; poll the farthest when size > k. |
| 4 | [Kth Largest Element in an Array](#lesson=dsa-heap/kth-largest-element) | Medium | Min-heap of size k; answer is peek. |
| 5 | [Task Scheduler](#lesson=dsa-heap/task-scheduler) | Medium | maxF = highest count, cnt = tasks with that count. answer = max(tasks.length, (maxF - 1) · (n + 1) + cnt). |
| 6 | [Design Twitter](#lesson=dsa-heap/design-twitter) | Medium | Map user → list of (time, id); map user → followees. Feed: max-heap of each followee's newest tweet; pop 10, pushing the next older tweet from the same user. |
| 7 | [Find Median from Data Stream](#lesson=dsa-heap/median-data-stream) | Hard | lo = max-heap, hi = min-heap. Add to lo, move lo's top to hi, rebalance so lo.size() >= hi.size(). Median = lo.peek() or the average of both tops. |

## Real project use

Operating system schedulers pick the highest-priority task with a heap, Dijkstra's shortest path in map apps uses a min-heap, Java's ScheduledThreadPoolExecutor keeps delayed tasks in a heap, and 'top 10 trending' features keep a size-10 heap.

## Common mistakes

- Using a max-heap of size n for top K (O(n log n)) instead of a min-heap of size K (O(n log K)).
- Comparator (a, b) -> a - b overflowing for large ints (use Integer.compare).
- Expecting PriorityQueue iteration or toString to be sorted (it isn't).
- Removing an arbitrary element with remove(Object) in a loop: that's O(n) each.

## Interview corner

<details><summary>Why a min-heap for the K largest?</summary>
The heap's top is the smallest of the current K best, so each new number only has to beat that one to get in.
</details>

<details><summary>Build a heap from n items: O(n log n)?</summary>
Heapify from the bottom up is O(n). Inserting one by one is O(n log n).
</details>

## Quick revision

- **Min-heap:** parent <= children, top = minimum.
- **Cost:** peek O(1), offer/poll O(log n), heapify O(n).
- **Top K largest:** min-heap of size K.
- **Running median:** max-heap for the lower half, min-heap for the upper half.
