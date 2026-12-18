# Last Stone Weight

> **Level:** Beginner · Repeatedly smash the two heaviest stones; return what's left.

## In one line

Repeatedly smash the two heaviest stones; return what's left.

## Real-life analogy

A wrestling tournament where the two strongest always fight and the winner continues with reduced strength.

## Why it exists

- **Without it:** the brute force way is to sort the array every turn. That takes O(n² log n) time and O(1) extra space.
- **With it:** Max-heap; poll two, offer the difference if non-zero. That takes O(n log n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **max-heap** → **poll two heaviest** (`8 vs 7`): Push 1. _(heap = {4,2,1,1,1})_
2. **max-heap** → **poll two heaviest** (`4 vs 2`): Push 2. _(heap = {2,1,1,1})_
3. **max-heap** → **poll two heaviest** (`2 vs 1`): Push 1. _(heap = {1,1,1})_
4. **poll two heaviest** → **push y - x** (`1 vs 1`): Both destroyed. _(heap = {1})_
5. **max-heap** → **last stone** (`1`): One stone left.

## Small example

**Problem** (Easy · LeetCode 1046): Each turn take the two heaviest stones x <= y. If x == y both are destroyed, else y - x goes back. Return the last stone's weight or 0.

**Examples:**

- `[2,7,4,1,8,1]  →  1`
- `[1]            →  1`

```java
public class Main {
    static int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
        for (int s : stones) pq.offer(s);
        while (pq.size() > 1) {
            int y = pq.poll(), x = pq.poll();
            if (y != x) pq.offer(y - x);
        }
        return pq.isEmpty() ? 0 : pq.peek();
    }

    public static void main(String[] args) {
        System.out.println(lastStoneWeight(new int[]{2, 7, 4, 1, 8, 1}));
        System.out.println(lastStoneWeight(new int[]{1}) + " " + lastStoneWeight(new int[]{3, 3}));
    }
}
```

**Expected output:**

```text
1
1 0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | sort the array every turn. | O(n² log n) | O(1) |
| Optimal | Max-heap; poll two, offer the difference if non-zero. | O(n log n) | O(n) |

### Key trick

A max-heap gives the two heaviest in O(log n) each.

### Follow-ups interviewers ask

- Last Stone Weight II (LeetCode 1049) is a partition DP, not a heap problem.
- Huffman coding repeatedly combines the two smallest with a min-heap.

## Real project use

Operating system schedulers pick the highest-priority task with a heap, Dijkstra's shortest path in map apps uses a min-heap, Java's ScheduledThreadPoolExecutor keeps delayed tasks in a heap, and 'top 10 trending' features keep a size-10 heap.

## Common mistakes

- Using the default min-heap.
- Pushing back a 0.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) time and O(n) extra space.
</details>

<details><summary>How many turns at most?</summary>
n - 1, since each turn removes at least one stone.
</details>

## Quick revision

- **Problem:** Repeatedly smash the two heaviest stones; return what's left.
- **Brute force:** sort the array every turn. O(n² log n).
- **Optimal:** Max-heap; poll two, offer the difference if non-zero. O(n log n) time, O(n) space.
- **Key trick:** A max-heap gives the two heaviest in O(log n) each.
