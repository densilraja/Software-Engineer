# Sort Colors (Dutch National Flag)

> **Level:** Intermediate · Sort an array of 0s, 1s and 2s in place in a single pass.

## In one line

Sort an array of 0s, 1s and 2s in place in a single pass.

## Real-life analogy

Sorting red, white and blue balls on a table with two hands: red balls get pushed to the left edge, blue balls to the right edge, and whites stay in the middle.

## Why it exists

- **Without it:** the brute force way is to count 0s, 1s and 2s, then overwrite the array (two passes). That takes O(n) time and O(1) extra space.
- **With it:** Dutch National Flag: pointers low, mid, high; 0 swaps to low, 2 swaps to high, 1 just moves mid. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **mid** → **high** (`a[0]=2 → swap with high`): 2 goes to the end; high moves left. mid stays. _(arr = [0,0,2,1,1,2], low = 0, mid = 0, high = 4)_
2. **mid** → **low** (`a[0]=0 → swap with low`): 0 goes to the front; low and mid both move. _(low = 1, mid = 1)_
3. **mid** → **low** (`a[1]=0 → swap`): Another 0. _(low = 2, mid = 2)_
4. **mid** → **high** (`a[2]=2 → swap with high`): Swap with index 4. _(arr = [0,0,1,1,2,2], high = 3)_
5. **mid** (`1s: mid moves`): 1s stay in the middle; mid passes high and we stop. _(mid = 4)_
6. **mid** → **array** (`[0,0,1,1,2,2]`): Sorted in one pass, O(1) space.

## Small example

**Problem** (Medium · LeetCode 75): Given `nums` with values 0, 1, 2, sort it in place so equal colors are adjacent in order 0, 1, 2, without library sort.

**Examples:**

- `[2, 0, 2, 1, 1, 0]  →  [0, 0, 1, 1, 2, 2]`

```java
public class Main {
    static void sortColors(int[] a) {
        int low = 0, mid = 0, high = a.length - 1;
        while (mid <= high) {
            if (a[mid] == 0) swap(a, low++, mid++);
            else if (a[mid] == 2) swap(a, mid, high--);   // don't move mid: new a[mid] is unchecked
            else mid++;
        }
    }
    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }

    public static void main(String[] args) {
        int[] a = {2, 0, 2, 1, 1, 0};
        sortColors(a);
        System.out.println(Arrays.toString(a));
        int[] b = {2, 0, 1};
        sortColors(b);
        System.out.println(Arrays.toString(b));
    }
}
```

**Expected output:**

```text
[0, 0, 1, 1, 2, 2]
[0, 1, 2]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | count 0s, 1s and 2s, then overwrite the array (two passes). | O(n) | O(1) |
| Optimal | Dutch National Flag: pointers low, mid, high; 0 swaps to low, 2 swaps to high, 1 just moves mid. | O(n) | O(1) |

### Key trick

After swapping with high, do NOT advance mid: the swapped-in value hasn't been checked yet.

### Follow-ups interviewers ask

- k colors? Counting sort, or repeated partitioning.
- This is the 3-way partition used in quicksort for many duplicates.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Advancing mid after swapping with high.
- Loop condition mid < high instead of mid <= high.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. Single pass.
</details>

<details><summary>What are the invariants?</summary>
[0, low) are 0s, [low, mid) are 1s, (high, end] are 2s, and [mid, high] is unknown. The loop shrinks the unknown part.
</details>

## Quick revision

- **Problem:** Sort an array of 0s, 1s and 2s in place in a single pass.
- **Brute force:** count 0s, 1s and 2s, then overwrite the array (two passes). O(n).
- **Optimal:** Dutch National Flag: pointers low, mid, high; 0 swaps to low, 2 swaps to high, 1 just moves mid. O(n) time, O(1) space.
- **Key trick:** After swapping with high, do NOT advance mid: the swapped-in value hasn't been checked yet.
