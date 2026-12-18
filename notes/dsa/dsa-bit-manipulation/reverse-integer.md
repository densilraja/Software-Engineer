# Reverse Integer

> **Level:** Intermediate · Reverse the digits of a 32-bit integer, returning 0 on overflow.

## In one line

Reverse the digits of a 32-bit integer, returning 0 on overflow.

## Real-life analogy

Reading a car number plate backwards, but your notepad only fits numbers up to about 2.1 billion. If the reversed number won't fit, you write 0.

## Why it exists

- **Without it:** the brute force way is to convert to a string, reverse, parse with try/catch. That takes O(digits) time and O(digits) extra space.
- **With it:** pop = x % 10, x /= 10. Before res = res · 10 + pop, check res > MAX/10 or res < MIN/10 (and the last-digit cases). That takes O(log x) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **pop x % 10** → **overflow check** (`-123: pop -3`): res = -3. _(x = -12, res = -3)_
2. **pop x % 10** → **res · 10 + pop** (`pop -2`): res = -32. _(x = -1, res = -32)_
3. **pop x % 10** → **res · 10 + pop** (`pop -1`): res = -321. _(x = 0, res = -321)_
4. **overflow check** → **result** (`1534236469 → 0`): 9646324351 would exceed 2147483647.

## Small example

**Problem** (Medium · LeetCode 7): Given int `x`, return x with its digits reversed, or 0 if that overflows 32-bit signed range. You may not use 64-bit ints.

**Examples:**

- `123   →  321`
- `-123  →  -321`
- `120   →  21`
- `1534236469 → 0`

```java
public class Main {
    static int reverse(int x) {
        int res = 0;
        while (x != 0) {
            int pop = x % 10;
            x /= 10;
            if (res > Integer.MAX_VALUE / 10 || (res == Integer.MAX_VALUE / 10 && pop > 7)) return 0;
            if (res < Integer.MIN_VALUE / 10 || (res == Integer.MIN_VALUE / 10 && pop < -8)) return 0;
            res = res * 10 + pop;
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(reverse(123) + " " + reverse(-123) + " " + reverse(120) + " " + reverse(1534236469));
    }
}
```

**Expected output:**

```text
321 -321 21 0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | convert to a string, reverse, parse with try/catch. | O(digits) | O(digits) |
| Optimal | pop = x % 10, x /= 10. Before res = res · 10 + pop, check res > MAX/10 or res < MIN/10 (and the last-digit cases). | O(log x) | O(1) |

### Key trick

Check overflow before multiplying, not after.

### Follow-ups interviewers ask

- Palindrome Number (LeetCode 9): reverse half the digits.
- Math.multiplyExact throws on overflow.

## Real project use

Linux file permissions (rwx = 4, 2, 1) are bit flags, Java's EnumSet and BitSet store flags as bits, Bloom filters and Redis bitmaps track millions of yes/no values compactly, and network code uses masks to split IP addresses into network and host parts.

## Common mistakes

- Using long (the problem forbids it).
- Checking after the overflow has already happened.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log x) time and O(1) extra space.
</details>

<details><summary>Why does % work for negatives?</summary>
In Java -123 % 10 = -3, so the sign carries through automatically.
</details>

## Quick revision

- **Problem:** Reverse the digits of a 32-bit integer, returning 0 on overflow.
- **Brute force:** convert to a string, reverse, parse with try/catch. O(digits).
- **Optimal:** pop = x % 10, x /= 10. Before res = res · 10 + pop, check res > MAX/10 or res < MIN/10 (and the last-digit cases). O(log x) time, O(1) space.
- **Key trick:** Check overflow before multiplying, not after.
