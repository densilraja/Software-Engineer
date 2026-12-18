# Subarray Sum Equals K

> **Level:** Intermediate · Count how many contiguous subarrays add up to exactly k.

## In one line

Count how many contiguous subarrays add up to exactly k.

## Real-life analogy

Checking your bank statement for any period where you spent exactly ₹500. If today's running balance minus ₹500 equals some earlier balance, the period between then and now is one answer.

## Why it exists

- **Without it:** the brute force way is to try every start and end with a running sum. That takes O(n²) time and O(1) extra space.
- **With it:** map of prefix sum → count, seeded {0:1}. For each x: sum += x; ans += map[sum - k]; map[sum]++. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next number** → **running prefix** (`1`): [1,2,3], k = 3: sum = 1, need 1 - 3 = -2: none. _(x = 1, sum = 1, need = -2, count = 0)_
2. **running prefix** → **prefix counts** (`store 1`): map = {0:1, 1:1}. _(map = {0:1,1:1})_
3. **next number** → **running prefix** (`2: sum 3`): need 3 - 3 = 0, found once: [1,2]. _(x = 2, sum = 3, need = 0, count = 1)_
4. **next number** → **running prefix** (`3: sum 6`): need 6 - 3 = 3, found once: [3]. _(x = 3, sum = 6, need = 3, count = 2)_
5. **prefix counts** → **count** (`2`): Two subarrays sum to 3.

## Small example

**Problem** (Medium · LeetCode 560): Given `nums` (may contain negatives) and `k`, return the number of contiguous subarrays whose sum equals k.

**Examples:**

- `nums = [1,1,1], k = 2     →  2`
- `nums = [1,2,3], k = 3     →  2`
- `nums = [3,4,-7,1,3,3,1,-4], k = 7  →  4`

```java
public class Main {
    static int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int sum = 0, count = 0;
        for (int x : nums) {
            sum += x;
            count += seen.getOrDefault(sum - k, 0);
            seen.merge(sum, 1, Integer::sum);
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(subarraySum(new int[]{1, 1, 1}, 2));
        System.out.println(subarraySum(new int[]{1, 2, 3}, 3));
        System.out.println(subarraySum(new int[]{3, 4, -7, 1, 3, 3, 1, -4}, 7));
    }
}
```

**Expected output:**

```text
2
2
4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every start and end with a running sum. | O(n²) | O(1) |
| Optimal | map of prefix sum → count, seeded {0:1}. For each x: sum += x; ans += map[sum - k]; map[sum]++. | O(n) | O(n) |

### Key trick

sum(i..j) = pre[j] - pre[i-1] = k means pre[i-1] = pre[j] - k.

### Follow-ups interviewers ask

- Longest subarray with sum k? Store the first index of each prefix instead of a count.
- Divisible by k (LeetCode 974)? Store prefix % k (fix negatives).

## Real project use

Dashboards answer 'total sales between two dates' from cumulative totals instead of re-adding every row, image libraries use 2-D prefix sums (integral images) for fast blur and face detection, and trading tools use Kadane-style scans to find the best profit streak.

## Common mistakes

- Using a sliding window (breaks with negatives).
- Forgetting the {0: 1} seed, which misses subarrays starting at index 0.
- Updating the map before reading it (counts the empty subarray when k = 0).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>Why seed with {0: 1}?</summary>
An empty prefix has sum 0, so a subarray from index 0 to j with sum k is counted when pre[j] - k = 0.
</details>

## Quick revision

- **Problem:** Count how many contiguous subarrays add up to exactly k.
- **Brute force:** try every start and end with a running sum. O(n²).
- **Optimal:** map of prefix sum → count, seeded {0:1}. For each x: sum += x; ans += map[sum - k]; map[sum]++. O(n) time, O(n) space.
- **Key trick:** sum(i..j) = pre[j] - pre[i-1] = k means pre[i-1] = pre[j] - k.
