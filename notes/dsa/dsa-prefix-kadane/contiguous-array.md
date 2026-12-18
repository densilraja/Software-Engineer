# Contiguous Array

> **Level:** Intermediate · Find the longest subarray with an equal number of 0s and 1s.

## In one line

Find the longest subarray with an equal number of 0s and 1s.

## Real-life analogy

A tug of war where each 1 pulls right and each 0 pulls left. If the rope is at the same position at two moments, the pulls between them cancel out exactly.

## Why it exists

- **Without it:** the brute force way is to for every start, count zeros and ones while extending. That takes O(n²) time and O(1) extra space.
- **With it:** Running balance (+1 for 1, -1 for 0). Store the first index of each balance, seeded {0: -1}. If seen before, length = i - first. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **bit** → **balance** (`0, 0`): [0,0,1,0,0,0,1,1]: balance -1, -2 (new, stored). _(i = 1, bal = -2, best = 0)_
2. **bit** → **balance** (`1: bal -1`): -1 first seen at 0: length 2 - 0 = 2. _(i = 2, bal = -1, best = 2)_
3. **bit** → **balance** (`0, 0, 0`): Balances -2 (seen at 1, length 2), -3, -4 (new). _(i = 5, bal = -4)_
4. **bit** → **balance** (`1: bal -3`): -3 first seen at 4: length 2. _(i = 6, bal = -3)_
5. **first index of balance** → **balance** (`1: bal -2`): -2 first seen at 1: length 7 - 1 = 6. _(i = 7, bal = -2, best = 6)_
6. **balance** → **best length** (`6`): Indices 2..7 hold three 0s and three 1s.

## Small example

**Problem** (Medium · LeetCode 525): Given a binary array `nums`, return the maximum length of a contiguous subarray with equal numbers of 0 and 1.

**Examples:**

- `[0,1]          →  2`
- `[0,1,0]        →  2`
- `[0,0,1,0,0,0,1,1]  →  6`

```java
public class Main {
    static int findMaxLength(int[] nums) {
        Map<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        int bal = 0, best = 0;
        for (int i = 0; i < nums.length; i++) {
            bal += nums[i] == 1 ? 1 : -1;
            if (first.containsKey(bal)) best = Math.max(best, i - first.get(bal));
            else first.put(bal, i);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(findMaxLength(new int[]{0, 1}));
        System.out.println(findMaxLength(new int[]{0, 1, 0}));
        System.out.println(findMaxLength(new int[]{0, 0, 1, 0, 0, 0, 1, 1}));
    }
}
```

**Expected output:**

```text
2
2
6
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for every start, count zeros and ones while extending. | O(n²) | O(1) |
| Optimal | Running balance (+1 for 1, -1 for 0). Store the first index of each balance, seeded {0: -1}. If seen before, length = i - first. | O(n) | O(n) |

### Key trick

Equal counts means the balance returns to a value seen before.

### Follow-ups interviewers ask

- Count such subarrays instead? Store counts, like Subarray Sum Equals K with k = 0.
- Three kinds of values? Use a pair of differences as the map key.

## Real project use

Dashboards answer 'total sales between two dates' from cumulative totals instead of re-adding every row, image libraries use 2-D prefix sums (integral images) for fast blur and face detection, and trading tools use Kadane-style scans to find the best profit streak.

## Common mistakes

- Overwriting the first index (you want the earliest for the longest).
- Seeding with {0: 0} instead of {0: -1}.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>Why store only the first index?</summary>
The earlier the matching balance, the longer the subarray.
</details>

## Quick revision

- **Problem:** Find the longest subarray with an equal number of 0s and 1s.
- **Brute force:** for every start, count zeros and ones while extending. O(n²).
- **Optimal:** Running balance (+1 for 1, -1 for 0). Store the first index of each balance, seeded {0: -1}. If seen before, length = i - first. O(n) time, O(n) space.
- **Key trick:** Equal counts means the balance returns to a value seen before.
