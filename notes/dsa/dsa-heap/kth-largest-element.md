# Kth Largest Element in an Array

> **Level:** Intermediate · Find the k-th largest value without fully sorting.

## In one line

Find the k-th largest value without fully sorting.

## Real-life analogy

Picking the 3rd tallest student: you only need to track the three tallest seen so far.

## Why it exists

- **Without it:** the brute force way is to sort and index n - k. That takes O(n log n) time and O(1) to O(n) extra space.
- **With it:** Min-heap of size k; answer is peek. That takes O(n log k) time and O(k) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next number** → **min-heap size 2** (`3, 2`): [3,2,1,5,6,4], k = 2. _(heap = {2,3})_
2. **next number** → **poll smallest** (`1 → drop 1`): Too small. _(heap = {2,3})_
3. **next number** → **poll smallest** (`5 → drop 2`): 5 beats the top (2). _(heap = {3,5})_
4. **next number** → **poll smallest** (`6 → drop 3, 4 → drop 4`): 4 is smaller than the top (5), so it leaves at once. _(heap = {5,6})_
5. **min-heap size 2** → **peek** (`5`): 2nd largest.

## Small example

**Problem** (Medium · LeetCode 215): Given `nums` and `k`, return the k-th largest element (in sorted order, not distinct).

**Examples:**

- `[3,2,1,5,6,4], k = 2          →  5`
- `[3,2,3,1,2,4,5,5,6], k = 4    →  4`

```java
public class Main {
    static int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int x : nums) {
            pq.offer(x);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }

    public static void main(String[] args) {
        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2));
        System.out.println(findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));
    }
}
```

**Expected output:**

```text
5
4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | sort and index n - k. | O(n log n) | O(1) to O(n) |
| Optimal | Min-heap of size k; answer is peek. | O(n log k) | O(k) |

### Key trick

Same pattern as the stream version, applied once.

### Follow-ups interviewers ask

- Interviewer asks for O(n)? Quickselect with a random pivot.
- Counting sort when the value range is small.

## Real project use

Operating system schedulers pick the highest-priority task with a heap, Dijkstra's shortest path in map apps uses a min-heap, Java's ScheduledThreadPoolExecutor keeps delayed tasks in a heap, and 'top 10 trending' features keep a size-10 heap.

## Common mistakes

- Confusing k-th largest with k-th distinct largest.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log k) time and O(k) extra space. Quickselect: O(n) average, O(n²) worst; see Sorting & basics.
</details>

<details><summary>Heap or quickselect in production?</summary>
Heap for streams and small k; quickselect when all data is in memory and you can modify it.
</details>

## Quick revision

- **Problem:** Find the k-th largest value without fully sorting.
- **Brute force:** sort and index n - k. O(n log n).
- **Optimal:** Min-heap of size k; answer is peek. O(n log k) time, O(k) space.
- **Key trick:** Same pattern as the stream version, applied once.
