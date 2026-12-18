# Merge Sort

> **Level:** Intermediate · Sort an array by splitting it in half, sorting each half and merging them.

## In one line

Sort an array by splitting it in half, sorting each half and merging them.

## Real-life analogy

Two friends each sort half a deck of cards, then you merge their piles by always taking the smaller top card.

## Why it exists

- **Without it:** the brute force way is to bubble or insertion sort. That takes O(n²) time and O(1) extra space.
- **With it:** sort(lo, hi): if size > 1, sort(lo, mid), sort(mid + 1, hi), then merge using a shared temp array. That takes O(n log n) always time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **split** → **sort left** (`[5,2] | [3,1]`): [5,2,3,1]. _(level = 1)_
2. **sort left** → **merge** (`[2,5]`): Merge [5] and [2]. _(left = [2,5])_
3. **sort right** → **merge** (`[1,3]`): Merge [3] and [1]. _(right = [1,3])_
4. **merge** → **merge** (`[1,2,3,5]`): 1 < 2, 2 < 3, 3 < 5, then 5. _(out = [1,2,3,5])_

## Small example

**Problem** (Medium): Implement merge sort for an int array.

**Examples:**

- `[5,2,3,1]          →  [1,2,3,5]`
- `[5,1,1,2,0,0]      →  [0,0,1,1,2,5]`

```java
public class Main {
    static void mergeSort(int[] a) { sort(a, new int[a.length], 0, a.length - 1); }

    static void sort(int[] a, int[] tmp, int lo, int hi) {
        if (lo >= hi) return;
        int mid = lo + (hi - lo) / 2;
        sort(a, tmp, lo, mid);
        sort(a, tmp, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);
    }

    public static void main(String[] args) {
        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};
        mergeSort(a); mergeSort(b);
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
| Brute force | bubble or insertion sort. | O(n²) | O(1) |
| Optimal | sort(lo, hi): if size > 1, sort(lo, mid), sort(mid + 1, hi), then merge using a shared temp array. | O(n log n) always | O(n) |

### Key trick

Allocate the buffer once and pass it down.

### Follow-ups interviewers ask

- Count inversions: count while merging when a right element goes first.
- Sort a linked list (LeetCode 148): merge sort, O(1) extra space.

## Real project use

Java's Arrays.sort uses dual-pivot quicksort for primitives and TimSort (a merge sort hybrid) for objects, databases use external merge sort when data doesn't fit in memory, and Quickselect-style partitioning powers median and percentile queries.

## Common mistakes

- Using < instead of <= in the merge (loses stability).
- mid = (lo + hi) / 2 overflow on huge arrays.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) always time and O(n) extra space.
</details>

<details><summary>Why O(n log n) always?</summary>
There are log n levels of splitting and each level merges n elements in total.
</details>

<details><summary>Why is it stable?</summary>
On ties, the merge takes from the left half first, so equal items keep their order.
</details>

## Quick revision

- **Problem:** Sort an array by splitting it in half, sorting each half and merging them.
- **Brute force:** bubble or insertion sort. O(n²).
- **Optimal:** sort(lo, hi): if size > 1, sort(lo, mid), sort(mid + 1, hi), then merge using a shared temp array. O(n log n) always time, O(n) space.
- **Key trick:** Allocate the buffer once and pass it down.
