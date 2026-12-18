# Letter Combinations of a Phone Number

> **Level:** Intermediate · List every letter string a phone number's digits could spell.

## In one line

List every letter string a phone number's digits could spell.

## Real-life analogy

Old phone keypads where 2 = abc, 3 = def. Typing 23 could mean ad, ae, af, bd and so on.

## Why it exists

- **Without it:** the brute force way is to iterative cross product: start with [""], for each digit append each letter to each string. That takes O(4^n · n) time and O(4^n · n) extra space.
- **With it:** Backtrack(i): if i == n record; for each letter of digit i, append and recurse. That takes O(4^n · n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **digit i** → **letters of digit** (`2 → a, b, c`): "23": first digit. _(sb = a)_
2. **letters of digit** → **recurse i + 1** (`3 → d, e, f`): ad, ae, af. _(sb = af, count = 3)_
3. **recurse i + 1** → **letters of digit** (`back to b`): bd, be, bf. _(sb = bf, count = 6)_
4. **recurse i + 1** → **combinations** (`c → cd, ce, cf`): 3 × 3 = 9. _(count = 9)_

## Small example

**Problem** (Medium · LeetCode 17): Given a string of digits 2-9, return all letter combinations using the phone keypad mapping.

**Examples:**

- `"23"  →  [ad,ae,af,bd,be,bf,cd,ce,cf]`
- `""    →  []`

```java
public class Main {
    static final String[] KEYS = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};

    static List<String> letterCombinations(String digits) {
        List<String> out = new ArrayList<>();
        if (!digits.isEmpty()) go(digits, 0, new StringBuilder(), out);
        return out;
    }
    static void go(String d, int i, StringBuilder sb, List<String> out) {
        if (i == d.length()) { out.add(sb.toString()); return; }
        for (char c : KEYS[d.charAt(i) - '0'].toCharArray()) {
            sb.append(c);
            go(d, i + 1, sb, out);
            sb.setLength(sb.length() - 1);
        }
    }

    public static void main(String[] args) {
        System.out.println(letterCombinations("23"));
        System.out.println(letterCombinations("") + " " + letterCombinations("79").size());
    }
}
```

**Expected output:**

```text
[ad, ae, af, bd, be, bf, cd, ce, cf]
[] 16
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | iterative cross product: start with [""], for each digit append each letter to each string. | O(4^n · n) | O(4^n · n) |
| Optimal | Backtrack(i): if i == n record; for each letter of digit i, append and recurse. | O(4^n · n) | O(n) |

### Key trick

Each depth is one digit; each branch is one letter.

### Follow-ups interviewers ask

- Count valid words only? Add a trie of dictionary words to prune.
- T9 predictive text works this way with a dictionary.

## Real project use

Sudoku solvers, regex engines that try alternatives, SAT and constraint solvers used in scheduling (exam timetables, shift planning), and test generators that enumerate every combination of options all use backtracking.

## Common mistakes

- Returning [""] for empty input instead of [].
- Forgetting 7 and 9 have four letters.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(4^n · n) time and O(n) extra space.
</details>

<details><summary>Max output size?</summary>
4^n strings of length n.
</details>

## Quick revision

- **Problem:** List every letter string a phone number's digits could spell.
- **Brute force:** iterative cross product: start with [""], for each digit append each letter to each string. O(4^n · n).
- **Optimal:** Backtrack(i): if i == n record; for each letter of digit i, append and recurse. O(4^n · n) time, O(n) space.
- **Key trick:** Each depth is one digit; each branch is one letter.
