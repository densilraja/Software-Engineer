# Two Sum

> **Level:** Beginner · Given an array and a target, return the indices of the two numbers that add up to the target.

## In one line

Given an array and a target, return the indices of the two numbers that add up to the target.

## Real-life analogy

Looking for a dance partner of the right height. As each person walks in, you check the register: "is someone of exactly the height I need already here?" If not, you write your own height in the register and wait.

## Why it exists

- **Without it:** the brute force way is to check every pair (i, j) with two loops. That takes O(n²) time.
- **With it:** For each number, look up target - x in a HashMap of values seen so far; if missing, store x → index. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **nums = [3, 2, 4]** → **need = 6 - x** (`i=0, x=3`): We need 6 - 3 = 3. _(i = 0, need = 3, seen = {})_
2. **need = 6 - x** → **seen** (`3 in seen? no`): Check before inserting, so 3 can't pair with itself.
3. **nums = [3, 2, 4]** → **seen** (`put 3 → 0`): Store the number and its index. _(seen = {3:0})_
4. **nums = [3, 2, 4]** → **need = 6 - x** (`i=1, x=2`): We need 4. _(i = 1, need = 4)_
5. **nums = [3, 2, 4]** → **seen** (`put 2 → 1`): 4 isn't there yet, so store 2. _(seen = {3:0, 2:1})_
6. **nums = [3, 2, 4]** → **need = 6 - x** (`i=2, x=4`): We need 2. _(i = 2, need = 2)_
7. **seen** → **Answer** (`2 found at 1 → [1, 2]`): Found in O(1). Total work: one pass. _(answer = [1, 2])_

## Small example

**Problem** (Easy · LeetCode 1 · Blind 75): Given `nums` and `target`, return indices `i != j` with `nums[i] + nums[j] == target`. Exactly one answer exists.

**Examples:**

- `nums = [2, 7, 11, 15], target = 9  →  [0, 1]   (2 + 7 = 9)`
- `nums = [3, 2, 4], target = 6        →  [1, 2]`

```java
public class Main {
    static int[] bruteForce(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++)
            for (int j = i + 1; j < nums.length; j++)
                if (nums[i] + nums[j] == target) return new int[]{i, j};
        return new int[0];
    }

    static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();      // value -> index
        for (int i = 0; i < nums.length; i++) {
            Integer j = seen.get(target - nums[i]);
            if (j != null) return new int[]{j, i};
            seen.put(nums[i], i);
        }
        return new int[0];
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));
        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6)));
        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6)));
        System.out.println("brute agrees: " + Arrays.equals(bruteForce(new int[]{3, 2, 4}, 6), twoSum(new int[]{3, 2, 4}, 6)));
    }
}
```

**Expected output:**

```text
[0, 1]
[1, 2]
[0, 1]
brute agrees: true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | check every pair (i, j) with two loops. | O(n²) | O(1) |
| Optimal | For each number, look up target - x in a HashMap of values seen so far; if missing, store x → index. | O(n) | O(n) |

### Key trick

Check for the complement before inserting the current number, so a number never pairs with itself (e.g. target 6 with a single 3).

### Follow-ups interviewers ask

- What if the array is sorted? Use two pointers for O(1) space (Two Sum II).
- Return all pairs, not one? Use counts and handle duplicates carefully.
- Three numbers? Sort + two pointers per element (3Sum), O(n²).

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Inserting x before checking, which pairs an element with itself.
- Returning values instead of indices.
- Sorting first and losing the original indices.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>Why not sort and use two pointers?</summary>
Sorting is O(n log n) and loses original indices unless you sort index pairs. The HashMap approach is O(n) and keeps indices.
</details>

<details><summary>How does it handle duplicates like [3, 3], target 6?</summary>
At index 1 we look up 3 before inserting the second 3; the map already holds 3 → 0, so we return [0, 1].
</details>

## Quick revision

- **Problem:** Given an array and a target, return the indices of the two numbers that add up to the target.
- **Brute force:** check every pair (i, j) with two loops. O(n²).
- **Optimal:** For each number, look up target - x in a HashMap of values seen so far; if missing, store x → index. O(n) time, O(n) space.
- **Key trick:** look up target - x before storing x
