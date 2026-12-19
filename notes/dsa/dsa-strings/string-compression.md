# String Compression

> **Level:** Intermediate · Compress runs of repeated characters in place, like aabccc to a2bc3, and return the new length.

## In one line

Compress runs of repeated characters in place, like aabccc to a2bc3, and return the new length.

## Real-life analogy

A shopkeeper writing a bill: instead of 'samosa, samosa, samosa' they write 'samosa x3'. Single items are written once with no count.

## Why it exists

- **Without it:** the brute force way is to build the compressed string in a StringBuilder, then copy it back. That takes O(n) time and O(n) extra space.
- **With it:** Use a read pointer to measure each run and a write pointer to write the char and the digits of the count. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **read pointer** → **current run** (`'a' x 2`): "aabbccc": the first run is two a's. _(read = 2, run = a x2)_
2. **current run** → **write pointer** (`write 'a','2'`): Write the char and its count. _(write = 2, out = a2)_
3. **read pointer** → **current run** (`'b' x 2`): Next run. _(read = 4, run = b x2)_
4. **current run** → **write pointer** (`write 'b','2'`): Write pointer still behind read pointer. _(write = 4, out = a2b2)_
5. **read pointer** → **current run** (`'c' x 3`): Last run. _(read = 7, run = c x3)_
6. **current run** → **write pointer** (`write 'c','3'`): Done reading. _(write = 6, out = a2b2c3)_
7. **write pointer** → **Answer** (`return 6`): The first 6 slots hold the answer.

## Small example

**Problem** (Medium · LeetCode 443): Given a char array `chars`, replace each run of a repeated character with the character followed by the run length (only if the length is above 1). Do it in place and return the new length.

**Examples:**

- `['a','a','b','b','c','c','c']  →  6, ['a','2','b','2','c','3']`
- `['a']                          →  1, ['a']`
- `['a','b','b',...12 b's]       →  4, ['a','b','1','2']`

```java
public class Main {
    static int compress(char[] chars) {
        int write = 0, read = 0;
        while (read < chars.length) {
            char c = chars[read];
            int start = read;
            while (read < chars.length && chars[read] == c) read++;
            chars[write++] = c;
            int len = read - start;
            if (len > 1)
                for (char d : String.valueOf(len).toCharArray()) chars[write++] = d;
        }
        return write;
    }

    public static void main(String[] args) {
        char[] a = "aabbccc".toCharArray();
        int n = compress(a);
        System.out.println(n + " " + new String(a, 0, n));
        char[] b = "abbbbbbbbbbbb".toCharArray();
        n = compress(b);
        System.out.println(n + " " + new String(b, 0, n));
    }
}
```

**Expected output:**

```text
6 a2b2c3
4 ab12
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | build the compressed string in a StringBuilder, then copy it back. | O(n) | O(n) |
| Optimal | Use a read pointer to measure each run and a write pointer to write the char and the digits of the count. | O(n) | O(1) |

### Key trick

The compressed text is never longer than the run it replaces, so the write pointer never overtakes the read pointer.

### Follow-ups interviewers ask

- Decompress ("a2b3" to "aabbb")? Parse digits until the next letter.
- Run-length encoding is how BMP/fax images and some column stores compress repeated values.

## Real project use

String handling is everywhere in backend work: cleaning user input, comparing app versions before a forced update, compressing repeated log lines, and parsing CSV or query strings.

## Common mistakes

- Writing a count of 1 for single characters.
- Writing a count like 12 as one char instead of '1','2' (use String.valueOf(count)).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why is it safe to write while still reading the same array?</summary>
A run of length k takes k slots and its compressed form takes at most k slots (1 + digits of k ≤ k for k ≥ 2), so writing never overwrites characters that are still unread.
</details>

## Quick revision

- **Problem:** Compress runs of repeated characters in place, like aabccc to a2bc3, and return the new length.
- **Brute force:** build the compressed string in a StringBuilder, then copy it back. O(n).
- **Optimal:** Use a read pointer to measure each run and a write pointer to write the char and the digits of the count. O(n) time, O(1) space.
- **Key trick:** The compressed text is never longer than the run it replaces, so the write pointer never overtakes the read pointer.
