# Reverse String

> **Level:** Beginner · Reverse a char array in place using O(1) extra memory.

## In one line

Reverse a char array in place using O(1) extra memory.

## Real-life analogy

Two people at opposite ends of a queue swap places, then the next two step in and swap, until they meet in the middle.

## Why it exists

- **Without it:** the brute force way is to copy the characters into a new array backwards, then copy back. That takes O(n) time and O(n) extra space.
- **With it:** Swap s[l] and s[r], move l right and r left until they meet. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **left index** → **swap s[l], s[r]** (`h ↔ o`): Swap the ends of "hello". _(l = 0, r = 4, s = oellh)_
2. **right index** → **swap s[l], s[r]** (`e ↔ l`): Move both inwards and swap again. _(l = 1, r = 3, s = olleh)_
3. **swap s[l], s[r]** (`l = r = 2`): The pointers meet at the middle 'l', so stop. _(l = 2, r = 2)_
4. **swap s[l], s[r]** → **Result** (`"olleh"`): Two swaps for five characters.

## Small example

**Problem** (Easy · LeetCode 344): Given a char array `s`, reverse it in place. Do not allocate another array.

**Examples:**

- `['h','e','l','l','o']  →  ['o','l','l','e','h']`
- `['H','a','n','n','a','h']  →  ['h','a','n','n','a','H']`

```java
public class Main {
    static void reverseString(char[] s) {
        int l = 0, r = s.length - 1;
        while (l < r) {
            char t = s[l];
            s[l++] = s[r];
            s[r--] = t;
        }
    }

    public static void main(String[] args) {
        char[] a = {'h', 'e', 'l', 'l', 'o'};
        reverseString(a);
        System.out.println(new String(a));
        char[] b = {'H', 'a', 'n', 'n', 'a', 'h'};
        reverseString(b);
        System.out.println(new String(b));
    }
}
```

**Expected output:**

```text
olleh
hannaH
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | copy the characters into a new array backwards, then copy back. | O(n) | O(n) |
| Optimal | Swap s[l] and s[r], move l right and r left until they meet. | O(n) | O(1) |

### Key trick

Only n/2 swaps are needed: each swap fixes two positions.

### Follow-ups interviewers ask

- Reverse only the vowels (LeetCode 345)? Move each pointer until it sits on a vowel, then swap.
- Reverse a String object? Strings are immutable: use toCharArray or new StringBuilder(s).reverse().

## Real project use

String handling is everywhere in backend work: cleaning user input, comparing app versions before a forced update, compressing repeated log lines, and parsing CSV or query strings.

## Common mistakes

- Looping l to the end instead of while l < r, which reverses twice and gives back the original.
- Creating a new array when the problem says in place.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>What does StringBuilder.reverse() do?</summary>
It reverses in place inside the builder in O(n). It also handles surrogate pairs (emoji) correctly, which a naive char swap does not.
</details>

## Quick revision

- **Problem:** Reverse a char array in place using O(1) extra memory.
- **Brute force:** copy the characters into a new array backwards, then copy back. O(n).
- **Optimal:** Swap s[l] and s[r], move l right and r left until they meet. O(n) time, O(1) space.
- **Key trick:** Only n/2 swaps are needed: each swap fixes two positions.
