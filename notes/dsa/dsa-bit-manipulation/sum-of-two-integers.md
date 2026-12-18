# Sum of Two Integers

> **Level:** Intermediate · Add two integers without using + or -.

## In one line

Add two integers without using + or -.

## Real-life analogy

Adding in binary on paper: write the column sums ignoring carries (XOR), note the carries separately (AND, shifted left), and keep adding them until no carry is left.

## Why it exists

- **Without it:** the brute force way is to loop incrementing (uses +). That takes O(|b|) time and O(1) extra space.
- **With it:** while b != 0: carry = (a & b) << 1; a ^= b; b = carry. That takes O(32) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **a ^ b** → **repeat while carry** (`2 ^ 3 = 1`): 010 ^ 011 = 001. _(a = 1)_
2. **(a & b) << 1** → **repeat while carry** (`(2 & 3) << 1 = 4`): Carry 100. _(b = 4)_
3. **a ^ b** → **repeat while carry** (`1 ^ 4 = 5`): No common bits now. _(a = 5, b = 0)_
4. **repeat while carry** → **sum** (`5`): Carry is 0: done.

## Small example

**Problem** (Medium · LeetCode 371 · Blind 75): Given `a` and `b`, return a + b without the + and - operators.

**Examples:**

- `1, 2   →  3`
- `2, 3   →  5`
- `-2, 3  →  1`

```java
public class Main {
    static int getSum(int a, int b) {
        while (b != 0) {
            int carry = (a & b) << 1;
            a ^= b;
            b = carry;
        }
        return a;
    }

    public static void main(String[] args) {
        System.out.println(getSum(1, 2) + " " + getSum(2, 3) + " " + getSum(-2, 3) + " " + getSum(-5, -7));
    }
}
```

**Expected output:**

```text
3 5 1 -12
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | loop incrementing (uses +). | O(|b|) | O(1) |
| Optimal | while b != 0: carry = (a & b) << 1; a ^= b; b = carry. | O(32) | O(1) |

### Key trick

Two's complement makes negatives work with the same loop.

### Follow-ups interviewers ask

- Subtract: a + (~b + 1).
- Multiply with shifts and adds (Russian peasant).

## Real project use

Linux file permissions (rwx = 4, 2, 1) are bit flags, Java's EnumSet and BitSet store flags as bits, Bloom filters and Redis bitmaps track millions of yes/no values compactly, and network code uses masks to split IP addresses into network and host parts.

## Common mistakes

- Worrying about negatives (Java's fixed 32-bit ints make it terminate).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(32) time and O(1) extra space.
</details>

<details><summary>Why does it terminate?</summary>
The carry shifts left each loop; after at most 32 steps it falls off the end and becomes 0.
</details>

## Quick revision

- **Problem:** Add two integers without using + or -.
- **Brute force:** loop incrementing (uses +). O(|b|).
- **Optimal:** while b != 0: carry = (a & b) << 1; a ^= b; b = carry. O(32) time, O(1) space.
- **Key trick:** Two's complement makes negatives work with the same loop.
