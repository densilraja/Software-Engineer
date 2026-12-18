# Sort an Array

> **Level:** Intermediate · Sort an array in O(n log n) without using the library sort.

## In one line

Sort an array in O(n log n) without using the library sort.

## Real-life analogy

Building a pyramid where the biggest stone is always on top, then repeatedly taking the top stone and putting it at the end of the line.

## Why it exists

- **Without it:** the brute force way is to bubble sort (times out on large tests). That takes O(n²) time and O(1) extra space.
- **With it:** Heap sort: build a max-heap in place (sift down from n/2 - 1), then swap the root to the end and sift down the rest. That takes O(n log n) always time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **build max-heap** → **root ↔ end** (`[5,2,3,1]`): Already a max-heap: 5 on top. _(heap = [5,2,3,1])_
2. **root ↔ end** → **sift down** (`5 to the end`): [1,2,3 | 5], sift 1 down: [3,2,1 | 5]. _(heap = [3,2,1], done = [5])_
3. **root ↔ end** → **sift down** (`3 to the end`): [1,2 | 3,5] → [2,1 | 3,5]. _(heap = [2,1], done = [3,5])_
4. **root ↔ end** → **sorted** (`2 to the end`): [1,2,3,5]. _(done = [1,2,3,5])_

## Small example

**Problem** (Medium · LeetCode 912): Given `nums`, sort it ascending in O(n log n) time with as little extra space as possible, without built-in sort functions.

**Examples:**

- `[5,2,3,1]       →  [1,2,3,5]`
- `[5,1,1,2,0,0]   →  [0,0,1,1,2,5]`

```java
public class Main {
    static void heapSort(int[] a) {
        int n = a.length;
        for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n);       // build max-heap
        for (int end = n - 1; end > 0; end--) {
            int t = a[0]; a[0] = a[end]; a[end] = t;                     // max to the end
            siftDown(a, 0, end);
        }
    }

    static void siftDown(int[] a, int i, int n) {
        while (true) {
            int big = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && a[l] > a[big]) big = l;
            if (r < n && a[r] > a[big]) big = r;
            if (big == i) return;
            int t = a[i]; a[i] = a[big]; a[big] = t;
            i = big;
        }
    }

    public static void main(String[] args) {
        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};
        heapSort(a); heapSort(b);
        System.out.println(Arrays.toString(a) + " " + Arrays.toString(b));
    }
}
```

**Expected output:**

```text
[1, 2, 3, 5] [0, 0, 1, 1, 2, 5]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | bubble sort (times out on large tests). | O(n²) | O(1) |
| Optimal | Heap sort: build a max-heap in place (sift down from n/2 - 1), then swap the root to the end and sift down the rest. | O(n log n) always | O(1) |

### Key trick

Heapify bottom-up is O(n); each of the n extractions is O(log n).

### Follow-ups interviewers ask

- Counting sort when values are small: O(n + k).
- Which sort is stable? Merge sort yes; heap and quick sort no.

## Real project use

Java's Arrays.sort uses dual-pivot quicksort for primitives and TimSort (a merge sort hybrid) for objects, databases use external merge sort when data doesn't fit in memory, and Quickselect-style partitioning powers median and percentile queries.

## Common mistakes

- Quick sort with a fixed pivot timing out on sorted or all-equal tests.
- Off-by-one in child indices (2i + 1, 2i + 2).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) always time and O(1) extra space. Merge sort (O(n) space) or randomised quick sort also pass.
</details>

<details><summary>Why might quick sort time out on LeetCode 912?</summary>
Tests include all-equal arrays; a two-way partition then degrades to O(n²). Use three-way partitioning or another sort.
</details>

## Quick revision

- **Problem:** Sort an array in O(n log n) without using the library sort.
- **Brute force:** bubble sort (times out on large tests). O(n²).
- **Optimal:** Heap sort: build a max-heap in place (sift down from n/2 - 1), then swap the root to the end and sift down the rest. O(n log n) always time, O(1) space.
- **Key trick:** Heapify bottom-up is O(n); each of the n extractions is O(log n).
