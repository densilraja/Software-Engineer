# Number of 1 Bits

> **Level:** Beginner · Count the 1 bits in a 32-bit integer (Hamming weight).

## In one line

Count the 1 bits in a 32-bit integer (Hamming weight).

## Real-life analogy

Counting lit bulbs by switching off the lowest lit bulb one at a time until none are lit.

## Why it exists

- **Without it:** the brute force way is to check all 32 bits with (n >>> i) & 1. That takes O(32) time and O(1) extra space.
- **With it:** while n != 0: n &= n - 1; count++. That takes O(number of 1 bits) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **n** → **n & (n - 1)** (`1011 → 1010`): 11. _(n = 1010, count = 1)_
2. **n & (n - 1)** → **n & (n - 1)** (`1010 → 1000`): Second 1 bit removed. _(n = 1000, count = 2)_
3. **n & (n - 1)** → **count** (`1000 → 0`): Last 1 bit removed. _(n = 0, count = 3)_
4. **count** → **answer** (`3`): Three loops for three 1 bits.

## Small example

**Problem** (Easy · LeetCode 191 · Blind 75): Given an int `n` (treated as unsigned), return the number of 1 bits.

**Examples:**

- `11 (1011)          →  3`
- `128 (10000000)     →  1`
- `-3 (all ones but 1) →  31`

```java
public class Main {
    static int hammingWeight(int n) {
        int count = 0;
        while (n != 0) { n &= n - 1; count++; }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(hammingWeight(11) + " " + hammingWeight(128) + " " + hammingWeight(-3) + " " + Integer.bitCount(-3));
    }
}
```

**Expected output:**

```text
3 1 31 31
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | check all 32 bits with (n >>> i) & 1. | O(32) | O(1) |
| Optimal | while n != 0: n &= n - 1; count++. | O(number of 1 bits) | O(1) |

### Key trick

Each n & (n - 1) removes exactly one 1.

### Follow-ups interviewers ask

- Counting Bits for 0..n.
- Hamming distance (LeetCode 461) = bitCount(a ^ b).

## Real project use

Linux file permissions (rwx = 4, 2, 1) are bit flags, Java's EnumSet and BitSet store flags as bits, Bloom filters and Redis bitmaps track millions of yes/no values compactly, and network code uses masks to split IP addresses into network and host parts.

## Common mistakes

- Using >> with a negative number in a while (n != 0) loop: it never reaches 0.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(number of 1 bits) time and O(1) extra space. Integer.bitCount(n) does it with a few CPU instructions.
</details>

<details><summary>Why does >> loop forever on negatives?</summary>
Arithmetic shift copies the sign bit, so -1 >> 1 is still -1. Use >>> or the n & (n - 1) trick.
</details>

## Quick revision

- **Problem:** Count the 1 bits in a 32-bit integer (Hamming weight).
- **Brute force:** check all 32 bits with (n >>> i) & 1. O(32).
- **Optimal:** while n != 0: n &= n - 1; count++. O(number of 1 bits) time, O(1) space.
- **Key trick:** Each n & (n - 1) removes exactly one 1.
