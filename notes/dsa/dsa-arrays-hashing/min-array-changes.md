# Minimum Array Changes to Make Differences Equal

> **Level:** Intermediate · Change the fewest elements so every mirror pair (i, n-1-i) has the same absolute difference X.

## In one line

Change the fewest elements so every mirror pair (i, n-1-i) has the same absolute difference X.

## Real-life analogy

Seats in a hall are paired left and right. You want every pair's height gap to be the same X. For each pair you know: no change if its gap is already X, one change if one seat can be adjusted to reach X, else two.

## Why it exists

- **Without it:** the brute force way is to try every X from 0 to k and, for each X, check every pair. That takes O(n·k) time and O(1) extra space.
- **With it:** For each pair with d = |a-b| and reach = max(max(a,b), k - min(a,b)): X = d costs 0, X ≤ reach costs 1, larger X costs 2. Count d values, and count how many pairs have reach < X with a prefix sum, then cost(X) = pairs - same[X] + tooFar(X). That takes O(n + k) time and O(k) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **mirror pairs** → **gap d, reach** (`(1,3): d=2, reach=3`): nums = [1,0,1,2,4,3], k = 4. Pair 1. _(d = 2, reach = 3)_
2. **mirror pairs** → **gap d, reach** (`(0,4): d=4, reach=4`): Pair 2. _(d = 4, reach = 4)_
3. **mirror pairs** → **gap d, reach** (`(1,2): d=1, reach=3`): Pair 3. _(d = 1, reach = 3)_
4. **gap d, reach** → **try each X** (`X = 2`): Pair 1 costs 0; pairs 2 and 3 can each reach 2 with one change. _(X = 2, cost = 2)_
5. **gap d, reach** → **try each X** (`X = 4`): Pair 2 costs 0; pairs 1 and 3 have reach 3 < 4, so 2 changes each. _(X = 4, cost = 4)_
6. **try each X** → **Answer** (`2`): The best X gives 2 changes.

## Small example

**Problem** (Medium · LeetCode 3224): Given `nums` of even length n with values in [0, k], you may replace any element with any integer in [0, k]. Find the minimum number of changes so that some X makes `|nums[i] - nums[n-1-i]| == X` for every i.

**Examples:**

- `nums = [1,0,1,2,4,3], k = 4  →  2`
- `nums = [0,1,2,3,3,6,5,4], k = 6  →  2`

```java
public class Main {
    static int minChanges(int[] nums, int k) {
        int n = nums.length, pairs = n / 2;
        int[] same = new int[k + 1];      // pairs whose gap is already X
        int[] reachCnt = new int[k + 2];  // pairs whose one-change reach is exactly r
        for (int i = 0; i < pairs; i++) {
            int a = nums[i], b = nums[n - 1 - i];
            int d = Math.abs(a - b);
            int reach = Math.max(Math.max(a, b), k - Math.min(a, b));
            same[d]++;
            reachCnt[reach]++;
        }
        int best = Integer.MAX_VALUE, tooFar = 0;     // tooFar = pairs with reach < X
        for (int x = 0; x <= k; x++) {
            if (x > 0) tooFar += reachCnt[x - 1];
            int cost = (pairs - same[x]) + tooFar;
            best = Math.min(best, cost);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(minChanges(new int[]{1, 0, 1, 2, 4, 3}, 4));
        System.out.println(minChanges(new int[]{0, 1, 2, 3, 3, 6, 5, 4}, 6));
    }
}
```

**Expected output:**

```text
2
2
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every X from 0 to k and, for each X, check every pair. | O(n·k) | O(1) |
| Optimal | For each pair with d = \|a-b\| and reach = max(max(a,b), k - min(a,b)): X = d costs 0, X ≤ reach costs 1, larger X costs 2. Count d values, and count how many pairs have reach < X with a prefix sum, then cost(X) = pairs - same[X] + tooFar(X). | O(n + k) | O(k) |

### Key trick

One change can move the gap anywhere from 0 up to reach; anything above reach needs both elements changed.

### Follow-ups interviewers ask

- Why is reach = max(max(a,b), k - min(a,b))? Keep the bigger value and set the other to 0, or keep the smaller value and set the other to k.
- Same idea with a difference array is the standard way to answer 'cost for every X' in one pass.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Assuming one change can always reach any X.
- Trying only the X values that already appear; the fix may need a new X (though an existing d is always optimal or tied).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n + k) time and O(k) extra space.
</details>

<details><summary>Why do we only need cost(X) for X in 0..k?</summary>
Values are in [0, k], so no difference can be larger than k.
</details>

## Quick revision

- **Problem:** Change the fewest elements so every mirror pair (i, n-1-i) has the same absolute difference X.
- **Brute force:** try every X from 0 to k and, for each X, check every pair. O(n·k).
- **Optimal:** For each pair with d = |a-b| and reach = max(max(a,b), k - min(a,b)): X = d costs 0, X ≤ reach costs 1, larger X costs 2. Count d values, and count how many pairs have reach < X with a prefix sum, then cost(X) = pairs - same[X] + tooFar(X). O(n + k) time, O(k) space.
- **Key trick:** One change can move the gap anywhere from 0 up to reach; anything above reach needs both elements changed.
