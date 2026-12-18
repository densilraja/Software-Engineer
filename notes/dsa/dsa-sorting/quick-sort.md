# Quick Sort

> **Level:** Intermediate · Sort an array in place by partitioning around a pivot.

## In one line

Sort an array in place by partitioning around a pivot.

## Real-life analogy

A PE teacher picks one student as a marker and sends everyone shorter to the left and taller to the right, then repeats on each group.

## Why it exists

- **Without it:** the brute force way is to selection sort. That takes O(n²) time and O(1) extra space.
- **With it:** Pick a random pivot, swap it to the end, partition (Lomuto): items < pivot go left. Recurse on both sides. That takes O(n log n) average, O(n²) worst time and O(log n) stack extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **pivot** → **partition** (`pivot 3`): Suppose 3 is picked: [1,2,1] go left. _(left = [1,2,1], right = [6,8,10])_
2. **partition** → **recurse both sides** (`3 in final place`): Index 3.
3. **recurse both sides** → **partition** (`left [1,2,1]`): Sorted to [1,1,2].
4. **recurse both sides** → **partition** (`right [6,8,10]`): Already ordered.
5. **partition** → **sorted** (`[1,1,2,3,6,8,10]`): In place.

## Small example

**Problem** (Medium): Implement quick sort for an int array in place.

**Examples:**

- `[3,6,8,10,1,2,1]  →  [1,1,2,3,6,8,10]`

```java
public class Main {
    static final Random RND = new Random(42);

    static void quickSort(int[] a, int lo, int hi) {
        if (lo >= hi) return;
        int p = partition(a, lo, hi);
        quickSort(a, lo, p - 1);
        quickSort(a, p + 1, hi);
    }

    static int partition(int[] a, int lo, int hi) {
        swap(a, lo + RND.nextInt(hi - lo + 1), hi);      // random pivot to the end
        int pivot = a[hi], i = lo;
        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);
        swap(a, i, hi);
        return i;
    }

    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }

    public static void main(String[] args) {
        int[] a = {3, 6, 8, 10, 1, 2, 1};
        quickSort(a, 0, a.length - 1);
        System.out.println(Arrays.toString(a));
    }
}
```

**Expected output:**

```text
[1, 1, 2, 3, 6, 8, 10]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | selection sort. | O(n²) | O(1) |
| Optimal | Pick a random pivot, swap it to the end, partition (Lomuto): items < pivot go left. Recurse on both sides. | O(n log n) average, O(n²) worst | O(log n) stack |

### Key trick

A random pivot makes the worst case extremely unlikely.

### Follow-ups interviewers ask

- Many duplicates? Three-way partition (Dutch national flag).
- Recurse on the smaller side first to cap the stack at O(log n).

## Real project use

Java's Arrays.sort uses dual-pivot quicksort for primitives and TimSort (a merge sort hybrid) for objects, databases use external merge sort when data doesn't fit in memory, and Quickselect-style partitioning powers median and percentile queries.

## Common mistakes

- Fixed first or last pivot on sorted data.
- Infinite recursion when the partition doesn't move the pivot.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) average, O(n²) worst time and O(log n) stack extra space.
</details>

<details><summary>Why is quick sort fast in practice?</summary>
It works in place on contiguous memory, so it uses the CPU cache well, and its inner loop is tiny.
</details>

## Quick revision

- **Problem:** Sort an array in place by partitioning around a pivot.
- **Brute force:** selection sort. O(n²).
- **Optimal:** Pick a random pivot, swap it to the end, partition (Lomuto): items < pivot go left. Recurse on both sides. O(n log n) average, O(n²) worst time, O(log n) stack space.
- **Key trick:** A random pivot makes the worst case extremely unlikely.
