FLOWS["dsa-graphs/rotting-oranges"] = {
  "title": "Rotting Oranges",
  "nodes": [
    {
      "id": "src",
      "label": "all rotten cells",
      "sub": "queued first",
      "icon": "🍊",
      "x": 150,
      "y": 130,
      "w": 184
    },
    {
      "id": "lvl",
      "label": "BFS level",
      "sub": "= 1 minute",
      "icon": "⏱️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "fresh",
      "label": "fresh count",
      "sub": "",
      "icon": "🟢",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "minutes",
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
          "from": "src",
          "to": "fresh",
          "label": "rotten (0,0), fresh 6",
          "note": "[[2,1,1],[1,1,0],[0,1,1]].",
          "vars": {
            "minute": 0,
            "fresh": 6
          },
          "code": "public class Main {\n    static int orangesRotting(int[][] g) {\n        int R = g.length, C = g[0].length, fresh = 0, minutes = 0;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {\n            if (g[r][c] == 2) q.add(new int[]{r, c});\n            else if (g[r][c] == 1) fresh++;\n        }\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty() && fresh > 0) {\n            for (int i = q.size(); i > 0; i--) {\n                int[] cur = q.poll();\n                for (int[] d : dirs) {\n                    int r = cur[0] + d[0], c = cur[1] + d[1];\n                    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != 1) continue;\n                    g[r][c] = 2; fresh--; q.add(new int[]{r, c});\n                }\n            }\n            minutes++;\n        }\n        return fresh == 0 ? minutes : -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}));\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}));\n        System.out.println(orangesRotting(new int[][]{{0, 2}}));\n    }\n}"
        },
        {
          "from": "lvl",
          "to": "fresh",
          "label": "(0,1), (1,0)",
          "note": "Minute 1.",
          "kind": "ok",
          "vars": {
            "minute": 1,
            "fresh": 4
          },
          "code": "public class Main {\n    static int orangesRotting(int[][] g) {\n        int R = g.length, C = g[0].length, fresh = 0, minutes = 0;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {\n            if (g[r][c] == 2) q.add(new int[]{r, c});\n            else if (g[r][c] == 1) fresh++;\n        }\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty() && fresh > 0) {\n            for (int i = q.size(); i > 0; i--) {\n                int[] cur = q.poll();\n                for (int[] d : dirs) {\n                    int r = cur[0] + d[0], c = cur[1] + d[1];\n                    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != 1) continue;\n                    g[r][c] = 2; fresh--; q.add(new int[]{r, c});\n                }\n            }\n            minutes++;\n        }\n        return fresh == 0 ? minutes : -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}));\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}));\n        System.out.println(orangesRotting(new int[][]{{0, 2}}));\n    }\n}"
        },
        {
          "from": "lvl",
          "to": "fresh",
          "label": "(0,2), (1,1)",
          "note": "Minute 2.",
          "kind": "ok",
          "vars": {
            "minute": 2,
            "fresh": 2
          },
          "code": "public class Main {\n    static int orangesRotting(int[][] g) {\n        int R = g.length, C = g[0].length, fresh = 0, minutes = 0;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {\n            if (g[r][c] == 2) q.add(new int[]{r, c});\n            else if (g[r][c] == 1) fresh++;\n        }\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty() && fresh > 0) {\n            for (int i = q.size(); i > 0; i--) {\n                int[] cur = q.poll();\n                for (int[] d : dirs) {\n                    int r = cur[0] + d[0], c = cur[1] + d[1];\n                    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != 1) continue;\n                    g[r][c] = 2; fresh--; q.add(new int[]{r, c});\n                }\n            }\n            minutes++;\n        }\n        return fresh == 0 ? minutes : -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}));\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}));\n        System.out.println(orangesRotting(new int[][]{{0, 2}}));\n    }\n}"
        },
        {
          "from": "lvl",
          "to": "fresh",
          "label": "(2,1)",
          "note": "Minute 3.",
          "kind": "ok",
          "vars": {
            "minute": 3,
            "fresh": 1
          },
          "code": "public class Main {\n    static int orangesRotting(int[][] g) {\n        int R = g.length, C = g[0].length, fresh = 0, minutes = 0;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {\n            if (g[r][c] == 2) q.add(new int[]{r, c});\n            else if (g[r][c] == 1) fresh++;\n        }\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty() && fresh > 0) {\n            for (int i = q.size(); i > 0; i--) {\n                int[] cur = q.poll();\n                for (int[] d : dirs) {\n                    int r = cur[0] + d[0], c = cur[1] + d[1];\n                    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != 1) continue;\n                    g[r][c] = 2; fresh--; q.add(new int[]{r, c});\n                }\n            }\n            minutes++;\n        }\n        return fresh == 0 ? minutes : -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}));\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}));\n        System.out.println(orangesRotting(new int[][]{{0, 2}}));\n    }\n}"
        },
        {
          "from": "lvl",
          "to": "ans",
          "label": "(2,2) → 4",
          "note": "Minute 4: none fresh.",
          "kind": "ok",
          "vars": {
            "minute": 4,
            "fresh": 0
          },
          "code": "public class Main {\n    static int orangesRotting(int[][] g) {\n        int R = g.length, C = g[0].length, fresh = 0, minutes = 0;\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {\n            if (g[r][c] == 2) q.add(new int[]{r, c});\n            else if (g[r][c] == 1) fresh++;\n        }\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty() && fresh > 0) {\n            for (int i = q.size(); i > 0; i--) {\n                int[] cur = q.poll();\n                for (int[] d : dirs) {\n                    int r = cur[0] + d[0], c = cur[1] + d[1];\n                    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != 1) continue;\n                    g[r][c] = 2; fresh--; q.add(new int[]{r, c});\n                }\n            }\n            minutes++;\n        }\n        return fresh == 0 ? minutes : -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}));\n        System.out.println(orangesRotting(new int[][]{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}));\n        System.out.println(orangesRotting(new int[][]{{0, 2}}));\n    }\n}"
        }
      ]
    }
  ]
};
