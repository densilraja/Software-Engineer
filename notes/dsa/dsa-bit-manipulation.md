# DSA: Bit Manipulation

> **Level:** Intermediate · Every int is 32 bits. Bitwise operators work on all of them at once: & keeps bits set in both, | sets bits set in either, ^ sets bits that differ, ~ flips all, and << / >> shift.

## In one line

Every int is 32 bits. Bitwise operators work on all of them at once: & keeps bits set in both, | sets bits set in either, ^ sets bits that differ, ~ flips all, and << / >> shift.

## Real-life analogy

A row of 32 light switches. A mask is a stencil that lets you flip, test or clear certain switches without touching the rest.

## Why it exists

- **Without it:** you use arrays, sets or arithmetic loops for things the CPU can do in one instruction.
- **With it:** operations like 'is bit k set', 'remove the lowest 1' or 'cancel out pairs' are O(1), and often remove the need for extra memory.

## How it works

Each numbered step below matches one move in the animation above.

1. **next number** → **running XOR** (`0 ^ 4 = 4`): 100. _(acc = 4)_
2. **next number** → **running XOR** (`4 ^ 1 = 5`): 101. _(acc = 5)_
3. **next number** → **running XOR** (`5 ^ 2 = 7`): 111. _(acc = 7)_
4. **running XOR** → **pairs cancel** (`7 ^ 1 = 6, 6 ^ 2 = 4`): The 1s and 2s cancel. _(acc = 4)_
5. **pairs cancel** → **the single one** (`4`): O(n) time, O(1) space.

## Small example

The handful of tricks that solve most interview bit problems.

```java
public class Main {
    public static void main(String[] args) {
        int x = 12;                                         // 1100
        System.out.println(Integer.toBinaryString(x));
        System.out.println("bit 2 set? " + (((x >> 2) & 1) == 1));
        System.out.println("set bit 0: " + Integer.toBinaryString(x | 1));
        System.out.println("clear lowest 1: " + Integer.toBinaryString(x & (x - 1)));
        System.out.println("lowest 1 only: " + Integer.toBinaryString(x & -x));
        System.out.println("a ^ a = " + (7 ^ 7) + ", a ^ 0 = " + (7 ^ 0));
        System.out.println("power of two? " + (x > 0 && (x & (x - 1)) == 0) + " / " + (16 > 0 && (16 & 15) == 0));
        System.out.println(">> keeps sign: " + (-8 >> 1) + ", >>> fills zeros: " + (-8 >>> 28));
    }
}
```

**Expected output:**

```text
1100
bit 2 set? true
set bit 0: 1101
clear lowest 1: 1000
lowest 1 only: 100
a ^ a = 0, a ^ 0 = 7
power of two? false / true
>> keeps sign: -4, >>> fills zeros: 15
```

## Hands-on: more code and commands

### How to recognise this pattern

- "Every element appears twice except one": XOR.
- O(1) extra space with numbers in a known range.
- Count set bits, power of two, single bit checks.
- Add without + or -, or reverse bits.
- Subsets of a small set (n <= 20) as a bitmask.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Single Number](#lesson=dsa-bit-manipulation/single-number) | Easy | res ^= x for every x. |
| 2 | [Number of 1 Bits](#lesson=dsa-bit-manipulation/number-of-1-bits) | Easy | while n != 0: n &= n - 1; count++. |
| 3 | [Counting Bits](#lesson=dsa-bit-manipulation/counting-bits) | Easy | DP: ans[i] = ans[i >> 1] + (i & 1). |
| 4 | [Reverse Bits](#lesson=dsa-bit-manipulation/reverse-bits) | Easy | 32 times: res = (res << 1) | (n & 1); n >>>= 1. |
| 5 | [Missing Number](#lesson=dsa-bit-manipulation/missing-number) | Easy | res = n; for i: res ^= i ^ nums[i]. |
| 6 | [Sum of Two Integers](#lesson=dsa-bit-manipulation/sum-of-two-integers) | Medium | while b != 0: carry = (a & b) << 1; a ^= b; b = carry. |
| 7 | [Reverse Integer](#lesson=dsa-bit-manipulation/reverse-integer) | Medium | pop = x % 10, x /= 10. Before res = res · 10 + pop, check res > MAX/10 or res < MIN/10 (and the last-digit cases). |

## Real project use

Linux file permissions (rwx = 4, 2, 1) are bit flags, Java's EnumSet and BitSet store flags as bits, Bloom filters and Redis bitmaps track millions of yes/no values compactly, and network code uses masks to split IP addresses into network and host parts.

## Common mistakes

- Using >> instead of >>> for unsigned shifts in Java.
- Operator precedence: x & 1 == 0 parses as x & (1 == 0). Use brackets.
- Shifting by 32 or more (Java masks the shift to 5 bits, so 1 << 32 == 1).
- Forgetting negative numbers are two's complement.

## Interview corner

<details><summary>Why does x & (x - 1) clear the lowest set bit?</summary>
x - 1 flips the lowest 1 to 0 and all zeros below it to 1, so ANDing keeps everything above and removes that 1.
</details>

<details><summary>What does XOR give you?</summary>
a ^ a = 0 and a ^ 0 = a, and order doesn't matter, so XORing a list cancels every pair.
</details>

## Quick revision

- **Check bit k:** (x >> k) & 1.
- **Clear lowest 1:** x & (x - 1).
- **XOR:** a ^ a = 0, a ^ 0 = a.
- **Java:** >>> is the unsigned right shift.
