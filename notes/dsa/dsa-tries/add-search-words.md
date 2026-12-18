# Design Add and Search Words

> **Level:** Intermediate · Store words and search with '.' matching any single letter.

## In one line

Store words and search with '.' matching any single letter.

## Real-life analogy

A crossword helper: you know some letters and the blanks can be anything, so at a blank you try every drawer.

## Why it exists

- **Without it:** the brute force way is to list of words; compare each with the pattern. That takes O(n · L) time and O(n · L) extra space.
- **With it:** Trie. search(i, node): if char is '.', try every child; else follow one child. That takes O(L) without dots, up to O(26^dots · L) time and O(total chars) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **pattern char** → **letter: one child** (`"pad": p`): No child p at the root. _(pattern = pad, result = false)_
2. **pattern char** → **'.': try all children** (`".ad": '.'`): Try b, d, m. _(pattern = .ad)_
3. **'.': try all children** → **letter: one child** (`b → a → d`): First branch matches and d.end is true. _(result = true)_
4. **pattern char** → **'.': try all children** (`"b.."`): b, then any, then any: bad. _(pattern = b.., result = true)_
5. **letter: one child** → **match?** (`false true true true`): Branching only at dots.

## Small example

**Problem** (Medium · LeetCode 211 · Blind 75): Implement `addWord(word)` and `search(word)` where `word` may contain '.' matching any letter.

**Examples:**

- `addWord bad, dad, mad`
- `search("pad") → false, search("bad") → true, search(".ad") → true, search("b..") → true`

```java
public class Main {
    static class WordDictionary {
        private final WordDictionary[] next = new WordDictionary[26];
        private boolean end;

        void addWord(String w) {
            WordDictionary n = this;
            for (char c : w.toCharArray()) {
                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new WordDictionary();
                n = n.next[c - 'a'];
            }
            n.end = true;
        }
        boolean search(String w) { return dfs(w, 0, this); }

        private static boolean dfs(String w, int i, WordDictionary n) {
            if (i == w.length()) return n.end;
            char c = w.charAt(i);
            if (c == '.') {
                for (WordDictionary child : n.next)
                    if (child != null && dfs(w, i + 1, child)) return true;
                return false;
            }
            WordDictionary child = n.next[c - 'a'];
            return child != null && dfs(w, i + 1, child);
        }
    }

    public static void main(String[] args) {
        WordDictionary d = new WordDictionary();
        d.addWord("bad"); d.addWord("dad"); d.addWord("mad");
        System.out.println(d.search("pad") + " " + d.search("bad") + " " + d.search(".ad") + " " + d.search("b.."));
    }
}
```

**Expected output:**

```text
false true true true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | list of words; compare each with the pattern. | O(n · L) | O(n · L) |
| Optimal | Trie. search(i, node): if char is '.', try every child; else follow one child. | O(L) without dots, up to O(26^dots · L) | O(total chars) |

### Key trick

Recursion only branches on '.'.

### Follow-ups interviewers ask

- Group words by length first to prune.
- Regex with '*'? See 2-D DP (wildcard / regex matching).

## Real project use

Search boxes use tries for autocomplete, phone keyboards use them for word suggestions, routers use a binary trie for longest-prefix IP matching, and spell checkers walk a trie to suggest fixes.

## Common mistakes

- Returning on the first child tried instead of trying all for '.'.
- Forgetting the end flag at the last char.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(L) without dots, up to O(26^dots · L) time and O(total chars) extra space.
</details>

<details><summary>Worst case?</summary>
A pattern of all dots explores the whole trie at that depth.
</details>

## Quick revision

- **Problem:** Store words and search with '.' matching any single letter.
- **Brute force:** list of words; compare each with the pattern. O(n · L).
- **Optimal:** Trie. search(i, node): if char is '.', try every child; else follow one child. O(L) without dots, up to O(26^dots · L) time, O(total chars) space.
- **Key trick:** Recursion only branches on '.'.
