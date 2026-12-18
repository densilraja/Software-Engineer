# Counting Bits

> **Level:** Beginner · Return the number of 1 bits for every number from 0 to n.

## In one line

Return the number of 1 bits for every number from 0 to n.

## Real-life analogy

Each number in binary is the number half its size with one extra digit on the end, so its count is half's count plus that last digit.

## Why it exists

- **Without it:** the brute force way is to bitCount for each number. That takes O(n log n) time and O(1) extra extra space.
- **With it:** DP: ans[i] = ans[i >> 1] + (i & 1). That takes O(n) time and O(1) extra extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **i** → **ans[i >> 1]** (`i 1: ans[0] + 1`): 1 in binary is 1. _(i = 1, ans = [0,1])_
2. **i** → **ans[i >> 1]** (`i 2 (10): ans[1] + 0`): 2 is 1 shifted left, with a 0 on the end. _(i = 2, ans = [0,1,1])_
3. **i** → **i & 1** (`i 3 (11): ans[1] + 1`): 3 is 1 shifted left, with a 1 on the end. _(i = 3, ans = [0,1,1,2])_
4. **i** → **ans[i >> 1]** (`i 4, 5`): ans[2] + 0 = 1, ans[2] + 1 = 2. _(i = 5, ans = [0,1,1,2,1,2])_

## Small example

**Problem** (Easy · LeetCode 338 · Blind 75): Given `n`, return `ans` of length n + 1 where ans[i] is the number of 1s in i's binary form.

**Examples:**

- `n = 2  →  [0,1,1]`
- `n = 5  →  [0,1,1,2,1,2]`

```java
public class Main {
    static int[] countBits(int n) {
        int[] ans = new int[n + 1];
        for (int i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);
        return ans;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(countBits(2)) + " " + Arrays.toString(countBits(5)));
    }
}
```

**Expected output:**

```text
[0, 1, 1] [0, 1, 1, 2, 1, 2]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | bitCount for each number. | O(n log n) | O(1) extra |
| Optimal | DP: ans[i] = ans[i >> 1] + (i & 1). | O(n) | O(1) extra |

### Key trick

Shifting right drops the last bit, which you add back with i & 1.

### Follow-ups interviewers ask

- Alternative DP: ans[i] = ans[i & (i - 1)] + 1.
- Total set bits from 1 to n in O(log n).

## Real project use

Linux file permissions (rwx = 4, 2, 1) are bit flags, Java's EnumSet and BitSet store flags as bits, Bloom filters and Redis bitmaps track millions of yes/no values compactly, and network code uses masks to split IP addresses into network and host parts.

## Common mistakes

- Calling Integer.bitCount (fine, but misses the DP the question is about).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra extra space.
</details>

<details><summary>Why is it DP?</summary>
Each answer is built from a smaller, already computed answer.
</details>

## Quick revision

- **Problem:** Return the number of 1 bits for every number from 0 to n.
- **Brute force:** bitCount for each number. O(n log n).
- **Optimal:** DP: ans[i] = ans[i >> 1] + (i & 1). O(n) time, O(1) extra space.
- **Key trick:** Shifting right drops the last bit, which you add back with i & 1.
