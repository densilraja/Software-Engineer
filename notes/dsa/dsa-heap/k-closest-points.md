# K Closest Points to Origin

> **Level:** Intermediate · Return the k points nearest to (0, 0).

## In one line

Return the k points nearest to (0, 0).

## Real-life analogy

Finding the k nearest petrol pumps: keep a short list, and when it's too long, remove the farthest.

## Why it exists

- **Without it:** the brute force way is to sort by distance and take k. That takes O(n log n) time and O(n) extra space.
- **With it:** Max-heap of size k on x² + y²; poll the farthest when size > k. That takes O(n log k) time and O(k) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **point** → **x² + y²** (`(3,3) → 18`): k = 2. _(heap = {18})_
2. **point** → **x² + y²** (`(5,-1) → 26`): Heap {26, 18}. _(heap = {26,18})_
3. **point** → **max-heap size k** (`(-2,4) → 20`): Size 3: poll the farthest (26). _(heap = {20,18})_
4. **max-heap size k** → **k closest** (`[[3,3],[-2,4]]`): Two closest.

## Small example

**Problem** (Medium · LeetCode 973): Given `points[i] = [x, y]` and `k`, return the k closest points to the origin (any order).

**Examples:**

- `[[1,3],[-2,2]], k = 1          →  [[-2,2]]`
- `[[3,3],[5,-1],[-2,4]], k = 2   →  [[3,3],[-2,4]]`

```java
public class Main {
    static int[][] kClosest(int[][] points, int k) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(
            (a, b) -> Integer.compare(b[0] * b[0] + b[1] * b[1], a[0] * a[0] + a[1] * a[1]));
        for (int[] p : points) {
            pq.offer(p);
            if (pq.size() > k) pq.poll();
        }
        int[][] res = pq.toArray(new int[0][]);
        Arrays.sort(res, (a, b) -> Integer.compare(a[0] * a[0] + a[1] * a[1], b[0] * b[0] + b[1] * b[1]));
        return res;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.deepToString(kClosest(new int[][]{{1, 3}, {-2, 2}}, 1)));
        System.out.println(Arrays.deepToString(kClosest(new int[][]{{3, 3}, {5, -1}, {-2, 4}}, 2)));
    }
}
```

**Expected output:**

```text
[[-2, 2]]
[[3, 3], [-2, 4]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | sort by distance and take k. | O(n log n) | O(n) |
| Optimal | Max-heap of size k on x² + y²; poll the farthest when size > k. | O(n log k) | O(k) |

### Key trick

Compare squared distances; no need for sqrt.

### Follow-ups interviewers ask

- Streaming points? Same heap.
- Quickselect version? See Sorting & basics.

## Real project use

Operating system schedulers pick the highest-priority task with a heap, Dijkstra's shortest path in map apps uses a min-heap, Java's ScheduledThreadPoolExecutor keeps delayed tasks in a heap, and 'top 10 trending' features keep a size-10 heap.

## Common mistakes

- Using sqrt and doubles (slower, precision issues).
- Using a min-heap of all n points (O(n log n)).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log k) time and O(k) extra space. Quickselect gives O(n) average.
</details>

<details><summary>Why a max-heap here when the answer is the smallest?</summary>
Same reason as Kth Largest, mirrored: the top of a size-k max-heap is the worst of the current k best.
</details>

## Quick revision

- **Problem:** Return the k points nearest to (0, 0).
- **Brute force:** sort by distance and take k. O(n log n).
- **Optimal:** Max-heap of size k on x² + y²; poll the farthest when size > k. O(n log k) time, O(k) space.
- **Key trick:** Compare squared distances; no need for sqrt.
