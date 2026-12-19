# DSA: Strings

> **Level:** Beginner · String problems are array problems on characters: walk the chars, count them in a small array, and build results with StringBuilder instead of +.

## In one line

String problems are array problems on characters: walk the chars, count them in a small array, and build results with StringBuilder instead of +.

## Real-life analogy

Think of a string as a row of letter tiles on a Scrabble rack. You can read tiles left to right, swap two tiles, or count how many of each letter you hold. You never glue tiles together one by one when you can lay them out once.

## Why it exists

- **Without it:** you join strings with + inside a loop. Java Strings are immutable, so every + copies the whole string again and a loop becomes O(n²).
- **With it:** you use a char[] for in-place work, an int[26] for letter counts and one StringBuilder for output, so most problems become a single O(n) pass.

## How it works

Each numbered step below matches one move in the animation above.

1. **String s** → **for each char c** (`c = 'b'`): Read the first character. _(c = b, index = 1)_
2. **for each char c** → **int[26] counts** (`count[1]++`): 'b' - 'a' = 1, so slot 1 goes up. _(count[b] = 1)_
3. **String s** → **for each char c** (`c = 'i'`): Next character. _(c = i, index = 8)_
4. **for each char c** → **int[26] counts** (`count[8]++`): Slot 8 is 'i'. _(count[i] = 1)_
5. **int[26] counts** (`... 'i' again at the end`): The last letter is 'i' too. _(count[i] = 2)_
6. **int[26] counts** → **Answer** (`i appears 2 times`): One pass, fixed 26 slots of memory.

## Small example

Three tools cover most string questions: count letters, two indices from both ends, and StringBuilder for output.

```java
public class Main {
    public static void main(String[] args) {
        String s = "biryani";

        // 1. Count letters with an int[26]
        int[] count = new int[26];
        for (char c : s.toCharArray()) count[c - 'a']++;
        System.out.println("i appears " + count['i' - 'a'] + " times");

        // 2. Reverse in place with two indices on a char[]
        char[] a = s.toCharArray();
        for (int l = 0, r = a.length - 1; l < r; l++, r--) {
            char t = a[l]; a[l] = a[r]; a[r] = t;
        }
        System.out.println(new String(a));

        // 3. Build output with StringBuilder, not +
        StringBuilder sb = new StringBuilder();
        for (String w : "order 48213 placed".split(" ")) sb.append(w.toUpperCase()).append('-');
        sb.setLength(sb.length() - 1);
        System.out.println(sb);
    }
}
```

**Expected output:**

```text
i appears 2 times
inayrib
ORDER-48213-PLACED
```

## Hands-on: more code and commands

### How to recognise this pattern

- Input is a word, sentence, version string or log line.
- You need letter frequencies (anagrams, first unique, permutations): use int[26] or a HashMap.
- Compare or reverse from both ends: two pointers on a char[].
- You build a new string in a loop: StringBuilder.
- Splitting on a delimiter and comparing pieces: split, then parse each part.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Reverse String](#lesson=dsa-strings/reverse-string) | Easy | Swap s[l] and s[r], move l right and r left until they meet. |
| 2 | [First Unique Character in a String](#lesson=dsa-strings/first-unique-character) | Easy | Count every letter in int[26], then scan the string again and return the first index with count 1. |
| 3 | [Longest Common Prefix](#lesson=dsa-strings/longest-common-prefix) | Easy | Vertical scan: for column i, compare strs[0].charAt(i) with every word; stop at the first mismatch or the end of a word. |
| 4 | [Reverse Words in a String](#lesson=dsa-strings/reverse-words) | Medium | Walk from the end: skip spaces, find the start of each word, append it to a StringBuilder with one space. |
| 5 | [String Compression](#lesson=dsa-strings/string-compression) | Medium | Use a read pointer to measure each run and a write pointer to write the char and the digits of the count. |
| 6 | [Compare Version Numbers](#lesson=dsa-strings/compare-version-numbers) | Medium | Walk both strings with two indices, parse each revision number on the fly, and compare; use 0 when one side has run out. |

### Already on the site

These string questions live in other patterns because of the technique they use: [Valid Anagram](#lesson=dsa-arrays-hashing/valid-anagram) (counting), [Valid Palindrome](#lesson=dsa-two-pointers/valid-palindrome) (two pointers), [Longest Substring Without Repeating Characters](#lesson=dsa-sliding-window/longest-substring-no-repeat) (sliding window) and [Valid Parentheses](#lesson=dsa-stack/valid-parentheses) (stack).

## Real project use

String handling is everywhere in backend work: cleaning user input, comparing app versions before a forced update, compressing repeated log lines, and parsing CSV or query strings.

## Common mistakes

- Using + to build a string inside a loop (O(n²) copying).
- Comparing strings with == instead of equals().
- Forgetting that split(" ") keeps empty strings when there are several spaces; use trim().split("\\s+").
- Assuming only lowercase letters when the input can hold digits, spaces or Unicode.

## Interview corner

<details><summary>Why are Java Strings immutable?</summary>
So they can be shared safely between threads, cached in the string pool and used as HashMap keys without their hash changing. The cost is that every change creates a new object, which is why StringBuilder exists.
</details>

<details><summary>StringBuilder vs StringBuffer?</summary>
Same API. StringBuffer is synchronized and slower; StringBuilder is not synchronized and is the normal choice inside a method.
</details>

<details><summary>When is int[26] better than a HashMap for counting?</summary>
When the alphabet is small and known (lowercase English). It is faster and uses fixed O(1) memory. Use a HashMap for Unicode or unknown characters.
</details>

## Quick revision

- **Immutable:** + in a loop is O(n²); use StringBuilder.
- **Counting:** int[26] with c - 'a' for lowercase letters.
- **In place:** convert to char[] and use two indices.
- **Parsing:** trim().split("\\s+") for words, Integer.parseInt for numbers.
- **Equality:** equals(), never ==.
