# DSA: Sorting & Basics

> **Level:** Beginner · Sorting puts data in order so later steps (binary search, two pointers, merging, de-duplication) become easy. Comparison sorts can't beat O(n log n) in the worst case; merge sort guarantees it, quick sort gets it on average.

## In one line

Sorting puts data in order so later steps (binary search, two pointers, merging, de-duplication) become easy. Comparison sorts can't beat O(n log n) in the worst case; merge sort guarantees it, quick sort gets it on average.

## Real-life analogy

Sorting exam papers by roll number: split the pile in half, sort each half, then merge them by repeatedly taking the smaller top paper (merge sort). Or pick one paper, put smaller ones to the left and bigger to the right, and repeat on each side (quick sort).

## Why it exists

- **Without it:** simple sorts like bubble or insertion sort take O(n²), which is fine for 100 items but far too slow for a million.
- **With it:** O(n log n) sorts handle millions of items in well under a second, and sorting first often turns an O(n²) problem into O(n log n).

## How it works

Each numbered step below matches one move in the animation above.

1. **split** → **left half** (`[5,2] | [4,1]`): Split in the middle. _(level = 1)_
2. **left half** → **merge** (`[5] [2] → [2,5]`): Merge two single items. _(left = [2,5])_
3. **right half** → **merge** (`[4] [1] → [1,4]`): Same for the right half. _(right = [1,4])_
4. **merge** → **merge** (`1, 2, 4, 5`): Compare heads: 1 < 2, 2 < 4, 4 < 5, then 5. _(out = [1,2,4,5])_
5. **merge** → **sorted** (`log n levels × n work`): O(n log n).

## Small example

Java's built-in sorts and a comparator, the way you'll use sorting in most interview problems.

```java
public class Main {
    public static void main(String[] args) {
        int[] a = {5, 2, 9, 1, 5, 6};
        Arrays.sort(a);                                        // dual-pivot quicksort for primitives
        System.out.println(Arrays.toString(a));

        Integer[] b = {5, 2, 9, 1, 5, 6};
        Arrays.sort(b, Collections.reverseOrder());            // TimSort for objects, stable
        System.out.println(Arrays.toString(b));

        List<String> words = new ArrayList<>(List.of("pear", "fig", "banana", "kiwi"));
        words.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));
        System.out.println(words);
    }
}
```

**Expected output:**

```text
[1, 2, 5, 5, 6, 9]
[9, 6, 5, 5, 2, 1]
[fig, kiwi, pear, banana]
```

## Hands-on: more code and commands

### How to recognise this pattern

- Sorting first makes pairs, duplicates, intervals or greedy choices simple.
- "Sort an array" with no built-ins: write merge sort or quick sort.
- k-th smallest or largest with all data in memory: Quickselect.
- Need a stable sort (equal keys keep their order): merge sort / TimSort.
- Small value range (ages, grades): counting sort in O(n + k).

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Merge Sort](#lesson=dsa-sorting/merge-sort) | Medium | sort(lo, hi): if size > 1, sort(lo, mid), sort(mid + 1, hi), then merge using a shared temp array. |
| 2 | [Quick Sort](#lesson=dsa-sorting/quick-sort) | Medium | Pick a random pivot, swap it to the end, partition (Lomuto): items < pivot go left. Recurse on both sides. |
| 3 | [Quickselect (k-th smallest)](#lesson=dsa-sorting/quickselect) | Medium | Target index t = n - k. Partition; if pivot index == t return; else loop on the side containing t. |
| 4 | [Sort an Array](#lesson=dsa-sorting/sort-an-array) | Medium | Heap sort: build a max-heap in place (sift down from n/2 - 1), then swap the root to the end and sift down the rest. |
| 5 | [Big-O Cheatsheet](#lesson=dsa-sorting/big-o-cheatsheet) | Easy | Estimate operations = f(n) for each candidate. Keep it under about 10^8. |

## Real project use

Java's Arrays.sort uses dual-pivot quicksort for primitives and TimSort (a merge sort hybrid) for objects, databases use external merge sort when data doesn't fit in memory, and Quickselect-style partitioning powers median and percentile queries.

## Common mistakes

- Quick sort with the first element as pivot on sorted input: O(n²). Use a random pivot.
- Comparator a - b overflowing for large ints.
- Forgetting Arrays.sort on int[] is not stable (stability only matters for objects anyway).
- Allocating new arrays at every merge level instead of one buffer.

## Interview corner

<details><summary>Merge sort or quick sort?</summary>
Merge sort: guaranteed O(n log n), stable, needs O(n) extra space, good for linked lists and external sorting. Quick sort: in place, faster in practice due to cache use, but O(n²) worst case without a good pivot.
</details>

<details><summary>Why can't comparison sorts beat n log n?</summary>
There are n! possible orders, and each comparison gives one bit of information, so you need at least log2(n!) ≈ n log n comparisons.
</details>

## Quick revision

- **Merge sort:** split, sort halves, merge. O(n log n), O(n) space, stable.
- **Quick sort:** partition around a pivot. O(n log n) average, O(n²) worst, in place.
- **Quickselect:** partition, recurse into one side. O(n) average.
- **Java:** Arrays.sort(int[]) is dual-pivot quicksort; objects use TimSort.
