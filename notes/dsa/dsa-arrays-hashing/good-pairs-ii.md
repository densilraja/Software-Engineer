# Find the Number of Good Pairs II

> **Level:** Intermediate · Count pairs where nums1[i] is divisible by nums2[j] * k, when both arrays can hold 10^5 numbers.

## In one line

Count pairs where nums1[i] is divisible by nums2[j] * k, when both arrays can hold 10^5 numbers.

## Real-life analogy

Instead of asking every customer about every box size, the shop counts how many customers want each quantity, then for each box size it only looks at quantities that are multiples of it.

## Why it exists

- **Without it:** the brute force way is to the double loop from part I. That takes O(n·m) = 10^10 time and O(1) extra space.
- **With it:** Keep only nums1 values divisible by k and store cnt[a / k]. For each distinct value b in nums2, add cnt[b] + cnt[2b] + cnt[3b] + ... up to the max, times how often b appears. That takes O(n + m + M log M) time and O(M) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **nums1 / k** → **cnt1** (`only 12 % 3 == 0`): 1, 2 and 4 are not divisible by k = 3, so only 12 / 3 = 4 is kept. _(max = 4)_
2. **each nums2 value b** → **walk b, 2b, 3b ...** (`b = 2: visit 2, 4`): cnt1[4] = 1, so b = 2 makes one good pair. _(total = 1)_
3. **each nums2 value b** → **walk b, 2b, 3b ...** (`b = 4: visit 4`): cnt1[4] = 1 again. _(total = 2)_
4. **walk b, 2b, 3b ...** → **Answer** (`2`): Same answer as the brute force, but scales to 10^5 inputs.

## Small example

**Problem** (Medium · LeetCode 3164): Same as Good Pairs I, but n, m ≤ 10^5 and values ≤ 10^6. Return the count as a long.

**Examples:**

- `nums1 = [1,3,4], nums2 = [1,3,4], k = 1  →  5`
- `nums1 = [1,2,4,12], nums2 = [2,4], k = 3  →  2`

```java
public class Main {
    static long numberOfPairs(int[] nums1, int[] nums2, int k) {
        int max = 0;
        Map<Integer, Integer> cnt1 = new HashMap<>();
        for (int a : nums1)
            if (a % k == 0) { cnt1.merge(a / k, 1, Integer::sum); max = Math.max(max, a / k); }
        Map<Integer, Integer> cnt2 = new HashMap<>();
        for (int b : nums2) cnt2.merge(b, 1, Integer::sum);

        long total = 0;
        for (Map.Entry<Integer, Integer> e : cnt2.entrySet()) {
            int b = e.getKey();
            long hits = 0;
            for (int mult = b; mult <= max; mult += b) hits += cnt1.getOrDefault(mult, 0);
            total += hits * e.getValue();
        }
        return total;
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
| Brute force | the double loop from part I. | O(n·m) = 10^10 | O(1) |
| Optimal | Keep only nums1 values divisible by k and store cnt[a / k]. For each distinct value b in nums2, add cnt[b] + cnt[2b] + cnt[3b] + ... up to the max, times how often b appears. | O(n + m + M log M) | O(M) |

### Key trick

a % (b·k) == 0 means k divides a and b divides a/k. Divide by k first, then it is a plain multiples count.

### Follow-ups interviewers ask

- Why group equal nums2 values? Many duplicates of b=1 would otherwise each walk M multiples.
- Count divisors instead? Enumerate divisors of each a/k up to its square root: O(n·√M).

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Using int for the answer: up to 10^10 pairs overflows.
- Forgetting to skip nums1 values not divisible by k.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n + m + M log M) time and O(M) extra space. M is the largest nums1[i] / k. The multiples loop is a harmonic sum.
</details>

<details><summary>Why is walking multiples O(M log M)?</summary>
For b = 1 you visit M numbers, for b = 2 about M/2, and so on: M(1 + 1/2 + 1/3 + ...) ≈ M ln M.
</details>

## Quick revision

- **Problem:** Count pairs where nums1[i] is divisible by nums2[j] * k, when both arrays can hold 10^5 numbers.
- **Brute force:** the double loop from part I. O(n·m) = 10^10.
- **Optimal:** Keep only nums1 values divisible by k and store cnt[a / k]. For each distinct value b in nums2, add cnt[b] + cnt[2b] + cnt[3b] + ... up to the max, times how often b appears. O(n + m + M log M) time, O(M) space.
- **Key trick:** a % (b·k) == 0 means k divides a and b divides a/k. Divide by k first, then it is a plain multiples count.
