# Implement Trie (Prefix Tree)

> **Level:** Intermediate · Build a trie with insert, search and startsWith.

## In one line

Build a trie with insert, search and startsWith.

## Real-life analogy

A filing cabinet with one drawer per letter, each drawer holding more drawers for the next letter.

## Why it exists

- **Without it:** the brute force way is to store words in a list and scan. That takes O(n · L) per query time and O(n · L) extra space.
- **With it:** Node with children[26] and end flag. All operations walk one node per char. That takes O(L) time and O(total chars × 26) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **operation** → **walk chars** (`insert apple`): Five new nodes; e.end = true. _(nodes = 5)_
2. **walk chars** → **final node** (`search app`): Path exists, but p.end is false. _(result = false)_
3. **walk chars** → **final node** (`startsWith app`): Path exists: true. _(result = true)_
4. **operation** → **final node** (`insert app`): No new nodes; just set p.end = true. _(nodes = 5)_
5. **final node** → **result** (`search app → true`): Now it's a word.

## Small example

**Problem** (Medium · LeetCode 208 · Blind 75): Implement `insert(word)`, `search(word)` (exact word stored?) and `startsWith(prefix)` (any word with this prefix?).

**Examples:**

- `insert("apple"); search("apple") → true; search("app") → false`
- `startsWith("app") → true; insert("app"); search("app") → true`

```java
public class Main {
    static class Trie {
        private final Trie[] next = new Trie[26];
        private boolean end;

        void insert(String w) {
            Trie n = this;
            for (char c : w.toCharArray()) {
                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Trie();
                n = n.next[c - 'a'];
            }
            n.end = true;
        }
        private Trie walk(String s) {
            Trie n = this;
            for (char c : s.toCharArray()) { n = n.next[c - 'a']; if (n == null) return null; }
            return n;
        }
        boolean search(String w)     { Trie n = walk(w); return n != null && n.end; }
        boolean startsWith(String p) { return walk(p) != null; }
    }

    public static void main(String[] args) {
        Trie t = new Trie();
        t.insert("apple");
        System.out.println(t.search("apple") + " " + t.search("app") + " " + t.startsWith("app"));
        t.insert("app");
        System.out.println(t.search("app"));
    }
}
```

**Expected output:**

```text
true false true
true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | store words in a list and scan. | O(n · L) per query | O(n · L) |
| Optimal | Node with children[26] and end flag. All operations walk one node per char. | O(L) | O(total chars × 26) |

### Key trick

search and startsWith share the walk; only the final end check differs.

### Follow-ups interviewers ask

- Delete a word? Unset end and prune empty nodes bottom-up.
- Count words with a prefix? Store a counter in each node.

## Real project use

Search boxes use tries for autocomplete, phone keyboards use them for word suggestions, routers use a binary trie for longest-prefix IP matching, and spell checkers walk a trie to suggest fixes.

## Common mistakes

- search returning true for a prefix that isn't a word.
- Creating a node per char even on search.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(L) time and O(total chars × 26) extra space.
</details>

<details><summary>Why is it O(L) and not O(log n)?</summary>
The walk depends only on the word length, not on how many words are stored.
</details>

## Quick revision

- **Problem:** Build a trie with insert, search and startsWith.
- **Brute force:** store words in a list and scan. O(n · L) per query.
- **Optimal:** Node with children[26] and end flag. All operations walk one node per char. O(L) time, O(total chars × 26) space.
- **Key trick:** search and startsWith share the walk; only the final end check differs.
