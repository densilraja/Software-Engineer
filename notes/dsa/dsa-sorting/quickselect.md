# Quickselect (k-th smallest)

> **Level:** Intermediate · Find the k-th smallest element in average O(n) without fully sorting.

## In one line

Find the k-th smallest element in average O(n) without fully sorting.

## Real-life analogy

Finding the 5th tallest student: after one 'shorter left, taller right' split, you know which group they're in and ignore the other group.

## Why it exists

- **Without it:** the brute force way is to sort and index. That takes O(n log n) time and O(1) extra space.
- **With it:** Target index t = n - k. Partition; if pivot index == t return; else loop on the side containing t. That takes O(n) average, O(n²) worst time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **target index n - k** → **partition** (`t = 4`): [3,2,1,5,6,4], k = 2: the 5th smallest. _(lo = 0, hi = 5, t = 4)_
2. **partition** → **keep one side** (`pivot lands at 3`): Suppose pivot 4: [3,2,1,4,6,5]. 3 < 4: go right. _(p = 3, lo = 4)_
3. **partition** → **keep one side** (`pivot lands at 4`): Partition [6,5]: 5 lands at index 4. _(p = 4)_
4. **keep one side** → **a[t]** (`5`): The left side was never sorted.

## Small example

**Problem** (Medium · LeetCode 215): Given `nums` and `k`, return the k-th largest element (LeetCode 215) using Quickselect.

**Examples:**

- `[3,2,1,5,6,4], k = 2          →  5`
- `[3,2,3,1,2,4,5,5,6], k = 4    →  4`

```java
public class Main {
    static final Random RND = new Random(7);

    static int findKthLargest(int[] a, int k) {
        int lo = 0, hi = a.length - 1, t = a.length - k;
        while (true) {
            int p = partition(a, lo, hi);
            if (p == t) return a[p];
            if (p < t) lo = p + 1; else hi = p - 1;
        }
    }

    static int partition(int[] a, int lo, int hi) {
        swap(a, lo + RND.nextInt(hi - lo + 1), hi);
        int pivot = a[hi], i = lo;
        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);
        swap(a, i, hi);
        return i;
    }

    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }

    public static void main(String[] args) {
        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2) + " " + findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));
    }
}
```

**Expected output:**

```text
5 4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | sort and index. | O(n log n) | O(1) |
| Optimal | Target index t = n - k. Partition; if pivot index == t return; else loop on the side containing t. | O(n) average, O(n²) worst | O(1) |

### Key trick

Unlike quick sort you only keep one side, so the work is n + n/2 + n/4 + ... = 2n.

### Follow-ups interviewers ask

- Top K elements: after Quickselect, everything right of t is the top k.
- Java has no built-in quickselect; C++ has nth_element.

## Real project use

Java's Arrays.sort uses dual-pivot quicksort for primitives and TimSort (a merge sort hybrid) for objects, databases use external merge sort when data doesn't fit in memory, and Quickselect-style partitioning powers median and percentile queries.

## Common mistakes

- Fixed pivot (adversarial inputs give O(n²)).
- Mixing up k-th largest and k-th smallest indices.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) average, O(n²) worst time and O(1) extra space. Median of medians guarantees O(n) but is slower in practice.
</details>

<details><summary>Heap or Quickselect?</summary>
Heap: O(n log k), works on streams, doesn't modify input. Quickselect: O(n) average, needs all data and reorders it.
</details>

## Quick revision

- **Problem:** Find the k-th smallest element in average O(n) without fully sorting.
- **Brute force:** sort and index. O(n log n).
- **Optimal:** Target index t = n - k. Partition; if pivot index == t return; else loop on the side containing t. O(n) average, O(n²) worst time, O(1) space.
- **Key trick:** Unlike quick sort you only keep one side, so the work is n + n/2 + n/4 + ... = 2n.
