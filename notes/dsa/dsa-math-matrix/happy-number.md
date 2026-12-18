# Happy Number

> **Level:** Beginner · Check whether repeatedly summing the squares of digits reaches 1.

## In one line

Check whether repeatedly summing the squares of digits reaches 1.

## Real-life analogy

Following a chain of numbers like signposts. Either you reach the town called 1, or you end up walking in a circle.

## Why it exists

- **Without it:** the brute force way is to HashSet of seen numbers. That takes O(log n) per step time and O(k) for the set extra space.
- **With it:** Floyd's fast/slow on the sequence: if fast reaches 1, true; if slow == fast elsewhere, false. That takes O(log n) per step time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **number** → **sum of squared digits** (`19 → 82`): 1 + 81. _(n = 82)_
2. **sum of squared digits** → **sum of squared digits** (`82 → 68`): 64 + 4. _(n = 68)_
3. **sum of squared digits** → **sum of squared digits** (`68 → 100`): 36 + 64. _(n = 100)_
4. **sum of squared digits** → **reached 1?** (`100 → 1`): Happy. _(n = 1)_

## Small example

**Problem** (Easy · LeetCode 202): Return `true` if n is happy: replacing n by the sum of the squares of its digits eventually reaches 1.

**Examples:**

- `19  →  true (1 + 81 = 82 → 68 → 100 → 1)`
- `2   →  false`

```java
public class Main {
    static int next(int n) { int s = 0; for (; n > 0; n /= 10) s += (n % 10) * (n % 10); return s; }

    static boolean isHappy(int n) {
        int slow = n, fast = next(n);
        while (fast != 1 && slow != fast) { slow = next(slow); fast = next(next(fast)); }
        return fast == 1;
    }

    public static void main(String[] args) {
        System.out.println(isHappy(19) + " " + isHappy(2) + " " + isHappy(7));
    }
}
```

**Expected output:**

```text
true false true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | HashSet of seen numbers. | O(log n) per step | O(k) for the set |
| Optimal | Floyd's fast/slow on the sequence: if fast reaches 1, true; if slow == fast elsewhere, false. | O(log n) per step | O(1) |

### Key trick

It's Linked List Cycle on numbers.

### Follow-ups interviewers ask

- Ugly Number, Add Digits (digital root = 1 + (n - 1) % 9).
- Why must it loop or end? Numbers quickly drop below 243 and stay there.

## Real project use

Image editors rotate and transpose pixel matrices, BigInteger in Java does grade-school multiplication on digit arrays, RSA encryption relies on fast modular exponentiation, and game boards and spreadsheets are matrices walked in spiral or layer order.

## Common mistakes

- Infinite loop without cycle detection.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(log n) per step time and O(1) extra space.
</details>

<details><summary>Why does it always enter a small range?</summary>
For a number with d digits the sum is at most 81 · d, which is smaller than the number once d >= 4.
</details>

## Quick revision

- **Problem:** Check whether repeatedly summing the squares of digits reaches 1.
- **Brute force:** HashSet of seen numbers. O(log n) per step.
- **Optimal:** Floyd's fast/slow on the sequence: if fast reaches 1, true; if slow == fast elsewhere, false. O(log n) per step time, O(1) space.
- **Key trick:** It's Linked List Cycle on numbers.
