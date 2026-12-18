# Find First and Last Position of Element

> **Level:** Intermediate · Return the first and last index of target in a sorted array, or [-1, -1].

## In one line

Return the first and last index of target in a sorted array, or [-1, -1].

## Real-life analogy

Finding where a surname starts and ends in a phone book: open to the first entry with that name, then to the first entry after it.

## Why it exists

- **Without it:** the brute force way is to scan from both ends. That takes O(n) time and O(1) extra space.
- **With it:** first = lowerBound(target); last = lowerBound(target + 1) - 1; check first is valid. That takes O(log n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **lowerBound(8)** → **lowerBound(8)** (`mid 3: 8 >= 8`): [5,7,7,8,8,10]: hi = 3, keep looking left. _(lo = 0, hi = 3)_
2. **lowerBound(8)** → **is nums[first] == 8?** (`first = 3`): Index 2 is 7 < 8, so lo = 3. _(first = 3)_
3. **lowerBound(9)** → **lowerBound(9)** (`mid 3: 8 < 9`): lo = 4, then 5. _(lo = 5)_
4. **lowerBound(9)** → **[first, last]** (`last = 5 - 1 = 4`): First index > 8 is 5. _(last = 4)_
5. **is nums[first] == 8?** → **[first, last]** (`[3, 4]`): Two O(log n) searches.

## Small example

**Problem** (Medium · LeetCode 34): Given sorted `nums` (with duplicates) and `target`, return [first, last] in O(log n).

**Examples:**

- `nums = [5,7,7,8,8,10], target 8  →  [3, 4]`
- `same nums, target 6             →  [-1, -1]`

```java
public class Main {
    static int lowerBound(int[] a, int t) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= t) hi = mid; else lo = mid + 1;
        }
        return lo;
    }

    static int[] searchRange(int[] nums, int target) {
        int first = lowerBound(nums, target);
        if (first == nums.length || nums[first] != target) return new int[]{-1, -1};
        return new int[]{first, lowerBound(nums, target + 1) - 1};
    }

    public static void main(String[] args) {
        int[] nums = {5, 7, 7, 8, 8, 10};
        System.out.println(Arrays.toString(searchRange(nums, 8)) + " " + Arrays.toString(searchRange(nums, 6)));
    }
}
```

**Expected output:**

```text
[3, 4] [-1, -1]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | scan from both ends. | O(n) | O(1) |
| Optimal | first = lowerBound(target); last = lowerBound(target + 1) - 1; check first is valid. | O(log n) | O(1) |

### Key trick

One helper, two calls.

### Follow-ups interviewers ask

- Count of target? last - first + 1.
- Insert position (LeetCode 35)? lowerBound(target).

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- Finding any match then scanning outwards (O(n) on many duplicates).
- target + 1 overflow at Integer.MAX_VALUE (use a 'first >' variant then).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log n) time and O(1) extra space.
</details>

<details><summary>Why lowerBound(target + 1) - 1?</summary>
It's the first index of something bigger than target, so the index before it is the last target.
</details>

## Quick revision

- **Problem:** Return the first and last index of target in a sorted array, or [-1, -1].
- **Brute force:** scan from both ends. O(n).
- **Optimal:** first = lowerBound(target); last = lowerBound(target + 1) - 1; check first is valid. O(log n) time, O(1) space.
- **Key trick:** One helper, two calls.
