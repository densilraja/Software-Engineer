# Encode and Decode Strings

> **Level:** Intermediate · Encode a list of strings into one string and decode it back exactly, whatever characters the strings contain.

## In one line

Encode a list of strings into one string and decode it back exactly, whatever characters the strings contain.

## Real-life analogy

Sending several parcels in one truck. Instead of hoping no parcel contains a divider, you write each parcel's size on a label in front of it, so the receiver knows exactly where each one ends.

## Why it exists

- **Without it:** the brute force way is to join with a delimiter like "," and split on it, which breaks when a string contains the delimiter. That takes O(n) time and O(n) extra space.
- **With it:** Write each string as length + '#' + string; when decoding, read digits up to '#', then take exactly that many characters. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **"4#lint0#3#a#b"** → **read digits to '#'** (`"4"`): Read the length before the first '#'. _(i = 0, len = 4)_
2. **read digits to '#'** → **take len chars** (`lint`): Take exactly 4 characters. _(i = 6)_
3. **read digits to '#'** → **take len chars** (`len 0 → ""`): An empty string is preserved. _(i = 8)_
4. **read digits to '#'** → **take len chars** (`len 3 → "a#b"`): The '#' inside the data is fine: we never search for it. _(i = 13)_
5. **take len chars** → **result list** (`[lint, , a#b]`): Decoded exactly.

## Small example

**Problem** (Medium · LeetCode 271 · Blind 75): Design `encode(List<String>)` → `String` and `decode(String)` → `List<String>` so that decode(encode(x)) == x for any strings, including empty ones and ones containing '#' or ','.

**Examples:**

- `["lint", "code", "", "a#b"]  →  "4#lint4#code0#3#a#b"  →  back to the same list`

```java
public class Main {
    static String encode(List<String> strs) {
        StringBuilder sb = new StringBuilder();
        for (String s : strs) sb.append(s.length()).append('#').append(s);
        return sb.toString();
    }

    static List<String> decode(String s) {
        List<String> out = new ArrayList<>();
        int i = 0;
        while (i < s.length()) {
            int hash = s.indexOf('#', i);
            int len = Integer.parseInt(s.substring(i, hash));
            out.add(s.substring(hash + 1, hash + 1 + len));
            i = hash + 1 + len;
        }
        return out;
    }

    public static void main(String[] args) {
        List<String> in = List.of("lint", "code", "", "a#b");
        String enc = encode(in);
        System.out.println(enc);
        System.out.println(decode(enc));
        System.out.println(decode(enc).equals(in));
    }
}
```

**Expected output:**

```text
4#lint4#code0#3#a#b
[lint, code, , a#b]
true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | join with a delimiter like "," and split on it, which breaks when a string contains the delimiter. | O(n) | O(n) |
| Optimal | Write each string as length + '#' + string; when decoding, read digits up to '#', then take exactly that many characters. | O(n) | O(n) |

### Key trick

The length prefix means you never search for a delimiter inside the data; you jump by the length.

### Follow-ups interviewers ask

- Binary data? Use a fixed 4-byte length prefix instead of text digits.
- How do HTTP chunked encoding and protobuf do this? Both length-prefix fields.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Splitting on a delimiter that can appear inside the strings.
- Using String concatenation in a loop instead of StringBuilder.
- Losing empty strings when splitting.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>Why not escape the delimiter?</summary>
Escaping works but is fiddly. A length prefix is simpler and decoding is a single linear scan.
</details>

## Quick revision

- **Problem:** Encode a list of strings into one string and decode it back exactly, whatever characters the strings contain.
- **Brute force:** join with a delimiter like "," and split on it, which breaks when a string contains the delimiter. O(n).
- **Optimal:** Write each string as length + '#' + string; when decoding, read digits up to '#', then take exactly that many characters. O(n) time, O(n) space.
- **Key trick:** The length prefix means you never search for a delimiter inside the data; you jump by the length.
