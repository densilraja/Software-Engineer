# Missing Number

> **Level:** Beginner · Find the one number missing from 0..n.

## In one line

Find the one number missing from 0..n.

## Real-life analogy

A class register numbered 0 to n with one roll number missing. Tick off every number that's present and the unticked one is missing.

## Why it exists

- **Without it:** the brute force way is to sort and scan, or HashSet. That takes O(n log n) / O(n) time and O(1) / O(n) extra space.
- **With it:** res = n; for i: res ^= i ^ nums[i]. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **res = n** → **^ index** (`res = 3`): [3,0,1]. _(res = 3)_
2. **^ index** → **^ value** (`^ 0 ^ 3`): res = 0. _(res = 0)_
3. **^ index** → **^ value** (`^ 1 ^ 0`): res = 1. _(res = 1)_
4. **^ index** → **^ value** (`^ 2 ^ 1`): res = 2. _(res = 2)_
5. **^ value** → **missing** (`2`): 0, 1 and 3 all cancelled.

## Small example

**Problem** (Easy · LeetCode 268 · Blind 75): Given `nums` with n distinct numbers from [0, n], return the missing one.

**Examples:**

- `[3,0,1]              →  2`
- `[9,6,4,2,3,5,7,0,1]  →  8`

```java
public class Main {
    static int missingNumber(int[] nums) {
        int res = nums.length;
        for (int i = 0; i < nums.length; i++) res ^= i ^ nums[i];
        return res;
    }

    public static void main(String[] args) {
        System.out.println(missingNumber(new int[]{3, 0, 1}) + " " + missingNumber(new int[]{9, 6, 4, 2, 3, 5, 7, 0, 1}) + " " + missingNumber(new int[]{0}));
    }
}
```

**Expected output:**

```text
2 8 1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | sort and scan, or HashSet. | O(n log n) / O(n) | O(1) / O(n) |
| Optimal | res = n; for i: res ^= i ^ nums[i]. | O(n) | O(1) |

### Key trick

Every present number cancels with its index; the missing one is left.

### Follow-ups interviewers ask

- Find the duplicate and missing (LeetCode 645).
- First Missing Positive (LeetCode 41): cyclic sort in place.

## Real project use

Linux file permissions (rwx = 4, 2, 1) are bit flags, Java's EnumSet and BitSet store flags as bits, Bloom filters and Redis bitmaps track millions of yes/no values compactly, and network code uses masks to split IP addresses into network and host parts.

## Common mistakes

- Overflow with the sum formula for big n (int).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space. Sum formula also works; use long or XOR to avoid overflow.
</details>

<details><summary>XOR or sum?</summary>
Both are O(n), O(1). XOR can't overflow.
</details>

## Quick revision

- **Problem:** Find the one number missing from 0..n.
- **Brute force:** sort and scan, or HashSet. O(n log n) / O(n).
- **Optimal:** res = n; for i: res ^= i ^ nums[i]. O(n) time, O(1) space.
- **Key trick:** Every present number cancels with its index; the missing one is left.
