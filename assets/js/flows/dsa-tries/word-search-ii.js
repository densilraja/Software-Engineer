FLOWS["dsa-tries/word-search-ii"] = {
  "title": "Word Search II",
  "nodes": [
    {
      "id": "trie",
      "label": "trie of words",
      "sub": "",
      "icon": "🌲",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "cell",
      "label": "grid cell",
      "sub": "",
      "icon": "🔲",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "dfs",
      "label": "DFS along trie edges",
      "sub": "",
      "icon": "🔍",
      "x": 150,
      "y": 390,
      "w": 220
    },
    {
      "id": "ans",
      "label": "found words",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "trie",
          "to": "cell",
          "label": "build oath, pea, eat, rain",
          "note": "One trie for all four words.",
          "vars": {
            "found": "[]"
          },
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; String word; }\n\n    static List<String> findWords(char[][] board, String[] words) {\n        Node root = new Node();\n        for (String w : words) {\n            Node n = root;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n                n = n.next[c - 'a'];\n            }\n            n.word = w;\n        }\n        List<String> out = new ArrayList<>();\n        for (int r = 0; r < board.length; r++)\n            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, out);\n        Collections.sort(out);\n        return out;\n    }\n\n    static void dfs(char[][] b, int r, int c, Node parent, List<String> out) {\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] == '#') return;\n        char ch = b[r][c];\n        Node n = parent.next[ch - 'a'];\n        if (n == null) return;                       // no word continues this way\n        if (n.word != null) { out.add(n.word); n.word = null; }\n        b[r][c] = '#';                               // mark visited\n        dfs(b, r + 1, c, n, out); dfs(b, r - 1, c, n, out);\n        dfs(b, r, c + 1, n, out); dfs(b, r, c - 1, n, out);\n        b[r][c] = ch;                                // undo\n    }\n\n    public static void main(String[] args) {\n        char[][] board = {{'o','a','a','n'},{'e','t','a','e'},{'i','h','k','r'},{'i','f','l','v'}};\n        System.out.println(findWords(board, new String[]{\"oath\", \"pea\", \"eat\", \"rain\"}));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "dfs",
          "label": "start 'o' (0,0)",
          "note": "o → a → t → h follows trie edges.",
          "kind": "ok",
          "vars": {
            "path": "oath"
          },
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; String word; }\n\n    static List<String> findWords(char[][] board, String[] words) {\n        Node root = new Node();\n        for (String w : words) {\n            Node n = root;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n                n = n.next[c - 'a'];\n            }\n            n.word = w;\n        }\n        List<String> out = new ArrayList<>();\n        for (int r = 0; r < board.length; r++)\n            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, out);\n        Collections.sort(out);\n        return out;\n    }\n\n    static void dfs(char[][] b, int r, int c, Node parent, List<String> out) {\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] == '#') return;\n        char ch = b[r][c];\n        Node n = parent.next[ch - 'a'];\n        if (n == null) return;                       // no word continues this way\n        if (n.word != null) { out.add(n.word); n.word = null; }\n        b[r][c] = '#';                               // mark visited\n        dfs(b, r + 1, c, n, out); dfs(b, r - 1, c, n, out);\n        dfs(b, r, c + 1, n, out); dfs(b, r, c - 1, n, out);\n        b[r][c] = ch;                                // undo\n    }\n\n    public static void main(String[] args) {\n        char[][] board = {{'o','a','a','n'},{'e','t','a','e'},{'i','h','k','r'},{'i','f','l','v'}};\n        System.out.println(findWords(board, new String[]{\"oath\", \"pea\", \"eat\", \"rain\"}));\n    }\n}"
        },
        {
          "from": "dfs",
          "to": "ans",
          "label": "found oath",
          "note": "Clear the word so it isn't added twice.",
          "kind": "ok",
          "vars": {
            "found": "[oath]"
          },
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; String word; }\n\n    static List<String> findWords(char[][] board, String[] words) {\n        Node root = new Node();\n        for (String w : words) {\n            Node n = root;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n                n = n.next[c - 'a'];\n            }\n            n.word = w;\n        }\n        List<String> out = new ArrayList<>();\n        for (int r = 0; r < board.length; r++)\n            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, out);\n        Collections.sort(out);\n        return out;\n    }\n\n    static void dfs(char[][] b, int r, int c, Node parent, List<String> out) {\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] == '#') return;\n        char ch = b[r][c];\n        Node n = parent.next[ch - 'a'];\n        if (n == null) return;                       // no word continues this way\n        if (n.word != null) { out.add(n.word); n.word = null; }\n        b[r][c] = '#';                               // mark visited\n        dfs(b, r + 1, c, n, out); dfs(b, r - 1, c, n, out);\n        dfs(b, r, c + 1, n, out); dfs(b, r, c - 1, n, out);\n        b[r][c] = ch;                                // undo\n    }\n\n    public static void main(String[] args) {\n        char[][] board = {{'o','a','a','n'},{'e','t','a','e'},{'i','h','k','r'},{'i','f','l','v'}};\n        System.out.println(findWords(board, new String[]{\"oath\", \"pea\", \"eat\", \"rain\"}));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "dfs",
          "label": "start 'e' (1,3)",
          "note": "e → a → t.",
          "kind": "ok",
          "vars": {
            "path": "eat",
            "found": "[oath, eat]"
          },
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; String word; }\n\n    static List<String> findWords(char[][] board, String[] words) {\n        Node root = new Node();\n        for (String w : words) {\n            Node n = root;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n                n = n.next[c - 'a'];\n            }\n            n.word = w;\n        }\n        List<String> out = new ArrayList<>();\n        for (int r = 0; r < board.length; r++)\n            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, out);\n        Collections.sort(out);\n        return out;\n    }\n\n    static void dfs(char[][] b, int r, int c, Node parent, List<String> out) {\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] == '#') return;\n        char ch = b[r][c];\n        Node n = parent.next[ch - 'a'];\n        if (n == null) return;                       // no word continues this way\n        if (n.word != null) { out.add(n.word); n.word = null; }\n        b[r][c] = '#';                               // mark visited\n        dfs(b, r + 1, c, n, out); dfs(b, r - 1, c, n, out);\n        dfs(b, r, c + 1, n, out); dfs(b, r, c - 1, n, out);\n        b[r][c] = ch;                                // undo\n    }\n\n    public static void main(String[] args) {\n        char[][] board = {{'o','a','a','n'},{'e','t','a','e'},{'i','h','k','r'},{'i','f','l','v'}};\n        System.out.println(findWords(board, new String[]{\"oath\", \"pea\", \"eat\", \"rain\"}));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "dfs",
          "label": "'p' never appears",
          "note": "pea can't start; rain needs 'r','a','i' adjacent, which fails.",
          "kind": "err",
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; String word; }\n\n    static List<String> findWords(char[][] board, String[] words) {\n        Node root = new Node();\n        for (String w : words) {\n            Node n = root;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n                n = n.next[c - 'a'];\n            }\n            n.word = w;\n        }\n        List<String> out = new ArrayList<>();\n        for (int r = 0; r < board.length; r++)\n            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, out);\n        Collections.sort(out);\n        return out;\n    }\n\n    static void dfs(char[][] b, int r, int c, Node parent, List<String> out) {\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] == '#') return;\n        char ch = b[r][c];\n        Node n = parent.next[ch - 'a'];\n        if (n == null) return;                       // no word continues this way\n        if (n.word != null) { out.add(n.word); n.word = null; }\n        b[r][c] = '#';                               // mark visited\n        dfs(b, r + 1, c, n, out); dfs(b, r - 1, c, n, out);\n        dfs(b, r, c + 1, n, out); dfs(b, r, c - 1, n, out);\n        b[r][c] = ch;                                // undo\n    }\n\n    public static void main(String[] args) {\n        char[][] board = {{'o','a','a','n'},{'e','t','a','e'},{'i','h','k','r'},{'i','f','l','v'}};\n        System.out.println(findWords(board, new String[]{\"oath\", \"pea\", \"eat\", \"rain\"}));\n    }\n}"
        },
        {
          "from": "dfs",
          "to": "ans",
          "label": "[eat, oath]",
          "note": "Sorted output.",
          "kind": "ok",
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; String word; }\n\n    static List<String> findWords(char[][] board, String[] words) {\n        Node root = new Node();\n        for (String w : words) {\n            Node n = root;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n                n = n.next[c - 'a'];\n            }\n            n.word = w;\n        }\n        List<String> out = new ArrayList<>();\n        for (int r = 0; r < board.length; r++)\n            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, out);\n        Collections.sort(out);\n        return out;\n    }\n\n    static void dfs(char[][] b, int r, int c, Node parent, List<String> out) {\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] == '#') return;\n        char ch = b[r][c];\n        Node n = parent.next[ch - 'a'];\n        if (n == null) return;                       // no word continues this way\n        if (n.word != null) { out.add(n.word); n.word = null; }\n        b[r][c] = '#';                               // mark visited\n        dfs(b, r + 1, c, n, out); dfs(b, r - 1, c, n, out);\n        dfs(b, r, c + 1, n, out); dfs(b, r, c - 1, n, out);\n        b[r][c] = ch;                                // undo\n    }\n\n    public static void main(String[] args) {\n        char[][] board = {{'o','a','a','n'},{'e','t','a','e'},{'i','h','k','r'},{'i','f','l','v'}};\n        System.out.println(findWords(board, new String[]{\"oath\", \"pea\", \"eat\", \"rain\"}));\n    }\n}"
        }
      ]
    }
  ]
};
