# Plus One

> **Level:** Beginner · Add one to a number stored as an array of digits.

## In one line

Add one to a number stored as an array of digits.

## Real-life analogy

A car's odometer rolling over: 1299 becomes 1300, and 999 needs a new digit at the front.

## Why it exists

- **Without it:** the brute force way is to convert to a number, add one, convert back (overflows). That takes O(n) time and O(n) extra space.
- **With it:** From the end: if digit < 9, increment and return; else set 0 and continue. If all were 9, return [1, 0, ..., 0]. That takes O(n) time and O(1) usually extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **digit from the end** → **is 9?** (`[1,2,9,9]: last 9`): Becomes 0, carry. _(digits = [1,2,9,0])_
2. **is 9?** → **set 0, carry** (`next 9`): Becomes 0, carry. _(digits = [1,2,0,0])_
3. **digit from the end** → **result** (`2 → 3`): Stop. _(digits = [1,3,0,0])_

## Small example

**Problem** (Easy · LeetCode 66): Given `digits` (most significant first), return the digits of the number plus one.

**Examples:**

- `[1,2,3]  →  [1,2,4]`
- `[9,9]    →  [1,0,0]`

```java
public class Main {
    static int[] plusOne(int[] d) {
        for (int i = d.length - 1; i >= 0; i--) {
            if (d[i] < 9) { d[i]++; return d; }
            d[i] = 0;
        }
        int[] res = new int[d.length + 1];
        res[0] = 1;
        return res;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(plusOne(new int[]{1, 2, 3})) + " " + Arrays.toString(plusOne(new int[]{1, 2, 9, 9})) + " " + Arrays.toString(plusOne(new int[]{9, 9})));
    }
}
```

**Expected output:**

```text
[1, 2, 4] [1, 3, 0, 0] [1, 0, 0]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | convert to a number, add one, convert back (overflows). | O(n) | O(n) |
| Optimal | From the end: if digit < 9, increment and return; else set 0 and continue. If all were 9, return [1, 0, ..., 0]. | O(n) | O(1) usually |

### Key trick

You stop at the first digit that isn't 9.

### Follow-ups interviewers ask

- Add Binary, Add Strings, Add Two Numbers: same carry idea.
- Plus one on a linked list (LeetCode 369).

## Real project use

Image editors rotate and transpose pixel matrices, BigInteger in Java does grade-school multiplication on digit arrays, RSA encryption relies on fast modular exponentiation, and game boards and spreadsheets are matrices walked in spiral or layer order.

## Common mistakes

- Converting to int or long.
- Forgetting the all-nines case.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) usually extra space.
</details>

<details><summary>When is extra space needed?</summary>
Only when every digit is 9 and the result is one digit longer.
</details>

## Quick revision

- **Problem:** Add one to a number stored as an array of digits.
- **Brute force:** convert to a number, add one, convert back (overflows). O(n).
- **Optimal:** From the end: if digit < 9, increment and return; else set 0 and continue. If all were 9, return [1, 0, ..., 0]. O(n) time, O(1) usually space.
- **Key trick:** You stop at the first digit that isn't 9.
