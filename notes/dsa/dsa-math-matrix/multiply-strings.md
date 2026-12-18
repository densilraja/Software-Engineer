# Multiply Strings

> **Level:** Intermediate · Multiply two big numbers given as strings without converting them to integers.

## In one line

Multiply two big numbers given as strings without converting them to integers.

## Real-life analogy

Long multiplication on paper: multiply each digit pair and add the result into the right column, carrying as you go.

## Why it exists

- **Without it:** the brute force way is to repeated addition. That takes O(value) time and O(m + n) extra space.
- **With it:** res[m + n]. For each i, j: mul = d1 · d2 + res[i + j + 1]; res[i + j + 1] = mul % 10; res[i + j] += mul / 10. Skip leading zeros. That takes O(m · n) time and O(m + n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **digit of a** → **positions i+j, i+j+1** (`3 × 6 = 18`): "123" × "456": res[5] = 8, res[4] += 1. _(res = [0,0,0,0,1,8])_
2. **digit of b** → **positions i+j, i+j+1** (`3 × 5, 3 × 4`): Row for digit 3 done: 1368. _(res = [0,0,1,3,6,8])_
3. **digit of a** → **positions i+j, i+j+1** (`digit 2 row`): Adds 912 shifted one place. _(res = [0,1,0,4,8,8])_
4. **digit of a** → **positions i+j, i+j+1** (`digit 1 row`): Adds 456 shifted two places. _(res = [0,5,6,0,8,8])_
5. **positions i+j, i+j+1** → **result** (`"56088"`): Skip the leading zero.

## Small example

**Problem** (Medium · LeetCode 43): Given non-negative `num1` and `num2` as strings, return their product as a string.

**Examples:**

- `"2" × "3"     →  "6"`
- `"123" × "456" →  "56088"`

```java
public class Main {
    static String multiply(String a, String b) {
        int m = a.length(), n = b.length();
        int[] res = new int[m + n];
        for (int i = m - 1; i >= 0; i--)
            for (int j = n - 1; j >= 0; j--) {
                int mul = (a.charAt(i) - '0') * (b.charAt(j) - '0') + res[i + j + 1];
                res[i + j + 1] = mul % 10;
                res[i + j] += mul / 10;
            }
        StringBuilder sb = new StringBuilder();
        for (int d : res) if (!(sb.length() == 0 && d == 0)) sb.append(d);
        return sb.length() == 0 ? "0" : sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(multiply("2", "3") + " " + multiply("123", "456") + " " + multiply("0", "9999") + " " + multiply("99999999999", "99999999999"));
    }
}
```

**Expected output:**

```text
6 56088 0 9999999999800000000001
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | repeated addition. | O(value) | O(m + n) |
| Optimal | res[m + n]. For each i, j: mul = d1 · d2 + res[i + j + 1]; res[i + j + 1] = mul % 10; res[i + j] += mul / 10. Skip leading zeros. | O(m · n) | O(m + n) |

### Key trick

Digit i times digit j lands at positions i + j and i + j + 1.

### Follow-ups interviewers ask

- Karatsuba multiplication is O(n^1.58); FFT-based is O(n log n).
- Java's BigInteger.multiply switches to Karatsuba and Toom-Cook for large numbers.

## Real project use

Image editors rotate and transpose pixel matrices, BigInteger in Java does grade-school multiplication on digit arrays, RSA encryption relies on fast modular exponentiation, and game boards and spreadsheets are matrices walked in spiral or layer order.

## Common mistakes

- Returning "000" instead of "0".
- Parsing to long (overflows past 19 digits).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) time and O(m + n) extra space.
</details>

<details><summary>Why m + n digits?</summary>
A number with m digits times one with n digits has at most m + n digits.
</details>

## Quick revision

- **Problem:** Multiply two big numbers given as strings without converting them to integers.
- **Brute force:** repeated addition. O(value).
- **Optimal:** res[m + n]. For each i, j: mul = d1 · d2 + res[i + j + 1]; res[i + j + 1] = mul % 10; res[i + j] += mul / 10. Skip leading zeros. O(m · n) time, O(m + n) space.
- **Key trick:** Digit i times digit j lands at positions i + j and i + j + 1.
