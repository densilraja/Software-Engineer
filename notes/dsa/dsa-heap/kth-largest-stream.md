# Kth Largest Element in a Stream

> **Level:** Beginner · Keep returning the k-th largest number as new numbers arrive.

## In one line

Keep returning the k-th largest number as new numbers arrive.

## Real-life analogy

A leaderboard that shows only the top k scores. The lowest of those k is the k-th best, and a new score only matters if it beats it.

## Why it exists

- **Without it:** the brute force way is to keep a sorted list and insert each value. That takes O(n) per add time and O(n) extra space.
- **With it:** Min-heap capped at size k. add: offer, poll if size > k, return peek. That takes O(log k) per add time and O(k) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **add(val)** → **min-heap size k** (`init 4, 5, 8, 2`): 2 is trimmed: heap {4,5,8}. _(heap = {4,5,8})_
2. **add(val)** → **poll if > k** (`add 3`): 3 goes in and straight out. _(heap = {4,5,8}, out = 4)_
3. **add(val)** → **poll if > k** (`add 5`): 4 drops out. _(heap = {5,5,8}, out = 5)_
4. **add(val)** → **poll if > k** (`add 10, add 9`): 5 then 5 drop. _(heap = {8,9,10}, out = 8)_
5. **min-heap size k** → **peek** (`4 5 5 8 8`): Each add is O(log k).

## Small example

**Problem** (Easy · LeetCode 703): Implement `KthLargest(k, nums)` and `add(val)` which returns the k-th largest element so far.

**Examples:**

- `k = 3, nums = [4,5,8,2]`
- `add 3 → 4, add 5 → 5, add 10 → 5, add 9 → 8, add 4 → 8`

```java
public class Main {
    static class KthLargest {
        private final PriorityQueue<Integer> pq = new PriorityQueue<>();
        private final int k;
        KthLargest(int k, int[] nums) { this.k = k; for (int x : nums) add(x); }
        int add(int val) {
            pq.offer(val);
            if (pq.size() > k) pq.poll();
            return pq.peek();
        }
    }

    public static void main(String[] args) {
        KthLargest kl = new KthLargest(3, new int[]{4, 5, 8, 2});
        StringBuilder sb = new StringBuilder();
        for (int v : new int[]{3, 5, 10, 9, 4}) sb.append(kl.add(v)).append(' ');
        System.out.println(sb.toString().trim());
    }
}
```

**Expected output:**

```text
4 5 5 8 8
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | keep a sorted list and insert each value. | O(n) per add | O(n) |
| Optimal | Min-heap capped at size k. add: offer, poll if size > k, return peek. | O(log k) per add | O(k) |

### Key trick

You never need values below the k-th largest, so throw them away.

### Follow-ups interviewers ask

- k-th smallest? Max-heap of size k.
- Sliding window version? Two heaps with lazy deletion or a TreeMap.

## Real project use

Operating system schedulers pick the highest-priority task with a heap, Dijkstra's shortest path in map apps uses a min-heap, Java's ScheduledThreadPoolExecutor keeps delayed tasks in a heap, and 'top 10 trending' features keep a size-10 heap.

## Common mistakes

- Using a max-heap and polling k times per add.
- Not trimming the initial array to size k.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log k) per add time and O(k) extra space.
</details>

<details><summary>Why is the answer peek()?</summary>
The heap holds exactly the k largest; the smallest of them is the k-th largest.
</details>

## Quick revision

- **Problem:** Keep returning the k-th largest number as new numbers arrive.
- **Brute force:** keep a sorted list and insert each value. O(n) per add.
- **Optimal:** Min-heap capped at size k. add: offer, poll if size > k, return peek. O(log k) per add time, O(k) space.
- **Key trick:** You never need values below the k-th largest, so throw them away.
