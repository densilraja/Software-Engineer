# Binary Search

> **Level:** Beginner · Return the index of target in a sorted array, or -1.

## In one line

Return the index of target in a sorted array, or -1.

## Real-life analogy

Opening a dictionary in the middle, deciding whether your word is before or after that page, and repeating on the correct half.

## Why it exists

- **Without it:** the brute force way is to linear scan. That takes O(n) time and O(1) extra space.
- **With it:** lo/hi with mid = lo + (hi - lo) / 2; move lo or hi past mid. That takes O(log n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **lo** → **mid** (`mid 2: 3 < 9`): Target 9 is to the right. _(lo = 0, hi = 5, mid = 2)_
2. **mid** → **lo** (`lo = 3`): Search [3..5]. _(lo = 3)_
3. **lo** → **mid** (`mid 4: 9 == 9`): Found. _(mid = 4)_
4. **mid** → **result** (`4`): Two checks.

## Small example

**Problem** (Easy · LeetCode 704): Given sorted distinct `nums` and `target`, return its index or -1 in O(log n).

**Examples:**

- `nums = [-1,0,3,5,9,12], target = 9  →  4`
- `nums = [-1,0,3,5,9,12], target = 2  →  -1`

```java
public class Main {
    static int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {-1, 0, 3, 5, 9, 12};
        System.out.println(search(nums, 9) + " " + search(nums, 2));
    }
}
```

**Expected output:**

```text
4 -1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | linear scan. | O(n) | O(1) |
| Optimal | lo/hi with mid = lo + (hi - lo) / 2; move lo or hi past mid. | O(log n) | O(1) |

### Key trick

Every step must shrink the range, so always move past mid.

### Follow-ups interviewers ask

- Duplicates and you need the first index? Use lower bound.
- Unknown size (LeetCode 702)? Double hi until it passes target, then search.

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- Overflow in (lo + hi) / 2.
- Using lo < hi with hi = mid - 1 and missing the last element.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log n) time and O(1) extra space.
</details>

<details><summary>Why log n?</summary>
n, n/2, n/4 ... reaches 1 after log2(n) halvings.
</details>

## Quick revision

- **Problem:** Return the index of target in a sorted array, or -1.
- **Brute force:** linear scan. O(n).
- **Optimal:** lo/hi with mid = lo + (hi - lo) / 2; move lo or hi past mid. O(log n) time, O(1) space.
- **Key trick:** Every step must shrink the range, so always move past mid.
