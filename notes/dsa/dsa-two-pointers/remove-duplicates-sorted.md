# Remove Duplicates from Sorted Array

> **Level:** Beginner · Remove duplicates from a sorted array in place and return the number of unique elements.

## In one line

Remove duplicates from a sorted array in place and return the number of unique elements.

## Real-life analogy

Copying attendance names into a clean register. You read the messy list one name at a time and only write a name if it differs from the last name you wrote.

## Why it exists

- **Without it:** the brute force way is to copy unique values to a new list (or a LinkedHashSet) and write them back. That takes O(n) time and O(n) extra space.
- **With it:** Keep a write index; for each element that differs from the last written one, write it and advance. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **read pointer** → **last kept value** (`0 == 0`): Duplicate: skip. _(read = 1, write = 1)_
2. **read pointer** → **write pointer** (`1 != 0 → write`): New value: write it at index 1. _(read = 2, write = 2)_
3. **read pointer** → **last kept value** (`1, 1 duplicates`): Skip both. _(read = 4)_
4. **read pointer** → **write pointer** (`2, 3, 4 written`): Each new value is written once. _(write = 5)_
5. **write pointer** → **front of array** (`k = 5`): [0,1,2,3,4] at the front.

## Small example

**Problem** (Easy · LeetCode 26): Given sorted `nums`, remove duplicates in place so each unique element appears once at the front; return k, the count of unique elements.

**Examples:**

- `[0,0,1,1,1,2,2,3,3,4]  →  k = 5, front = [0,1,2,3,4]`

```java
public class Main {
    static int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        int write = 1;
        for (int read = 1; read < nums.length; read++)
            if (nums[read] != nums[write - 1]) nums[write++] = nums[read];
        return write;
    }

    public static void main(String[] args) {
        int[] a = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};
        int k = removeDuplicates(a);
        System.out.println(k + " " + Arrays.toString(Arrays.copyOf(a, k)));
    }
}
```

**Expected output:**

```text
5 [0, 1, 2, 3, 4]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | copy unique values to a new list (or a LinkedHashSet) and write them back. | O(n) | O(n) |
| Optimal | Keep a write index; for each element that differs from the last written one, write it and advance. | O(n) | O(1) |

### Key trick

Because the array is sorted, duplicates are adjacent: compare with the last kept value only.

### Follow-ups interviewers ask

- Allow at most two copies (LeetCode 80)? Compare with nums[write - 2].
- Unsorted input? Use a HashSet or sort first.

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Returning the array instead of k.
- Comparing with nums[read - 1] after it has been overwritten in other variants.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>What does the caller see beyond index k?</summary>
Anything; only the first k elements matter.
</details>

## Quick revision

- **Problem:** Remove duplicates from a sorted array in place and return the number of unique elements.
- **Brute force:** copy unique values to a new list (or a LinkedHashSet) and write them back. O(n).
- **Optimal:** Keep a write index; for each element that differs from the last written one, write it and advance. O(n) time, O(1) space.
- **Key trick:** Because the array is sorted, duplicates are adjacent: compare with the last kept value only.
