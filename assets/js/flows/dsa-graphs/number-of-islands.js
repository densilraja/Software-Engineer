FLOWS["dsa-graphs/number-of-islands"] = {
  "title": "Number of Islands",
  "nodes": [
    {
      "id": "scan",
      "label": "scan cells",
      "sub": "",
      "icon": "🔍",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "land",
      "label": "found '1'",
      "sub": "",
      "icon": "🏝️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "sink",
      "label": "flood fill to '0'",
      "sub": "",
      "icon": "🌊",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ans",
      "label": "islands",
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
          "from": "scan",
          "to": "land",
          "label": "(0,0)",
          "note": "New island.",
          "kind": "ok",
          "vars": {
            "islands": 1
          },
          "code": "public class Main {\n    static int numIslands(char[][] g) {\n        int count = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++)\n                if (g[r][c] == '1') { count++; sink(g, r, c); }\n        return count;\n    }\n    static void sink(char[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;\n        g[r][c] = '0';\n        sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);\n    }\n\n    public static void main(String[] args) {\n        char[][] g = {\"11000\".toCharArray(), \"11000\".toCharArray(), \"00100\".toCharArray(), \"00011\".toCharArray()};\n        System.out.println(numIslands(g));\n    }\n}"
        },
        {
          "from": "land",
          "to": "sink",
          "label": "sink 4 cells",
          "note": "(0,0) (0,1) (1,0) (1,1).",
          "vars": {
            "sunk": 4
          },
          "code": "public class Main {\n    static int numIslands(char[][] g) {\n        int count = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++)\n                if (g[r][c] == '1') { count++; sink(g, r, c); }\n        return count;\n    }\n    static void sink(char[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;\n        g[r][c] = '0';\n        sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);\n    }\n\n    public static void main(String[] args) {\n        char[][] g = {\"11000\".toCharArray(), \"11000\".toCharArray(), \"00100\".toCharArray(), \"00011\".toCharArray()};\n        System.out.println(numIslands(g));\n    }\n}"
        },
        {
          "from": "scan",
          "to": "land",
          "label": "(2,2)",
          "note": "Second island, one cell.",
          "kind": "ok",
          "vars": {
            "islands": 2,
            "sunk": 5
          },
          "code": "public class Main {\n    static int numIslands(char[][] g) {\n        int count = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++)\n                if (g[r][c] == '1') { count++; sink(g, r, c); }\n        return count;\n    }\n    static void sink(char[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;\n        g[r][c] = '0';\n        sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);\n    }\n\n    public static void main(String[] args) {\n        char[][] g = {\"11000\".toCharArray(), \"11000\".toCharArray(), \"00100\".toCharArray(), \"00011\".toCharArray()};\n        System.out.println(numIslands(g));\n    }\n}"
        },
        {
          "from": "scan",
          "to": "land",
          "label": "(3,3)",
          "note": "Third island: (3,3) and (3,4).",
          "kind": "ok",
          "vars": {
            "islands": 3,
            "sunk": 7
          },
          "code": "public class Main {\n    static int numIslands(char[][] g) {\n        int count = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++)\n                if (g[r][c] == '1') { count++; sink(g, r, c); }\n        return count;\n    }\n    static void sink(char[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;\n        g[r][c] = '0';\n        sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);\n    }\n\n    public static void main(String[] args) {\n        char[][] g = {\"11000\".toCharArray(), \"11000\".toCharArray(), \"00100\".toCharArray(), \"00011\".toCharArray()};\n        System.out.println(numIslands(g));\n    }\n}"
        },
        {
          "from": "sink",
          "to": "ans",
          "label": "3",
          "note": "Every cell checked once.",
          "kind": "ok",
          "code": "public class Main {\n    static int numIslands(char[][] g) {\n        int count = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++)\n                if (g[r][c] == '1') { count++; sink(g, r, c); }\n        return count;\n    }\n    static void sink(char[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;\n        g[r][c] = '0';\n        sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);\n    }\n\n    public static void main(String[] args) {\n        char[][] g = {\"11000\".toCharArray(), \"11000\".toCharArray(), \"00100\".toCharArray(), \"00011\".toCharArray()};\n        System.out.println(numIslands(g));\n    }\n}"
        }
      ]
    }
  ]
};
