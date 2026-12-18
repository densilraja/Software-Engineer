# Find Median from Data Stream

> **Level:** Advanced · Support adding numbers and returning the median at any time.

## In one line

Support adding numbers and returning the median at any time.

## Real-life analogy

Two teams lined up by height: the shorter half faces right with their tallest at the front, the taller half faces left with their shortest at the front. The median is whoever stands at the two fronts.

## Why it exists

- **Without it:** the brute force way is to keep a sorted list and insert in place. That takes O(n) add, O(1) median time and O(n) extra space.
- **With it:** lo = max-heap, hi = min-heap. Add to lo, move lo's top to hi, rebalance so lo.size() >= hi.size(). Median = lo.peek() or the average of both tops. That takes O(log n) add, O(1) median time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **new number** → **lo: max-heap** (`add 1`): lo → hi → back to lo (sizes 1, 0). _(lo = {1}, hi = {})_
2. **new number** → **hi: min-heap** (`add 2`): Through lo to hi: lo {1}, hi {2}. _(lo = {1}, hi = {2})_
3. **lo: max-heap** → **median** (`(1 + 2) / 2 = 1.5`): Equal sizes: average the tops. _(median = 1.5)_
4. **new number** → **lo: max-heap** (`add 3`): 3 goes to hi, hi is bigger, so 2 moves to lo. _(lo = {2,1}, hi = {3})_
5. **lo: max-heap** → **median** (`2.0`): lo has one extra: its top is the median. _(median = 2)_

## Small example

**Problem** (Hard · LeetCode 295 · Blind 75): Implement `addNum(num)` and `findMedian()`.

**Examples:**

- `addNum 1, addNum 2 → median 1.5; addNum 3 → median 2.0`

```java
public class Main {
    static class MedianFinder {
        private final PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());
        private final PriorityQueue<Integer> hi = new PriorityQueue<>();
        void addNum(int x) {
            lo.offer(x);
            hi.offer(lo.poll());
            if (hi.size() > lo.size()) lo.offer(hi.poll());
        }
        double findMedian() {
            return lo.size() > hi.size() ? lo.peek() : (lo.peek() + hi.peek()) / 2.0;
        }
    }

    public static void main(String[] args) {
        MedianFinder mf = new MedianFinder();
        mf.addNum(1); mf.addNum(2);
        System.out.print(mf.findMedian() + " ");
        mf.addNum(3);
        System.out.print(mf.findMedian() + " ");
        mf.addNum(10); mf.addNum(-4);
        System.out.println(mf.findMedian());
    }
}
```

**Expected output:**

```text
1.5 2.0 2.0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | keep a sorted list and insert in place. | O(n) add, O(1) median | O(n) |
| Optimal | lo = max-heap, hi = min-heap. Add to lo, move lo's top to hi, rebalance so lo.size() >= hi.size(). Median = lo.peek() or the average of both tops. | O(log n) add, O(1) median | O(n) |

### Key trick

Always push through the other heap so ordering between halves stays correct.

### Follow-ups interviewers ask

- All numbers in 0..100? Counting array, O(100) median.
- Sliding window median (LeetCode 480)? Two heaps with lazy deletion or two TreeMaps.

## Real project use

Operating system schedulers pick the highest-priority task with a heap, Dijkstra's shortest path in map apps uses a min-heap, Java's ScheduledThreadPoolExecutor keeps delayed tasks in a heap, and 'top 10 trending' features keep a size-10 heap.

## Common mistakes

- Letting the heaps differ in size by more than one.
- Integer division in the average.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log n) add, O(1) median time and O(n) extra space.
</details>

<details><summary>Why push through the other heap?</summary>
It guarantees every value in lo is <= every value in hi.
</details>

## Quick revision

- **Problem:** Support adding numbers and returning the median at any time.
- **Brute force:** keep a sorted list and insert in place. O(n) add, O(1) median.
- **Optimal:** lo = max-heap, hi = min-heap. Add to lo, move lo's top to hi, rebalance so lo.size() >= hi.size(). Median = lo.peek() or the average of both tops. O(log n) add, O(1) median time, O(n) space.
- **Key trick:** Always push through the other heap so ordering between halves stays correct.
