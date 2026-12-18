# Koko Eating Bananas

> **Level:** Intermediate · Find the slowest eating speed that still finishes all banana piles within h hours.

## In one line

Find the slowest eating speed that still finishes all banana piles within h hours.

## Real-life analogy

Choosing the slowest reading speed that still finishes all your chapters before the exam. Faster always works if slower works, so you can binary search the speed.

## Why it exists

- **Without it:** the brute force way is to try k = 1, 2, 3 ... until the hours fit. That takes O(max · n) time and O(1) extra space.
- **With it:** Binary search k in [1, max(piles)]. hours(k) = sum of ceil(p / k). Find the first k with hours <= h. That takes O(n log max) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **speed range** → **try speed k** (`k = 6`): [3,6,7,11], h = 8. Range [1, 11]. _(lo = 1, hi = 11, k = 6)_
2. **try speed k** → **hours needed** (`1+1+2+2 = 6`): 6 <= 8: works, try slower: hi = 6. _(hours = 6, hi = 6)_
3. **try speed k** → **hours needed** (`k = 3: 1+2+3+4 = 10`): Too slow: lo = 4. _(k = 3, hours = 10, lo = 4)_
4. **try speed k** → **hours needed** (`k = 5: 1+2+2+3 = 8`): Works: hi = 5. _(k = 5, hours = 8, hi = 5)_
5. **try speed k** → **hours needed** (`k = 4: 1+2+2+3 = 8`): Works: hi = 4. lo == hi. _(k = 4, hours = 8, hi = 4)_
6. **hours needed** → **min speed** (`4`): Slowest speed that finishes in 8 hours.

## Small example

**Problem** (Medium · LeetCode 875): Given `piles` and hours `h`, return the minimum integer k such that eating k bananas per hour (one pile at a time) finishes within h hours.

**Examples:**

- `piles = [3,6,7,11], h = 8        →  4`
- `piles = [30,11,23,4,20], h = 5   →  30`
- `piles = [30,11,23,4,20], h = 6   →  23`

```java
public class Main {
    static int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = Arrays.stream(piles).max().getAsInt();
        while (lo < hi) {
            int k = lo + (hi - lo) / 2;
            long hours = 0;
            for (int p : piles) hours += (p + k - 1) / k;
            if (hours <= h) hi = k; else lo = k + 1;      // k works: try slower
        }
        return lo;
    }

    public static void main(String[] args) {
        System.out.println(minEatingSpeed(new int[]{3, 6, 7, 11}, 8));
        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5));
        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6));
    }
}
```

**Expected output:**

```text
4
30
23
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try k = 1, 2, 3 ... until the hours fit. | O(max · n) | O(1) |
| Optimal | Binary search k in [1, max(piles)]. hours(k) = sum of ceil(p / k). Find the first k with hours <= h. | O(n log max) | O(1) |

### Key trick

hours(k) only goes down as k goes up, so 'finishes in time' is monotonic.

### Follow-ups interviewers ask

- Capacity to ship packages within D days (LeetCode 1011)? Same template.
- Split array largest sum (LeetCode 410)? Same template on the answer.

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- Integer ceil: use (p + k - 1) / k.
- Summing hours in int when piles are huge (use long).
- Starting lo at 0 (division by zero).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log max) time and O(1) extra space.
</details>

<details><summary>What makes it binary-searchable?</summary>
If speed k finishes in time, any speed > k also does. That's monotonic.
</details>

## Quick revision

- **Problem:** Find the slowest eating speed that still finishes all banana piles within h hours.
- **Brute force:** try k = 1, 2, 3 ... until the hours fit. O(max · n).
- **Optimal:** Binary search k in [1, max(piles)]. hours(k) = sum of ceil(p / k). Find the first k with hours <= h. O(n log max) time, O(1) space.
- **Key trick:** hours(k) only goes down as k goes up, so 'finishes in time' is monotonic.
