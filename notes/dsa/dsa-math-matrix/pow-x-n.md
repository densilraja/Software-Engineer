# Pow(x, n)

> **Level:** Intermediate · Compute x to the power n in O(log n).

## In one line

Compute x to the power n in O(log n).

## Real-life analogy

To get 2^16 you don't multiply 2 sixteen times; you square 2 four times: 4, 16, 256, 65536.

## Why it exists

- **Without it:** the brute force way is to multiply x by itself |n| times. That takes O(n) time and O(1) extra space.
- **With it:** Use long N = n; if negative, x = 1/x, N = -N. While N > 0: if N is odd, res *= x; x *= x; N /= 2. That takes O(log n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **n in binary** → **odd? res *= x** (`n 10 = 1010b`): Even: skip. _(n = 10, x = 2, res = 1)_
2. **x *= x, n /= 2** → **odd? res *= x** (`n 5: odd`): res = 4. _(n = 5, x = 4, res = 4)_
3. **x *= x, n /= 2** → **odd? res *= x** (`n 2: even`): x = 16 → 256. _(n = 2, x = 16)_
4. **x *= x, n /= 2** → **odd? res *= x** (`n 1: odd`): res = 4 × 256 = 1024. _(n = 1, x = 256, res = 1024)_
5. **odd? res *= x** → **result** (`1024`): 4 multiplications of x instead of 10.

## Small example

**Problem** (Medium · LeetCode 50): Implement `myPow(x, n)`; n can be negative and as small as -2^31.

**Examples:**

- `2.0, 10   →  1024.0`
- `2.1, 3    →  9.261`
- `2.0, -2   →  0.25`

```java
public class Main {
    static double myPow(double x, int n) {
        long N = n;
        if (N < 0) { x = 1 / x; N = -N; }
        double res = 1;
        while (N > 0) {
            if ((N & 1) == 1) res *= x;
            x *= x;
            N >>= 1;
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(myPow(2.0, 10) + " " + String.format("%.5f", myPow(2.1, 3)) + " " + myPow(2.0, -2) + " " + myPow(1.0, Integer.MIN_VALUE));
    }
}
```

**Expected output:**

```text
1024.0 9.26100 0.25 1.0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | multiply x by itself \|n\| times. | O(n) | O(1) |
| Optimal | Use long N = n; if negative, x = 1/x, N = -N. While N > 0: if N is odd, res *= x; x *= x; N /= 2. | O(log n) | O(1) |

### Key trick

Read n in binary: each 1 bit multiplies in the current power of x.

### Follow-ups interviewers ask

- Modular power (a^b mod m) is the same loop with % m: the core of RSA.
- Matrix power gives Fibonacci in O(log n).

## Real project use

Image editors rotate and transpose pixel matrices, BigInteger in Java does grade-school multiplication on digit arrays, RSA encryption relies on fast modular exponentiation, and game boards and spreadsheets are matrices walked in spiral or layer order.

## Common mistakes

- Negating Integer.MIN_VALUE in int (overflows).
- Recursion computing pow(x, n/2) twice.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log n) time and O(1) extra space.
</details>

<details><summary>Why use long for n?</summary>
-(-2^31) doesn't fit in an int.
</details>

## Quick revision

- **Problem:** Compute x to the power n in O(log n).
- **Brute force:** multiply x by itself |n| times. O(n).
- **Optimal:** Use long N = n; if negative, x = 1/x, N = -N. While N > 0: if N is odd, res *= x; x *= x; N /= 2. O(log n) time, O(1) space.
- **Key trick:** Read n in binary: each 1 bit multiplies in the current power of x.
