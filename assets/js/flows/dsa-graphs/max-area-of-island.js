FLOWS["dsa-graphs/max-area-of-island"] = {
  "title": "Max Area of Island",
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
      "id": "dfs",
      "label": "DFS area",
      "sub": "1 + neighbours",
      "icon": "🌊",
      "x": 850,
      "y": 130,
      "w": 140.8
    },
    {
      "id": "best",
      "label": "max area",
      "sub": "",
      "icon": "🏆",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "answer",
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
          "to": "dfs",
          "label": "(0,2)",
          "note": "Island of (0,2), (1,2), (1,1).",
          "vars": {
            "area": 3,
            "best": 3
          },
          "code": "public class Main {\n    static int area(int[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return 0;\n        g[r][c] = 0;\n        return 1 + area(g, r + 1, c) + area(g, r - 1, c) + area(g, r, c + 1) + area(g, r, c - 1);\n    }\n    static int maxAreaOfIsland(int[][] g) {\n        int best = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++) best = Math.max(best, area(g, r, c));\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0, 1, 0}, {0, 1, 1, 0}, {0, 0, 0, 0}, {1, 1, 1, 1}}));\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0}}));\n    }\n}"
        },
        {
          "from": "dfs",
          "to": "best",
          "label": "best = 3",
          "note": "First island sets the best.",
          "kind": "ok",
          "code": "public class Main {\n    static int area(int[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return 0;\n        g[r][c] = 0;\n        return 1 + area(g, r + 1, c) + area(g, r - 1, c) + area(g, r, c + 1) + area(g, r, c - 1);\n    }\n    static int maxAreaOfIsland(int[][] g) {\n        int best = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++) best = Math.max(best, area(g, r, c));\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0, 1, 0}, {0, 1, 1, 0}, {0, 0, 0, 0}, {1, 1, 1, 1}}));\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0}}));\n    }\n}"
        },
        {
          "from": "scan",
          "to": "dfs",
          "label": "(3,0)",
          "note": "Bottom row of four.",
          "vars": {
            "area": 4
          },
          "code": "public class Main {\n    static int area(int[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return 0;\n        g[r][c] = 0;\n        return 1 + area(g, r + 1, c) + area(g, r - 1, c) + area(g, r, c + 1) + area(g, r, c - 1);\n    }\n    static int maxAreaOfIsland(int[][] g) {\n        int best = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++) best = Math.max(best, area(g, r, c));\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0, 1, 0}, {0, 1, 1, 0}, {0, 0, 0, 0}, {1, 1, 1, 1}}));\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0}}));\n    }\n}"
        },
        {
          "from": "dfs",
          "to": "best",
          "label": "best = 4",
          "note": "Larger.",
          "kind": "ok",
          "vars": {
            "best": 4
          },
          "code": "public class Main {\n    static int area(int[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return 0;\n        g[r][c] = 0;\n        return 1 + area(g, r + 1, c) + area(g, r - 1, c) + area(g, r, c + 1) + area(g, r, c - 1);\n    }\n    static int maxAreaOfIsland(int[][] g) {\n        int best = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++) best = Math.max(best, area(g, r, c));\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0, 1, 0}, {0, 1, 1, 0}, {0, 0, 0, 0}, {1, 1, 1, 1}}));\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0}}));\n    }\n}"
        },
        {
          "from": "best",
          "to": "ans",
          "label": "4",
          "note": "The bottom row is the largest island.",
          "kind": "ok",
          "code": "public class Main {\n    static int area(int[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return 0;\n        g[r][c] = 0;\n        return 1 + area(g, r + 1, c) + area(g, r - 1, c) + area(g, r, c + 1) + area(g, r, c - 1);\n    }\n    static int maxAreaOfIsland(int[][] g) {\n        int best = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++) best = Math.max(best, area(g, r, c));\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0, 1, 0}, {0, 1, 1, 0}, {0, 0, 0, 0}, {1, 1, 1, 1}}));\n        System.out.println(maxAreaOfIsland(new int[][]{{0, 0}}));\n    }\n}"
        }
      ]
    }
  ]
};
