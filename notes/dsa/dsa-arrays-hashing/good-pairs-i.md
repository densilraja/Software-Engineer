# Find the Number of Good Pairs I

> **Level:** Beginner · Count pairs (i, j) where nums1[i] is divisible by nums2[j] * k, when both arrays are small.

## In one line

Count pairs (i, j) where nums1[i] is divisible by nums2[j] * k, when both arrays are small.

## Real-life analogy

A sweet shop packs boxes of k trays, each tray holding nums2[j] sweets. For every order size in nums1 you check every tray size: does the order fill whole boxes exactly?

## Why it exists

- **Without it:** the brute force way is to check every pair with two loops. That takes O(n·m) time and O(1) extra space.
- **With it:** The same double loop is already optimal for n, m ≤ 50 (at most 2,500 checks). That takes O(n·m) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **nums1[i]** → **a % (b*k) == 0 ?** (`1, 2, 4 vs 6 and 12`): None of them divide evenly. _(good = 0)_
2. **nums1[i]** → **a % (b*k) == 0 ?** (`12 % 6 == 0`): 12 fills two boxes of 6. _(good = 1)_
3. **nums2[j] * k** → **a % (b*k) == 0 ?** (`12 % 12 == 0`): 12 fills one box of 12. _(good = 2)_
4. **a % (b*k) == 0 ?** → **Answer** (`2`): 8 checks in total.

## Small example

**Problem** (Easy · LeetCode 3162): Given `nums1` (length n), `nums2` (length m) and `k`, a pair (i, j) is good if `nums1[i] % (nums2[j] * k) == 0`. Return the number of good pairs. Here n, m ≤ 50.

**Examples:**

- `nums1 = [1,3,4], nums2 = [1,3,4], k = 1  →  5`
- `nums1 = [1,2,4,12], nums2 = [2,4], k = 3  →  2`

```java
public class Main {
    static int numberOfPairs(int[] nums1, int[] nums2, int k) {
        int count = 0;
        for (int a : nums1)
            for (int b : nums2)
                if (a % (b * k) == 0) count++;
        return count;
    }

    public static void main(String[] args) {
        System.out.println(numberOfPairs(new int[]{1, 3, 4}, new int[]{1, 3, 4}, 1));
        System.out.println(numberOfPairs(new int[]{1, 2, 4, 12}, new int[]{2, 4}, 3));
    }
}
```

**Expected output:**

```text
5
2
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | check every pair with two loops. | O(n·m) | O(1) |
| Optimal | The same double loop is already optimal for n, m ≤ 50 (at most 2,500 checks). | O(n·m) | O(1) |

### Key trick

Look at the limits before optimising: 50 × 50 is tiny, so clean nested loops win.

### Follow-ups interviewers ask

- What if n and m are up to 10^5? See Good Pairs II: count frequencies and walk multiples.
- Could nums2[j] * k overflow an int? With values up to 50 here, no. In general use long.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Checking (nums2[j] * k) % nums1[i] (the wrong direction).
- Over-engineering a small-input problem in an interview instead of saying why brute force is fine.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n·m) time and O(1) extra space. Read the constraints first: a brute force that fits them is the right answer.
</details>

<details><summary>How do you decide if O(n·m) is acceptable?</summary>
Roughly 10^8 simple operations run in about a second. 50 × 50 = 2,500 is nothing, so the simple loop is correct and readable.
</details>

## Quick revision

- **Problem:** Count pairs (i, j) where nums1[i] is divisible by nums2[j] * k, when both arrays are small.
- **Brute force:** check every pair with two loops. O(n·m).
- **Optimal:** The same double loop is already optimal for n, m ≤ 50 (at most 2,500 checks). O(n·m) time, O(1) space.
- **Key trick:** Look at the limits before optimising: 50 × 50 is tiny, so clean nested loops win.
