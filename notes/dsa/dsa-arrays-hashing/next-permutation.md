# Next Permutation

> **Level:** Intermediate · Rearrange the numbers into the next lexicographically greater permutation, in place.

## In one line

Rearrange the numbers into the next lexicographically greater permutation, in place.

## Real-life analogy

An odometer, but for arrangements. You find the rightmost digit that can still go up, bump it to the next bigger digit available to its right, and reset everything after it to the smallest order.

## Why it exists

- **Without it:** the brute force way is to generate all permutations in order and pick the one after the current. That takes O(n! · n) time and O(n!) extra space.
- **With it:** From the right, find the first i with a[i] < a[i+1]; swap a[i] with the rightmost element bigger than it; reverse the suffix after i. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **[1, 3, 5, 4, 2]** → **pivot i** (`i = 1 (3 < 5)`): From the right, 2 < 4 < 5 is descending; 3 < 5 breaks it. _(i = 1, pivot = 3)_
2. **pivot i** → **swap with next larger** (`rightmost > 3 is 4`): Scan from the right for the first value bigger than 3. _(j = 3)_
3. **swap with next larger** → **[1, 3, 5, 4, 2]** (`[1, 4, 5, 3, 2]`): Swap 3 and 4.
4. **[1, 3, 5, 4, 2]** → **reverse suffix** (`reverse [5, 3, 2]`): The suffix is descending; reverse it to make it smallest. _(result = [1,4,2,3,5])_

## Small example

**Problem** (Medium · LeetCode 31): Given `nums`, rearrange it into the next greater permutation. If it is the largest, rearrange to the smallest (ascending). In place, O(1) extra memory.

**Examples:**

- `[1, 2, 3]  →  [1, 3, 2]`
- `[3, 2, 1]  →  [1, 2, 3]`
- `[1, 1, 5]  →  [1, 5, 1]`

```java
public class Main {
    static void nextPermutation(int[] a) {
        int i = a.length - 2;
        while (i >= 0 && a[i] >= a[i + 1]) i--;        // find pivot
        if (i >= 0) {
            int j = a.length - 1;
            while (a[j] <= a[i]) j--;                    // rightmost element bigger than pivot
            swap(a, i, j);
        }
        for (int l = i + 1, r = a.length - 1; l < r; l++, r--) swap(a, l, r);   // reverse suffix
    }
    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }

    public static void main(String[] args) {
        for (int[] a : new int[][]{{1, 2, 3}, {3, 2, 1}, {1, 1, 5}, {1, 3, 5, 4, 2}}) {
            String before = Arrays.toString(a);
            nextPermutation(a);
            System.out.println(before + " -> " + Arrays.toString(a));
        }
    }
}
```

**Expected output:**

```text
[1, 2, 3] -> [1, 3, 2]
[3, 2, 1] -> [1, 2, 3]
[1, 1, 5] -> [1, 5, 1]
[1, 3, 5, 4, 2] -> [1, 4, 2, 3, 5]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | generate all permutations in order and pick the one after the current. | O(n! · n) | O(n!) |
| Optimal | From the right, find the first i with a[i] < a[i+1]; swap a[i] with the rightmost element bigger than it; reverse the suffix after i. | O(n) | O(1) |

### Key trick

The suffix after the pivot is in descending order, so reversing it makes it the smallest possible.

### Follow-ups interviewers ask

- Previous permutation? Mirror the logic (first a[i] > a[i+1]).
- k-th permutation? Use factorial number system.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Swapping with the first larger element instead of the rightmost larger one.
- Sorting the suffix (O(n log n)) when reversing is enough.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why reverse instead of sort?</summary>
Everything right of the pivot is non-increasing, and the swap keeps it that way, so reversing gives ascending order in O(n).
</details>

## Quick revision

- **Problem:** Rearrange the numbers into the next lexicographically greater permutation, in place.
- **Brute force:** generate all permutations in order and pick the one after the current. O(n! · n).
- **Optimal:** From the right, find the first i with a[i] < a[i+1]; swap a[i] with the rightmost element bigger than it; reverse the suffix after i. O(n) time, O(1) space.
- **Key trick:** The suffix after the pivot is in descending order, so reversing it makes it the smallest possible.
