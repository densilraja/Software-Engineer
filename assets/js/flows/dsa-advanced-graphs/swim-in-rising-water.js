FLOWS["dsa-advanced-graphs/swim-in-rising-water"] = {
  "title": "Swim in Rising Water",
  "nodes": [
    {
      "id": "pq",
      "label": "min-heap by time",
      "sub": "",
      "icon": "⛰️",
      "x": 150,
      "y": 130,
      "w": 184
    },
    {
      "id": "cell",
      "label": "cell",
      "sub": "",
      "icon": "🔲",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "max",
      "label": "max(time, height)",
      "sub": "",
      "icon": "🌊",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ans",
      "label": "time at target",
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
          "from": "pq",
          "to": "cell",
          "label": "(0,0) t 0",
          "note": "[[0,2],[1,3]].",
          "vars": {
            "t": 0
          },
          "code": "public class Main {\n    static int swimInWater(int[][] g) {\n        int n = g.length;\n        boolean[][] seen = new boolean[n][n];\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);   // [time, r, c]\n        pq.add(new int[]{g[0][0], 0, 0});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int t = cur[0], r = cur[1], c = cur[2];\n            if (r == n - 1 && c == n - 1) return t;\n            if (seen[r][c]) continue;\n            seen[r][c] = true;\n            for (int[] d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc]) continue;\n                pq.add(new int[]{Math.max(t, g[nr][nc]), nr, nc});\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(swimInWater(new int[][]{{0, 2}, {1, 3}}));\n        System.out.println(swimInWater(new int[][]{{0, 1, 2, 3, 4}, {24, 23, 22, 21, 5}, {12, 13, 14, 15, 16}, {11, 17, 18, 19, 20}, {10, 9, 8, 7, 6}}));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "max",
          "label": "push (1,0) t 1, (0,1) t 2",
          "note": "Cost is the max height on the path.",
          "vars": {
            "heap": "{1,2}"
          },
          "code": "public class Main {\n    static int swimInWater(int[][] g) {\n        int n = g.length;\n        boolean[][] seen = new boolean[n][n];\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);   // [time, r, c]\n        pq.add(new int[]{g[0][0], 0, 0});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int t = cur[0], r = cur[1], c = cur[2];\n            if (r == n - 1 && c == n - 1) return t;\n            if (seen[r][c]) continue;\n            seen[r][c] = true;\n            for (int[] d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc]) continue;\n                pq.add(new int[]{Math.max(t, g[nr][nc]), nr, nc});\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(swimInWater(new int[][]{{0, 2}, {1, 3}}));\n        System.out.println(swimInWater(new int[][]{{0, 1, 2, 3, 4}, {24, 23, 22, 21, 5}, {12, 13, 14, 15, 16}, {11, 17, 18, 19, 20}, {10, 9, 8, 7, 6}}));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "cell",
          "label": "pop (1,0) t 1",
          "note": "Push (1,1) with max(1, 3) = 3.",
          "kind": "ok",
          "vars": {
            "heap": "{2,3}"
          },
          "code": "public class Main {\n    static int swimInWater(int[][] g) {\n        int n = g.length;\n        boolean[][] seen = new boolean[n][n];\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);   // [time, r, c]\n        pq.add(new int[]{g[0][0], 0, 0});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int t = cur[0], r = cur[1], c = cur[2];\n            if (r == n - 1 && c == n - 1) return t;\n            if (seen[r][c]) continue;\n            seen[r][c] = true;\n            for (int[] d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc]) continue;\n                pq.add(new int[]{Math.max(t, g[nr][nc]), nr, nc});\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(swimInWater(new int[][]{{0, 2}, {1, 3}}));\n        System.out.println(swimInWater(new int[][]{{0, 1, 2, 3, 4}, {24, 23, 22, 21, 5}, {12, 13, 14, 15, 16}, {11, 17, 18, 19, 20}, {10, 9, 8, 7, 6}}));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "cell",
          "label": "pop (0,1) t 2",
          "note": "(1,1) again with 3.",
          "vars": {
            "heap": "{3,3}"
          },
          "code": "public class Main {\n    static int swimInWater(int[][] g) {\n        int n = g.length;\n        boolean[][] seen = new boolean[n][n];\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);   // [time, r, c]\n        pq.add(new int[]{g[0][0], 0, 0});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int t = cur[0], r = cur[1], c = cur[2];\n            if (r == n - 1 && c == n - 1) return t;\n            if (seen[r][c]) continue;\n            seen[r][c] = true;\n            for (int[] d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc]) continue;\n                pq.add(new int[]{Math.max(t, g[nr][nc]), nr, nc});\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(swimInWater(new int[][]{{0, 2}, {1, 3}}));\n        System.out.println(swimInWater(new int[][]{{0, 1, 2, 3, 4}, {24, 23, 22, 21, 5}, {12, 13, 14, 15, 16}, {11, 17, 18, 19, 20}, {10, 9, 8, 7, 6}}));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "ans",
          "label": "pop (1,1) t 3",
          "note": "Target reached at time 3.",
          "kind": "ok",
          "vars": {
            "t": 3
          },
          "code": "public class Main {\n    static int swimInWater(int[][] g) {\n        int n = g.length;\n        boolean[][] seen = new boolean[n][n];\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);   // [time, r, c]\n        pq.add(new int[]{g[0][0], 0, 0});\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int t = cur[0], r = cur[1], c = cur[2];\n            if (r == n - 1 && c == n - 1) return t;\n            if (seen[r][c]) continue;\n            seen[r][c] = true;\n            for (int[] d : dirs) {\n                int nr = r + d[0], nc = c + d[1];\n                if (nr < 0 || nc < 0 || nr >= n || nc >= n || seen[nr][nc]) continue;\n                pq.add(new int[]{Math.max(t, g[nr][nc]), nr, nc});\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(swimInWater(new int[][]{{0, 2}, {1, 3}}));\n        System.out.println(swimInWater(new int[][]{{0, 1, 2, 3, 4}, {24, 23, 22, 21, 5}, {12, 13, 14, 15, 16}, {11, 17, 18, 19, 20}, {10, 9, 8, 7, 6}}));\n    }\n}"
        }
      ]
    }
  ]
};
