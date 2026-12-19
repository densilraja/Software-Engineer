# Reverse Words in a String

> **Level:** Intermediate · Reverse the order of words in a sentence, removing extra spaces.

## In one line

Reverse the order of words in a sentence, removing extra spaces.

## Real-life analogy

Reading the coaches of a train from the last one to the engine. Each coach (word) stays the same; only their order flips.

## Why it exists

- **Without it:** the brute force way is to split on spaces, put the words in a list, reverse it and join (watch out for empty strings). That takes O(n) time and O(n) extra space.
- **With it:** Walk from the end: skip spaces, find the start of each word, append it to a StringBuilder with one space. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **index i (from the end)** (`skip 2 spaces`): "  hello world  ": trailing spaces are skipped. _(i = 12)_
2. **index i (from the end)** → **current word** (`"world"`): Walk left until a space: the word is s[8..12]. _(word = world)_
3. **current word** → **StringBuilder** (`append`): First word, so no space before it. _(sb = world)_
4. **index i (from the end)** → **current word** (`"hello"`): Skip the space, read the next word. _(word = hello)_
5. **current word** → **StringBuilder** (`append ' hello'`): One space, then the word. _(sb = world hello)_
6. **StringBuilder** → **Answer** (`"world hello"`): Leading spaces are skipped and the loop ends.

## Small example

**Problem** (Medium · LeetCode 151): Given `s`, return the words in reverse order joined by a single space. Remove leading, trailing and repeated spaces.

**Examples:**

- `"the sky is blue"     →  "blue is sky the"`
- `"  hello world  "     →  "world hello"`
- `"a good   example"    →  "example good a"`

```java
public class Main {
    static String reverseWords(String s) {
        StringBuilder sb = new StringBuilder();
        int i = s.length() - 1;
        while (i >= 0) {
            while (i >= 0 && s.charAt(i) == ' ') i--;      // skip spaces
            if (i < 0) break;
            int end = i;
            while (i >= 0 && s.charAt(i) != ' ') i--;      // find word start
            if (sb.length() > 0) sb.append(' ');
            sb.append(s, i + 1, end + 1);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println("\"" + reverseWords("the sky is blue") + "\"");
        System.out.println("\"" + reverseWords("  hello world  ") + "\"");
        System.out.println("\"" + reverseWords("a good   example") + "\"");
    }
}
```

**Expected output:**

```text
"blue is sky the"
"world hello"
"example good a"
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | split on spaces, put the words in a list, reverse it and join (watch out for empty strings). | O(n) | O(n) |
| Optimal | Walk from the end: skip spaces, find the start of each word, append it to a StringBuilder with one space. | O(n) | O(n) |

### Key trick

Reading from the right side gives the words already in reverse order, so no list or reverse step is needed.

### Follow-ups interviewers ask

- In place on a char[] with O(1) extra: reverse the whole array, then reverse each word, then squeeze spaces.
- Reverse Words III: reverse the letters of each word but keep word order.

## Real project use

String handling is everywhere in backend work: cleaning user input, comparing app versions before a forced update, compressing repeated log lines, and parsing CSV or query strings.

## Common mistakes

- Using split(" "), which produces empty strings for repeated spaces.
- Leaving a trailing space at the end of the result.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space. O(1) extra is possible on a mutable char[] by reversing the whole array, then each word.
</details>

<details><summary>What does trim().split("\\s+") do?</summary>
trim removes leading and trailing whitespace, and the regex \\s+ treats any run of spaces as one separator, so no empty words appear.
</details>

## Quick revision

- **Problem:** Reverse the order of words in a sentence, removing extra spaces.
- **Brute force:** split on spaces, put the words in a list, reverse it and join (watch out for empty strings). O(n).
- **Optimal:** Walk from the end: skip spaces, find the start of each word, append it to a StringBuilder with one space. O(n) time, O(n) space.
- **Key trick:** Reading from the right side gives the words already in reverse order, so no list or reverse step is needed.
