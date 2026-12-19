# Merge Sorted Array

> **Level:** Beginner · Merge sorted nums2 into sorted nums1, which has empty space at its end, in place.

## In one line

Merge sorted nums2 into sorted nums1, which has empty space at its end, in place.

## Real-life analogy

Two sorted queues of passengers boarding one bus from the back seat forward: each time, the taller of the two people at the back of the queues takes the last free seat.

## Why it exists

- **Without it:** the brute force way is to copy nums2 into the empty tail and sort the whole array. That takes O((m+n) log(m+n)) time and O(1) to O(log n) extra space.
- **With it:** Three pointers from the back: i at nums1's last real value, j at nums2's last value, w at the last slot. Write the larger of nums1[i] and nums2[j] at w. That takes O(m + n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **j in nums2** → **write slot w** (`6 > 3`): nums2's 6 is bigger: write it at index 5. _(w = 5, nums1 = 1,2,3,0,0,6)_
2. **j in nums2** → **write slot w** (`5 > 3`): Write 5 at index 4. _(w = 4, nums1 = 1,2,3,0,5,6)_
3. **i in nums1** → **write slot w** (`3 > 2`): Now nums1's 3 is bigger. _(w = 3, nums1 = 1,2,3,3,5,6)_
4. **j in nums2** → **write slot w** (`2 vs 2`): Tie: take nums2's 2. _(w = 2, nums1 = 1,2,2,3,5,6)_
5. **write slot w** → **Result** (`[1,2,2,3,5,6]`): nums2 is empty; nums1's 1 and 2 are already in place.

## Small example

**Problem** (Easy · LeetCode 88): `nums1` has length m + n: the first m values are sorted, the last n are 0 placeholders. `nums2` has n sorted values. Merge nums2 into nums1 so nums1 is fully sorted.

**Examples:**

- `nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3  →  [1,2,2,3,5,6]`
- `nums1 = [0], m = 0, nums2 = [1], n = 1  →  [1]`

```java
public class Main {
    static void merge(int[] nums1, int m, int[] nums2, int n) {
        int i = m - 1, j = n - 1, w = m + n - 1;
        while (j >= 0) {
            if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--];
            else nums1[w--] = nums2[j--];
        }
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3, 0, 0, 0};
        merge(a, 3, new int[]{2, 5, 6}, 3);
        System.out.println(Arrays.toString(a));
        int[] b = {0};
        merge(b, 0, new int[]{1}, 1);
        System.out.println(Arrays.toString(b));
    }
}
```

**Expected output:**

```text
[1, 2, 2, 3, 5, 6]
[1]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | copy nums2 into the empty tail and sort the whole array. | O((m+n) log(m+n)) | O(1) to O(log n) |
| Optimal | Three pointers from the back: i at nums1's last real value, j at nums2's last value, w at the last slot. Write the larger of nums1[i] and nums2[j] at w. | O(m + n) | O(1) |

### Key trick

Fill from the back: the free space is at the end, so nothing unread is ever overwritten.

### Follow-ups interviewers ask

- Why not merge from the front? You would overwrite nums1 values you have not read yet.
- Merge two sorted linked lists: same idea with a dummy head.

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Stopping when i runs out but forgetting to copy what is left of nums2.
- Copying leftovers of nums1 (they are already in place).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m + n) time and O(1) extra space.
</details>

<details><summary>Why do we only loop while j >= 0?</summary>
Once nums2 is used up, the remaining nums1 values are already in their correct sorted spots.
</details>

## Quick revision

- **Problem:** Merge sorted nums2 into sorted nums1, which has empty space at its end, in place.
- **Brute force:** copy nums2 into the empty tail and sort the whole array. O((m+n) log(m+n)).
- **Optimal:** Three pointers from the back: i at nums1's last real value, j at nums2's last value, w at the last slot. Write the larger of nums1[i] and nums2[j] at w. O(m + n) time, O(1) space.
- **Key trick:** Fill from the back: the free space is at the end, so nothing unread is ever overwritten.
