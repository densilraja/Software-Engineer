# Single Number

> **Level:** Beginner · Every number appears twice except one; find it.

## In one line

Every number appears twice except one; find it.

## Real-life analogy

A cloakroom where everyone hands in two matching gloves except one person. Pair the gloves off and the leftover glove is the answer.

## Why it exists

- **Without it:** the brute force way is to HashMap of counts, or a HashSet adding and removing. That takes O(n) time and O(n) extra space.
- **With it:** res ^= x for every x. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **x** → **res ^= x** (`2, 2`): [2,2,1]: 2 ^ 2 = 0. _(res = 0)_
2. **res ^= x** → **pairs → 0** (`pair gone`): The two 2s left nothing behind. _(res = 0)_
3. **x** → **res ^= x** (`0 ^ 1 = 1`): Only the single 1 changes res. _(res = 1)_
4. **res ^= x** → **single** (`1`): The number without a partner.

## Small example

**Problem** (Easy · LeetCode 136): Given non-empty `nums` where every element appears twice except one, return that one in O(n) time and O(1) space.

**Examples:**

- `[2,2,1]      →  1`
- `[4,1,2,1,2]  →  4`

```java
public class Main {
    static int singleNumber(int[] nums) {
        int res = 0;
        for (int x : nums) res ^= x;
        return res;
    }

    public static void main(String[] args) {
        System.out.println(singleNumber(new int[]{2, 2, 1}) + " " + singleNumber(new int[]{4, 1, 2, 1, 2}) + " " + singleNumber(new int[]{-3, 7, 7}));
    }
}
```

**Expected output:**

```text
1 4 -3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | HashMap of counts, or a HashSet adding and removing. | O(n) | O(n) |
| Optimal | res ^= x for every x. | O(n) | O(1) |

### Key trick

XOR is commutative and a ^ a = 0.

### Follow-ups interviewers ask

- Every element three times except one (LeetCode 137)? Count bits mod 3.
- Two singles (LeetCode 260)? Split by any set bit of their XOR.

## Real project use

Linux file permissions (rwx = 4, 2, 1) are bit flags, Java's EnumSet and BitSet store flags as bits, Bloom filters and Redis bitmaps track millions of yes/no values compactly, and network code uses masks to split IP addresses into network and host parts.

## Common mistakes

- Sorting (O(n log n)).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Does order matter?</summary>
No. XOR is commutative and associative.
</details>

## Quick revision

- **Problem:** Every number appears twice except one; find it.
- **Brute force:** HashMap of counts, or a HashSet adding and removing. O(n).
- **Optimal:** res ^= x for every x. O(n) time, O(1) space.
- **Key trick:** XOR is commutative and a ^ a = 0.
