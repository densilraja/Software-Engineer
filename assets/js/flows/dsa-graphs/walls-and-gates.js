FLOWS["dsa-graphs/walls-and-gates"] = {
  "title": "Walls and Gates",
  "nodes": [
    {
      "id": "gates",
      "label": "all gates",
      "sub": "dist 0",
      "icon": "🚪",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "wave",
      "label": "BFS wave",
      "sub": "+1 each level",
      "icon": "〰️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "room",
      "label": "INF room",
      "sub": "set once",
      "icon": "🏠",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "filled grid",
      "sub": "",
      "icon": "✅",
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
          "from": "gates",
          "to": "wave",
          "label": "(0,2) and (3,0)",
          "note": "Two gates start together.",
          "vars": {
            "level": 0
          },
          "code": "public class Main {\n    static final int INF = Integer.MAX_VALUE;\n\n    static void wallsAndGates(int[][] g) {\n        int R = g.length, C = g[0].length;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (g[r][c] == 0) q.add(new int[]{r, c});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty()) {\n            int[] cur = q.poll();\n            for (int[] d : dirs) {\n                int r = cur[0] + d[0], c = cur[1] + d[1];\n                if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != INF) continue;\n                g[r][c] = g[cur[0]][cur[1]] + 1;\n                q.add(new int[]{r, c});\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        int[][] g = {{INF, -1, 0, INF}, {INF, INF, INF, -1}, {INF, -1, INF, -1}, {0, -1, INF, INF}};\n        wallsAndGates(g);\n        System.out.println(Arrays.deepToString(g));\n    }\n}"
        },
        {
          "from": "wave",
          "to": "room",
          "label": "(0,3), (1,2), (2,0)",
          "note": "Distance 1.",
          "kind": "ok",
          "vars": {
            "level": 1
          },
          "code": "public class Main {\n    static final int INF = Integer.MAX_VALUE;\n\n    static void wallsAndGates(int[][] g) {\n        int R = g.length, C = g[0].length;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (g[r][c] == 0) q.add(new int[]{r, c});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty()) {\n            int[] cur = q.poll();\n            for (int[] d : dirs) {\n                int r = cur[0] + d[0], c = cur[1] + d[1];\n                if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != INF) continue;\n                g[r][c] = g[cur[0]][cur[1]] + 1;\n                q.add(new int[]{r, c});\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        int[][] g = {{INF, -1, 0, INF}, {INF, INF, INF, -1}, {INF, -1, INF, -1}, {0, -1, INF, INF}};\n        wallsAndGates(g);\n        System.out.println(Arrays.deepToString(g));\n    }\n}"
        },
        {
          "from": "wave",
          "to": "room",
          "label": "(1,1), (2,2), (1,0)",
          "note": "Distance 2.",
          "kind": "ok",
          "vars": {
            "level": 2
          },
          "code": "public class Main {\n    static final int INF = Integer.MAX_VALUE;\n\n    static void wallsAndGates(int[][] g) {\n        int R = g.length, C = g[0].length;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (g[r][c] == 0) q.add(new int[]{r, c});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty()) {\n            int[] cur = q.poll();\n            for (int[] d : dirs) {\n                int r = cur[0] + d[0], c = cur[1] + d[1];\n                if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != INF) continue;\n                g[r][c] = g[cur[0]][cur[1]] + 1;\n                q.add(new int[]{r, c});\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        int[][] g = {{INF, -1, 0, INF}, {INF, INF, INF, -1}, {INF, -1, INF, -1}, {0, -1, INF, INF}};\n        wallsAndGates(g);\n        System.out.println(Arrays.deepToString(g));\n    }\n}"
        },
        {
          "from": "wave",
          "to": "room",
          "label": "(0,0), (3,2)",
          "note": "Distance 3, then (3,3) gets 4.",
          "kind": "ok",
          "vars": {
            "level": 4
          },
          "code": "public class Main {\n    static final int INF = Integer.MAX_VALUE;\n\n    static void wallsAndGates(int[][] g) {\n        int R = g.length, C = g[0].length;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (g[r][c] == 0) q.add(new int[]{r, c});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty()) {\n            int[] cur = q.poll();\n            for (int[] d : dirs) {\n                int r = cur[0] + d[0], c = cur[1] + d[1];\n                if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != INF) continue;\n                g[r][c] = g[cur[0]][cur[1]] + 1;\n                q.add(new int[]{r, c});\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        int[][] g = {{INF, -1, 0, INF}, {INF, INF, INF, -1}, {INF, -1, INF, -1}, {0, -1, INF, INF}};\n        wallsAndGates(g);\n        System.out.println(Arrays.deepToString(g));\n    }\n}"
        },
        {
          "from": "room",
          "to": "ans",
          "label": "filled",
          "note": "Each room set exactly once.",
          "kind": "ok",
          "code": "public class Main {\n    static final int INF = Integer.MAX_VALUE;\n\n    static void wallsAndGates(int[][] g) {\n        int R = g.length, C = g[0].length;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (g[r][c] == 0) q.add(new int[]{r, c});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty()) {\n            int[] cur = q.poll();\n            for (int[] d : dirs) {\n                int r = cur[0] + d[0], c = cur[1] + d[1];\n                if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != INF) continue;\n                g[r][c] = g[cur[0]][cur[1]] + 1;\n                q.add(new int[]{r, c});\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        int[][] g = {{INF, -1, 0, INF}, {INF, INF, INF, -1}, {INF, -1, INF, -1}, {0, -1, INF, INF}};\n        wallsAndGates(g);\n        System.out.println(Arrays.deepToString(g));\n    }\n}"
        }
      ]
    }
  ]
};
