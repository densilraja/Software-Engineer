FLOWS["dsa-dp-2d/longest-increasing-path-matrix"] = {
  "title": "Longest Increasing Path in a Matrix",
  "nodes": [
    {
      "id": "cell",
      "label": "cell",
      "sub": "",
      "icon": "🔲",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "nb",
      "label": "bigger neighbours",
      "sub": "",
      "icon": "⛰️",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "memo",
      "label": "memo",
      "sub": "computed once",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "max over cells",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 166
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "cell",
          "to": "nb",
          "label": "9s",
          "note": "[[9,9,4],[6,6,8],[2,1,1]]: no bigger neighbour, memo 1.",
          "vars": {
            "memo9": 1
          },
          "code": "public class Main {\n    static int[][] memo;\n    static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n\n    static int dfs(int[][] m, int r, int c) {\n        if (memo[r][c] != 0) return memo[r][c];\n        int best = 1;\n        for (int[] d : DIRS) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nc >= 0 && nr < m.length && nc < m[0].length && m[nr][nc] > m[r][c])\n                best = Math.max(best, 1 + dfs(m, nr, nc));\n        }\n        return memo[r][c] = best;\n    }\n    static int longestIncreasingPath(int[][] m) {\n        memo = new int[m.length][m[0].length];\n        int ans = 0;\n        for (int r = 0; r < m.length; r++) for (int c = 0; c < m[0].length; c++) ans = Math.max(ans, dfs(m, r, c));\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestIncreasingPath(new int[][]{{9, 9, 4}, {6, 6, 8}, {2, 1, 1}}));\n        System.out.println(longestIncreasingPath(new int[][]{{3, 4, 5}, {3, 2, 6}, {2, 2, 1}}));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "nb",
          "label": "6 at (1,0)",
          "note": "9 above: memo 2.",
          "kind": "ok",
          "vars": {
            "memo6": 2
          },
          "code": "public class Main {\n    static int[][] memo;\n    static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n\n    static int dfs(int[][] m, int r, int c) {\n        if (memo[r][c] != 0) return memo[r][c];\n        int best = 1;\n        for (int[] d : DIRS) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nc >= 0 && nr < m.length && nc < m[0].length && m[nr][nc] > m[r][c])\n                best = Math.max(best, 1 + dfs(m, nr, nc));\n        }\n        return memo[r][c] = best;\n    }\n    static int longestIncreasingPath(int[][] m) {\n        memo = new int[m.length][m[0].length];\n        int ans = 0;\n        for (int r = 0; r < m.length; r++) for (int c = 0; c < m[0].length; c++) ans = Math.max(ans, dfs(m, r, c));\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestIncreasingPath(new int[][]{{9, 9, 4}, {6, 6, 8}, {2, 1, 1}}));\n        System.out.println(longestIncreasingPath(new int[][]{{3, 4, 5}, {3, 2, 6}, {2, 2, 1}}));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "nb",
          "label": "2 at (2,0)",
          "note": "6 above: memo 3.",
          "kind": "ok",
          "vars": {
            "memo2": 3
          },
          "code": "public class Main {\n    static int[][] memo;\n    static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n\n    static int dfs(int[][] m, int r, int c) {\n        if (memo[r][c] != 0) return memo[r][c];\n        int best = 1;\n        for (int[] d : DIRS) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nc >= 0 && nr < m.length && nc < m[0].length && m[nr][nc] > m[r][c])\n                best = Math.max(best, 1 + dfs(m, nr, nc));\n        }\n        return memo[r][c] = best;\n    }\n    static int longestIncreasingPath(int[][] m) {\n        memo = new int[m.length][m[0].length];\n        int ans = 0;\n        for (int r = 0; r < m.length; r++) for (int c = 0; c < m[0].length; c++) ans = Math.max(ans, dfs(m, r, c));\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestIncreasingPath(new int[][]{{9, 9, 4}, {6, 6, 8}, {2, 1, 1}}));\n        System.out.println(longestIncreasingPath(new int[][]{{3, 4, 5}, {3, 2, 6}, {2, 2, 1}}));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "nb",
          "label": "1 at (2,1)",
          "note": "Neighbour 2 has memo 3: memo 4.",
          "kind": "ok",
          "vars": {
            "memo1": 4
          },
          "code": "public class Main {\n    static int[][] memo;\n    static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n\n    static int dfs(int[][] m, int r, int c) {\n        if (memo[r][c] != 0) return memo[r][c];\n        int best = 1;\n        for (int[] d : DIRS) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nc >= 0 && nr < m.length && nc < m[0].length && m[nr][nc] > m[r][c])\n                best = Math.max(best, 1 + dfs(m, nr, nc));\n        }\n        return memo[r][c] = best;\n    }\n    static int longestIncreasingPath(int[][] m) {\n        memo = new int[m.length][m[0].length];\n        int ans = 0;\n        for (int r = 0; r < m.length; r++) for (int c = 0; c < m[0].length; c++) ans = Math.max(ans, dfs(m, r, c));\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestIncreasingPath(new int[][]{{9, 9, 4}, {6, 6, 8}, {2, 1, 1}}));\n        System.out.println(longestIncreasingPath(new int[][]{{3, 4, 5}, {3, 2, 6}, {2, 2, 1}}));\n    }\n}"
        },
        {
          "from": "memo",
          "to": "ans",
          "label": "4",
          "note": "1 → 2 → 6 → 9.",
          "kind": "ok",
          "code": "public class Main {\n    static int[][] memo;\n    static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n\n    static int dfs(int[][] m, int r, int c) {\n        if (memo[r][c] != 0) return memo[r][c];\n        int best = 1;\n        for (int[] d : DIRS) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nc >= 0 && nr < m.length && nc < m[0].length && m[nr][nc] > m[r][c])\n                best = Math.max(best, 1 + dfs(m, nr, nc));\n        }\n        return memo[r][c] = best;\n    }\n    static int longestIncreasingPath(int[][] m) {\n        memo = new int[m.length][m[0].length];\n        int ans = 0;\n        for (int r = 0; r < m.length; r++) for (int c = 0; c < m[0].length; c++) ans = Math.max(ans, dfs(m, r, c));\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestIncreasingPath(new int[][]{{9, 9, 4}, {6, 6, 8}, {2, 1, 1}}));\n        System.out.println(longestIncreasingPath(new int[][]{{3, 4, 5}, {3, 2, 6}, {2, 2, 1}}));\n    }\n}"
        }
      ]
    }
  ]
};
