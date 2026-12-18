# Reverse Bits

> **Level:** Beginner · Reverse the order of the 32 bits of an integer.

## In one line

Reverse the order of the 32 bits of an integer.

## Real-life analogy

Reading a 32-bulb strip from right to left and copying each bulb onto a new strip from left to right.

## Why it exists

- **Without it:** the brute force way is to build a 32-char string, reverse, parse. That takes O(32) time and O(32) extra space.
- **With it:** 32 times: res = (res << 1) | (n & 1); n >>>= 1. That takes O(32) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **n's lowest bit** → **res << 1 | bit** (`bit 0 = 0`): n ends in ...11100. _(step = 1, res = 0)_
2. **n's lowest bit** → **res << 1 | bit** (`bits 1, 2 = 0, 1`): res = 001. _(step = 3, res = 001)_
3. **n >>>= 1** → **res << 1 | bit** (`bits 3, 4 = 1, 1`): res = 00111. _(step = 5, res = 00111)_
4. **res << 1 | bit** → **after 32 steps** (`964176192`): After all 32 bits.

## Small example

**Problem** (Easy · LeetCode 190 · Blind 75): Given a 32-bit unsigned integer `n`, return the integer with its bits reversed.

**Examples:**

- `00000010100101000001111010011100  →  00111001011110000010100101000000 (964176192)`

```java
public class Main {
    static int reverseBits(int n) {
        int res = 0;
        for (int i = 0; i < 32; i++) { res = (res << 1) | (n & 1); n >>>= 1; }
        return res;
    }

    public static void main(String[] args) {
        int n = Integer.parseUnsignedInt("00000010100101000001111010011100", 2);
        int r = reverseBits(n);
        System.out.println(r + " " + (r == Integer.reverse(n)));
        System.out.println(Integer.toUnsignedString(reverseBits(1)));
    }
}
```

**Expected output:**

```text
964176192 true
2147483648
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | build a 32-char string, reverse, parse. | O(32) | O(32) |
| Optimal | 32 times: res = (res << 1) \| (n & 1); n >>>= 1. | O(32) | O(1) |

### Key trick

Use >>> so the sign bit doesn't get copied in.

### Follow-ups interviewers ask

- Called many times? Cache 8-bit chunks in a 256-entry table.
- Integer.reverse(n) is built in.

## Real project use

Linux file permissions (rwx = 4, 2, 1) are bit flags, Java's EnumSet and BitSet store flags as bits, Bloom filters and Redis bitmaps track millions of yes/no values compactly, and network code uses masks to split IP addresses into network and host parts.

## Common mistakes

- Stopping when n becomes 0 (must do all 32 steps).
- Using >> on negative numbers.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(32) time and O(1) extra space. Divide and conquer swaps halves, quarters, etc. with masks.
</details>

<details><summary>Why exactly 32 steps?</summary>
Leading zeros of n become trailing zeros of the result and still need to be shifted in.
</details>

## Quick revision

- **Problem:** Reverse the order of the 32 bits of an integer.
- **Brute force:** build a 32-char string, reverse, parse. O(32).
- **Optimal:** 32 times: res = (res << 1) | (n & 1); n >>>= 1. O(32) time, O(1) space.
- **Key trick:** Use >>> so the sign bit doesn't get copied in.
