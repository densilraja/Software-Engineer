# Decode Ways

> **Level:** Intermediate · Count how many ways a digit string can be decoded where A = 1 ... Z = 26.

## In one line

Count how many ways a digit string can be decoded where A = 1 ... Z = 26.

## Real-life analogy

Reading a phone number aloud where '12' could be 'twelve' or 'one two'. Each split point gives a new way.

## Why it exists

- **Without it:** the brute force way is to recursion trying one or two digits. That takes O(2^n) time and O(n) extra space.
- **With it:** dp[i] = ways to decode the first i chars. Add dp[i-1] if s[i-1] != '0'; add dp[i-2] if s[i-2..i-1] is 10..26. Two variables. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **one digit** → **dp[i]** (`"2" → 1`): "226": dp[1] = 1. _(i = 1, ways = 1)_
2. **one digit** → **dp[i]** (`"2" + dp[1]`): One-digit path: 1. _(i = 2)_
3. **two digits** → **dp[i]** (`"22" + dp[0]`): Two-digit path: 1. dp[2] = 2. _(i = 2, ways = 2)_
4. **two digits** → **dp[i]** (`"6" + "26"`): dp[3] = dp[2] + dp[1] = 3. _(i = 3, ways = 3)_
5. **dp[i]** → **ways** (`3`): BBF, BZ, VF.

## Small example

**Problem** (Medium · LeetCode 91 · Blind 75): Given a digit string `s`, return the number of ways to decode it ('1'..'26' map to letters; '0' alone is invalid).

**Examples:**

- `"12"   →  2 (AB, L)`
- `"226"  →  3 (BZ, VF, BBF)`
- `"06"   →  0`

```java
public class Main {
    static int numDecodings(String s) {
        int prev2 = 1, prev1 = s.charAt(0) == '0' ? 0 : 1;     // dp[0], dp[1]
        for (int i = 2; i <= s.length(); i++) {
            int cur = 0;
            if (s.charAt(i - 1) != '0') cur += prev1;
            int two = Integer.parseInt(s.substring(i - 2, i));
            if (two >= 10 && two <= 26) cur += prev2;
            prev2 = prev1; prev1 = cur;
        }
        return prev1;
    }

    public static void main(String[] args) {
        System.out.println(numDecodings("12") + " " + numDecodings("226") + " " + numDecodings("06") + " " + numDecodings("11106"));
    }
}
```

**Expected output:**

```text
2 3 0 2
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion trying one or two digits. | O(2^n) | O(n) |
| Optimal | dp[i] = ways to decode the first i chars. Add dp[i-1] if s[i-1] != '0'; add dp[i-2] if s[i-2..i-1] is 10..26. Two variables. | O(n) | O(1) |

### Key trick

Zeros only work as the second digit of 10 or 20.

### Follow-ups interviewers ask

- Decode Ways II with '*' (LeetCode 639).
- Return all decodings? Backtracking.

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Treating "06" as valid.
- dp[0] must be 1 (empty string has one decoding).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>What does dp[0] = 1 mean?</summary>
There's one way to decode nothing, which lets the first real digit build on it.
</details>

## Quick revision

- **Problem:** Count how many ways a digit string can be decoded where A = 1 ... Z = 26.
- **Brute force:** recursion trying one or two digits. O(2^n).
- **Optimal:** dp[i] = ways to decode the first i chars. Add dp[i-1] if s[i-1] != '0'; add dp[i-2] if s[i-2..i-1] is 10..26. Two variables. O(n) time, O(1) space.
- **Key trick:** Zeros only work as the second digit of 10 or 20.
