# Move Zeroes

> **Level:** Beginner · Move all zeros to the end of the array while keeping the order of the other elements, in place.

## In one line

Move all zeros to the end of the array while keeping the order of the other elements, in place.

## Real-life analogy

Students lining up for a photo: everyone who is present (non-zero) steps forward in the same order, and the empty spots end up at the back.

## Why it exists

- **Without it:** the brute force way is to copy non-zeros into a new array, then fill the rest with zeros. That takes O(n) time and O(n) extra space.
- **With it:** Swap each non-zero element with the position of the write pointer, then advance the write pointer. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **read** → **array** (`a[0] = 0`): Zero: just move on. _(read = 0, write = 0, arr = [0,1,0,3,12])_
2. **read** → **write** (`swap 1 to index 0`): Non-zero goes to the write slot. _(read = 1, write = 1, arr = [1,0,0,3,12])_
3. **read** → **write** (`swap 3 to index 1`): Next non-zero. _(read = 3, write = 2, arr = [1,3,0,0,12])_
4. **read** → **write** (`swap 12 to index 2`): Zeros drift to the back. _(read = 4, write = 3, arr = [1,3,12,0,0])_

## Small example

**Problem** (Easy · LeetCode 283): Given `nums`, move all 0s to the end while keeping the relative order of non-zero elements, in place.

**Examples:**

- `[0, 1, 0, 3, 12]  →  [1, 3, 12, 0, 0]`

```java
public class Main {
    static void moveZeroes(int[] a) {
        int write = 0;
        for (int read = 0; read < a.length; read++)
            if (a[read] != 0) {
                int t = a[write]; a[write] = a[read]; a[read] = t;
                write++;
            }
    }

    public static void main(String[] args) {
        int[] a = {0, 1, 0, 3, 12};
        moveZeroes(a);
        System.out.println(Arrays.toString(a));
    }
}
```

**Expected output:**

```text
[1, 3, 12, 0, 0]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | copy non-zeros into a new array, then fill the rest with zeros. | O(n) | O(n) |
| Optimal | Swap each non-zero element with the position of the write pointer, then advance the write pointer. | O(n) | O(1) |

### Key trick

Swapping (instead of overwriting then zero-filling) does it in one pass.

### Follow-ups interviewers ask

- Minimise writes? Only swap when read != write.

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Breaking the order of non-zero elements by swapping from the end.
- Using a nested loop to shift elements.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why does order stay the same?</summary>
Non-zeros are written to the front in the order they are read.
</details>

## Quick revision

- **Problem:** Move all zeros to the end of the array while keeping the order of the other elements, in place.
- **Brute force:** copy non-zeros into a new array, then fill the rest with zeros. O(n).
- **Optimal:** Swap each non-zero element with the position of the write pointer, then advance the write pointer. O(n) time, O(1) space.
- **Key trick:** Swapping (instead of overwriting then zero-filling) does it in one pass.
