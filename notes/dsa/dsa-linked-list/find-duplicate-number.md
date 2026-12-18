# Find the Duplicate Number

> **Level:** Intermediate · Find the one repeated number in an array of n + 1 values from 1..n without changing it and with O(1) extra space.

## In one line

Find the one repeated number in an array of n + 1 values from 1..n without changing it and with O(1) extra space.

## Real-life analogy

Each house has a sign pointing to another house number. Two houses point to the same house, so following signs from house 0 must eventually loop, and the loop's entrance is the duplicate.

## Why it exists

- **Without it:** the brute force way is to HashSet of seen values, or sort. That takes O(n) time and O(n) (or modifies input) extra space.
- **With it:** i → nums[i] forms a linked list with a cycle. Floyd: find the meeting point, then reset one pointer to 0 and move both by 1 until they meet. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **slow = nums[slow]** → **0→1→3→2→4→2...** (`slow 1, fast 3`): [1,3,4,2,2]: phase 1 starts at index 0. _(phase = 1, slow = 1, fast = 3)_
2. **fast = nums[nums[fast]]** → **0→1→3→2→4→2...** (`slow 3, fast 4`): fast: 3 → 2 → 4. _(slow = 3, fast = 4)_
3. **fast = nums[nums[fast]]** → **0→1→3→2→4→2...** (`slow 2, fast 4`): fast: 4 → 2 → 4. _(slow = 2, fast = 4)_
4. **fast = nums[nums[fast]]** → **0→1→3→2→4→2...** (`slow 4, fast 4`): They meet inside the cycle. _(slow = 4, fast = 4)_
5. **slow = nums[slow]** → **0→1→3→2→4→2...** (`phase 2`): slow from 0: 1, 3, 2. fast from 4: 2, 4, 2. Meet at 2. _(phase = 2, slow = 2, fast = 2)_
6. **0→1→3→2→4→2...** → **duplicate** (`2`): The cycle entrance is the duplicate.

## Small example

**Problem** (Medium · LeetCode 287): `nums` has n + 1 integers in [1, n] with exactly one value repeated (possibly many times). Return it without modifying nums, using O(1) space.

**Examples:**

- `[1,3,4,2,2]  →  2`
- `[3,1,3,4,2]  →  3`

```java
public class Main {
    static int findDuplicate(int[] nums) {
        int slow = 0, fast = 0;
        do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast);
        slow = 0;
        while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }
        return slow;
    }

    public static void main(String[] args) {
        System.out.println(findDuplicate(new int[]{1, 3, 4, 2, 2}));
        System.out.println(findDuplicate(new int[]{3, 1, 3, 4, 2}));
    }
}
```

**Expected output:**

```text
2
3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | HashSet of seen values, or sort. | O(n) | O(n) (or modifies input) |
| Optimal | i → nums[i] forms a linked list with a cycle. Floyd: find the meeting point, then reset one pointer to 0 and move both by 1 until they meet. | O(n) | O(1) |

### Key trick

Two indices pointing to the same value = two nodes pointing to the same next node = a cycle entrance.

### Follow-ups interviewers ask

- Missing number? See Bit Manipulation.
- Find all duplicates (LeetCode 442)? Mark visited by negating values (modifies input).

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Starting from nums[0] in phase 2 instead of index 0.
- Sorting (modifies the input).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. Binary search on the value range with counting is O(n log n), O(1).
</details>

<details><summary>Why is it called a linked list problem?</summary>
Each index is a node and nums[i] is its next pointer.
</details>

## Quick revision

- **Problem:** Find the one repeated number in an array of n + 1 values from 1..n without changing it and with O(1) extra space.
- **Brute force:** HashSet of seen values, or sort. O(n).
- **Optimal:** i → nums[i] forms a linked list with a cycle. Floyd: find the meeting point, then reset one pointer to 0 and move both by 1 until they meet. O(n) time, O(1) space.
- **Key trick:** Two indices pointing to the same value = two nodes pointing to the same next node = a cycle entrance.
