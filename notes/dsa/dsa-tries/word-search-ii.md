# Word Search II

> **Level:** Advanced · Find all words from a list that can be traced in a letter grid.

## In one line

Find all words from a list that can be traced in a letter grid.

## Real-life analogy

Playing a word-finding board game with a dictionary of target words. Instead of searching for each word separately, you walk the board once and follow the dictionary's letter drawers as you go.

## Why it exists

- **Without it:** the brute force way is to run Word Search (DFS) for every word. That takes O(words · m · n · 4^L) time and O(L) extra space.
- **With it:** Trie of all words (store the word at its end node). DFS from each cell following trie children; on finding a word, add it and clear it to avoid duplicates. Prune empty branches. That takes O(m · n · 4 · 3^(L-1)) time and O(total chars) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **trie of words** → **grid cell** (`build oath, pea, eat, rain`): One trie for all four words. _(found = [])_
2. **grid cell** → **DFS along trie edges** (`start 'o' (0,0)`): o → a → t → h follows trie edges. _(path = oath)_
3. **DFS along trie edges** → **found words** (`found oath`): Clear the word so it isn't added twice. _(found = [oath])_
4. **grid cell** → **DFS along trie edges** (`start 'e' (1,3)`): e → a → t. _(path = eat, found = [oath, eat])_
5. **grid cell** → **DFS along trie edges** (`'p' never appears`): pea can't start; rain needs 'r','a','i' adjacent, which fails.
6. **DFS along trie edges** → **found words** (`[eat, oath]`): Sorted output.

## Small example

**Problem** (Hard · LeetCode 212 · Blind 75): Given an m × n board of letters and a list of `words`, return all words that can be formed by adjacent (up/down/left/right) cells without reusing a cell in one word.

**Examples:**

- `board [[o,a,a,n],[e,t,a,e],[i,h,k,r],[i,f,l,v]], words [oath,pea,eat,rain]  →  [eat, oath]`

```java
public class Main {
    static class Node { Node[] next = new Node[26]; String word; }

    static List<String> findWords(char[][] board, String[] words) {
        Node root = new Node();
        for (String w : words) {
            Node n = root;
            for (char c : w.toCharArray()) {
                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();
                n = n.next[c - 'a'];
            }
            n.word = w;
        }
        List<String> out = new ArrayList<>();
        for (int r = 0; r < board.length; r++)
            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, out);
        Collections.sort(out);
        return out;
    }

    static void dfs(char[][] b, int r, int c, Node parent, List<String> out) {
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] == '#') return;
        char ch = b[r][c];
        Node n = parent.next[ch - 'a'];
        if (n == null) return;                       // no word continues this way
        if (n.word != null) { out.add(n.word); n.word = null; }
        b[r][c] = '#';                               // mark visited
        dfs(b, r + 1, c, n, out); dfs(b, r - 1, c, n, out);
        dfs(b, r, c + 1, n, out); dfs(b, r, c - 1, n, out);
        b[r][c] = ch;                                // undo
    }

    public static void main(String[] args) {
        char[][] board = {{'o','a','a','n'},{'e','t','a','e'},{'i','h','k','r'},{'i','f','l','v'}};
        System.out.println(findWords(board, new String[]{"oath", "pea", "eat", "rain"}));
    }
}
```

**Expected output:**

```text
[eat, oath]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | run Word Search (DFS) for every word. | O(words · m · n · 4^L) | O(L) |
| Optimal | Trie of all words (store the word at its end node). DFS from each cell following trie children; on finding a word, add it and clear it to avoid duplicates. Prune empty branches. | O(m · n · 4 · 3^(L-1)) | O(total chars) |

### Key trick

One DFS serves all words that share a prefix.

### Follow-ups interviewers ask

- Boggle solver: same algorithm.
- Prune leaf nodes after a word is found to speed up later searches.

## Real project use

Search boxes use tries for autocomplete, phone keyboards use them for word suggestions, routers use a binary trie for longest-prefix IP matching, and spell checkers walk a trie to suggest fixes.

## Common mistakes

- Not marking cells visited (reusing a letter).
- Adding the same word twice.
- Restarting the trie walk from the root at every step.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n · 4 · 3^(L-1)) time and O(total chars) extra space.
</details>

<details><summary>Why store the word at the end node?</summary>
So you don't rebuild the string from the path when you find it.
</details>

## Quick revision

- **Problem:** Find all words from a list that can be traced in a letter grid.
- **Brute force:** run Word Search (DFS) for every word. O(words · m · n · 4^L).
- **Optimal:** Trie of all words (store the word at its end node). DFS from each cell following trie children; on finding a word, add it and clear it to avoid duplicates. Prune empty branches. O(m · n · 4 · 3^(L-1)) time, O(total chars) space.
- **Key trick:** One DFS serves all words that share a prefix.
