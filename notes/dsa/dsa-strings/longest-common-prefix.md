# Longest Common Prefix

> **Level:** Beginner · Find the longest prefix shared by every string in an array.

## In one line

Find the longest prefix shared by every string in an array.

## Real-life analogy

Comparing phone numbers from the same office: you read digit by digit across all of them and stop at the first digit where any number differs.

## Why it exists

- **Without it:** the brute force way is to try every prefix length of the first word and check all words for each one. That takes O(S·n) time and O(1) extra space.
- **With it:** Vertical scan: for column i, compare strs[0].charAt(i) with every word; stop at the first mismatch or the end of a word. That takes O(S) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **column i** → **compare all words** (`i = 0: 'f'`): All three words have 'f'. _(i = 0, prefix = f)_
2. **column i** → **compare all words** (`i = 1: 'l'`): All three have 'l'. _(i = 1, prefix = fl)_
3. **column i** → **compare all words** (`i = 2: 'o' vs 'i'`): "flight" has 'i', a mismatch. _(i = 2)_
4. **compare all words** → **Answer** (`"fl"`): Return the first 2 characters.

## Small example

**Problem** (Easy · LeetCode 14): Given an array of strings `strs`, return their longest common prefix, or "" if there is none.

**Examples:**

- `["flower","flow","flight"]  →  "fl"`
- `["dog","racecar","car"]    →  ""`

```java
public class Main {
    static String longestCommonPrefix(String[] strs) {
        if (strs.length == 0) return "";
        String first = strs[0];
        for (int i = 0; i < first.length(); i++) {
            char c = first.charAt(i);
            for (int j = 1; j < strs.length; j++)
                if (i == strs[j].length() || strs[j].charAt(i) != c) return first.substring(0, i);
        }
        return first;
    }

    public static void main(String[] args) {
        System.out.println("\"" + longestCommonPrefix(new String[]{"flower", "flow", "flight"}) + "\"");
        System.out.println("\"" + longestCommonPrefix(new String[]{"dog", "racecar", "car"}) + "\"");
        System.out.println("\"" + longestCommonPrefix(new String[]{"interview", "internet", "interval"}) + "\"");
    }
}
```

**Expected output:**

```text
"fl"
""
"inter"
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every prefix length of the first word and check all words for each one. | O(S·n) | O(1) |
| Optimal | Vertical scan: for column i, compare strs[0].charAt(i) with every word; stop at the first mismatch or the end of a word. | O(S) | O(1) |

### Key trick

The answer can never be longer than the shortest word, so stop as soon as any word runs out.

### Follow-ups interviewers ask

- Sort the array and compare only the first and last words (they differ the most).
- Many queries on a fixed word list? Build a trie and walk down while a node has one child.

## Real project use

String handling is everywhere in backend work: cleaning user input, comparing app versions before a forced update, compressing repeated log lines, and parsing CSV or query strings.

## Common mistakes

- Forgetting the empty array case.
- Calling charAt(i) on a word shorter than i + 1 (StringIndexOutOfBoundsException).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(S) time and O(1) extra space. S is the total number of characters.
</details>

<details><summary>Why does sorting and comparing first and last work?</summary>
After sorting, the first and last words are the most different. Any prefix they share is shared by every word between them. The cost is O(n log n · L) for the sort.
</details>

## Quick revision

- **Problem:** Find the longest prefix shared by every string in an array.
- **Brute force:** try every prefix length of the first word and check all words for each one. O(S·n).
- **Optimal:** Vertical scan: for column i, compare strs[0].charAt(i) with every word; stop at the first mismatch or the end of a word. O(S) time, O(1) space.
- **Key trick:** The answer can never be longer than the shortest word, so stop as soon as any word runs out.
