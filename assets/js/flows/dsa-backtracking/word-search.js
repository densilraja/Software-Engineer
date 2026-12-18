FLOWS["dsa-backtracking/word-search"] = {
  "title": "Word Search",
  "nodes": [
    {
      "id": "cell",
      "label": "cell (r, c)",
      "sub": "",
      "icon": "🔲",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "match",
      "label": "matches word[i]?",
      "sub": "",
      "icon": "⚖️",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "mark",
      "label": "mark #, try 4 neighbours",
      "sub": "",
      "icon": "🧭",
      "x": 150,
      "y": 390,
      "w": 230
    },
    {
      "id": "ans",
      "label": "found?",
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
          "from": "cell",
          "to": "match",
          "label": "(0,0) A",
          "note": "\"ABCCED\": i = 0 matches.",
          "kind": "ok",
          "vars": {
            "i": 0,
            "path": "A"
          },
          "code": "public class Main {\n    static boolean exist(char[][] b, String w) {\n        for (int r = 0; r < b.length; r++)\n            for (int c = 0; c < b[0].length; c++)\n                if (dfs(b, w, r, c, 0)) return true;\n        return false;\n    }\n    static boolean dfs(char[][] b, String w, int r, int c, int i) {\n        if (i == w.length()) return true;\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;\n        char ch = b[r][c];\n        b[r][c] = '#';\n        boolean ok = dfs(b, w, r + 1, c, i + 1) || dfs(b, w, r - 1, c, i + 1)\n                  || dfs(b, w, r, c + 1, i + 1) || dfs(b, w, r, c - 1, i + 1);\n        b[r][c] = ch;\n        return ok;\n    }\n\n    public static void main(String[] args) {\n        char[][] b = {{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};\n        System.out.println(exist(b, \"ABCCED\") + \" \" + exist(b, \"SEE\") + \" \" + exist(b, \"ABCB\"));\n    }\n}"
        },
        {
          "from": "mark",
          "to": "match",
          "label": "B, C",
          "note": "Right, right.",
          "kind": "ok",
          "vars": {
            "i": 2,
            "path": "ABC"
          },
          "code": "public class Main {\n    static boolean exist(char[][] b, String w) {\n        for (int r = 0; r < b.length; r++)\n            for (int c = 0; c < b[0].length; c++)\n                if (dfs(b, w, r, c, 0)) return true;\n        return false;\n    }\n    static boolean dfs(char[][] b, String w, int r, int c, int i) {\n        if (i == w.length()) return true;\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;\n        char ch = b[r][c];\n        b[r][c] = '#';\n        boolean ok = dfs(b, w, r + 1, c, i + 1) || dfs(b, w, r - 1, c, i + 1)\n                  || dfs(b, w, r, c + 1, i + 1) || dfs(b, w, r, c - 1, i + 1);\n        b[r][c] = ch;\n        return ok;\n    }\n\n    public static void main(String[] args) {\n        char[][] b = {{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};\n        System.out.println(exist(b, \"ABCCED\") + \" \" + exist(b, \"SEE\") + \" \" + exist(b, \"ABCB\"));\n    }\n}"
        },
        {
          "from": "mark",
          "to": "match",
          "label": "down: C",
          "note": "(1,2).",
          "kind": "ok",
          "vars": {
            "i": 3,
            "path": "ABCC"
          },
          "code": "public class Main {\n    static boolean exist(char[][] b, String w) {\n        for (int r = 0; r < b.length; r++)\n            for (int c = 0; c < b[0].length; c++)\n                if (dfs(b, w, r, c, 0)) return true;\n        return false;\n    }\n    static boolean dfs(char[][] b, String w, int r, int c, int i) {\n        if (i == w.length()) return true;\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;\n        char ch = b[r][c];\n        b[r][c] = '#';\n        boolean ok = dfs(b, w, r + 1, c, i + 1) || dfs(b, w, r - 1, c, i + 1)\n                  || dfs(b, w, r, c + 1, i + 1) || dfs(b, w, r, c - 1, i + 1);\n        b[r][c] = ch;\n        return ok;\n    }\n\n    public static void main(String[] args) {\n        char[][] b = {{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};\n        System.out.println(exist(b, \"ABCCED\") + \" \" + exist(b, \"SEE\") + \" \" + exist(b, \"ABCB\"));\n    }\n}"
        },
        {
          "from": "mark",
          "to": "match",
          "label": "down: E, left: D",
          "note": "(2,2) then (2,1).",
          "kind": "ok",
          "vars": {
            "i": 5,
            "path": "ABCCED"
          },
          "code": "public class Main {\n    static boolean exist(char[][] b, String w) {\n        for (int r = 0; r < b.length; r++)\n            for (int c = 0; c < b[0].length; c++)\n                if (dfs(b, w, r, c, 0)) return true;\n        return false;\n    }\n    static boolean dfs(char[][] b, String w, int r, int c, int i) {\n        if (i == w.length()) return true;\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;\n        char ch = b[r][c];\n        b[r][c] = '#';\n        boolean ok = dfs(b, w, r + 1, c, i + 1) || dfs(b, w, r - 1, c, i + 1)\n                  || dfs(b, w, r, c + 1, i + 1) || dfs(b, w, r, c - 1, i + 1);\n        b[r][c] = ch;\n        return ok;\n    }\n\n    public static void main(String[] args) {\n        char[][] b = {{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};\n        System.out.println(exist(b, \"ABCCED\") + \" \" + exist(b, \"SEE\") + \" \" + exist(b, \"ABCB\"));\n    }\n}"
        },
        {
          "from": "match",
          "to": "ans",
          "label": "true",
          "note": "\"ABCB\" fails because B would be reused.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean exist(char[][] b, String w) {\n        for (int r = 0; r < b.length; r++)\n            for (int c = 0; c < b[0].length; c++)\n                if (dfs(b, w, r, c, 0)) return true;\n        return false;\n    }\n    static boolean dfs(char[][] b, String w, int r, int c, int i) {\n        if (i == w.length()) return true;\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;\n        char ch = b[r][c];\n        b[r][c] = '#';\n        boolean ok = dfs(b, w, r + 1, c, i + 1) || dfs(b, w, r - 1, c, i + 1)\n                  || dfs(b, w, r, c + 1, i + 1) || dfs(b, w, r, c - 1, i + 1);\n        b[r][c] = ch;\n        return ok;\n    }\n\n    public static void main(String[] args) {\n        char[][] b = {{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};\n        System.out.println(exist(b, \"ABCCED\") + \" \" + exist(b, \"SEE\") + \" \" + exist(b, \"ABCB\"));\n    }\n}"
        }
      ]
    }
  ]
};
