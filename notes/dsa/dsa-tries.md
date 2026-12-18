# DSA: Tries

> **Level:** Intermediate · A trie is a tree where each edge is a character. A path from the root spells a prefix, and a flag on a node marks that a full word ends there.

## In one line

A trie is a tree where each edge is a character. A path from the root spells a prefix, and a flag on a node marks that a full word ends there.

## Real-life analogy

A dictionary's thumb tabs. You open the 'C' section, then 'CA', then 'CAT'. You never look at words starting with other letters.

## Why it exists

- **Without it:** checking a prefix means comparing it with every stored word: O(n · L).
- **With it:** insert, search and startsWith all walk one node per character: O(L), independent of how many words are stored.

## How it works

Each numbered step below matches one move in the animation above.

1. **root** → **c** (`insert car`): Create c, a, r and mark r as an end. _(words = 1)_
2. **a** → **r (end)** (`r.end = true`): "car" is a word.
3. **r (end)** → **d (end)** (`insert card`): Reuse c, a, r; add d. _(words = 2)_
4. **a** → **t (end)** (`insert cat`): Reuse c, a; branch to t. _(words = 3)_
5. **root** → **a** (`startsWith("ca")`): Two steps, then everything below is a match.

## Small example

Each node has up to 26 children (for lowercase letters) and an end-of-word flag.

```java
public class Main {
    static class Node { Node[] next = new Node[26]; boolean end; }
    static Node root = new Node();

    static void insert(String w) {
        Node n = root;
        for (char c : w.toCharArray()) {
            if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();
            n = n.next[c - 'a'];
        }
        n.end = true;
    }

    static List<String> withPrefix(String p) {
        Node n = root;
        for (char c : p.toCharArray()) { n = n.next[c - 'a']; if (n == null) return List.of(); }
        List<String> out = new ArrayList<>();
        collect(n, new StringBuilder(p), out);
        return out;
    }

    static void collect(Node n, StringBuilder sb, List<String> out) {
        if (n.end) out.add(sb.toString());
        for (int i = 0; i < 26; i++) if (n.next[i] != null) {
            sb.append((char) ('a' + i)); collect(n.next[i], sb, out); sb.setLength(sb.length() - 1);
        }
    }

    public static void main(String[] args) {
        for (String w : new String[]{"car", "card", "care", "cat", "dog"}) insert(w);
        System.out.println(withPrefix("car"));
        System.out.println(withPrefix("ca"));
        System.out.println(withPrefix("x"));
    }
}
```

**Expected output:**

```text
[car, card, care]
[car, card, care, cat]
[]
```

## Hands-on: more code and commands

### How to recognise this pattern

- Many words and many prefix queries (autocomplete, 'starts with').
- Search for many words at once in a grid or text (Word Search II).
- Wildcard matching like '.' for any letter.
- Longest common prefix, or replacing words by their shortest root.
- Maximum XOR of two numbers (a binary trie on bits).

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Implement Trie (Prefix Tree)](#lesson=dsa-tries/implement-trie) | Medium | Node with children[26] and end flag. All operations walk one node per char. |
| 2 | [Design Add and Search Words](#lesson=dsa-tries/add-search-words) | Medium | Trie. search(i, node): if char is '.', try every child; else follow one child. |
| 3 | [Word Search II](#lesson=dsa-tries/word-search-ii) | Hard | Trie of all words (store the word at its end node). DFS from each cell following trie children; on finding a word, add it and clear it to avoid duplicates. Prune empty branches. |

## Real project use

Search boxes use tries for autocomplete, phone keyboards use them for word suggestions, routers use a binary trie for longest-prefix IP matching, and spell checkers walk a trie to suggest fixes.

## Common mistakes

- Forgetting the end-of-word flag (then 'car' looks like a word just because 'card' exists).
- Using a HashMap per node when int[26] arrays are simpler and faster for lowercase input.
- Not pruning finished words in Word Search II (duplicates and slow runs).
- Memory: 26 pointers per node adds up; use a map when the alphabet is large.

## Interview corner

<details><summary>Trie vs HashSet of words?</summary>
A HashSet answers 'is this a word' in O(L) too, but it can't answer 'which words start with this prefix' without scanning all words.
</details>

<details><summary>Time and space?</summary>
Insert/search O(L). Space O(total characters × alphabet) in the worst case.
</details>

## Quick revision

- **Node:** children[26] + boolean end.
- **Insert/search:** one node per character, O(L).
- **startsWith:** same walk, ignore the end flag.
- **Word Search II:** trie of words + DFS on the grid.
