FLOWS["dsa-graphs/shortest-path-binary-matrix"] = {
  "title": "Shortest Path in Binary Matrix",
  "nodes": [
    {
      "id": "start",
      "label": "(0,0)",
      "sub": "start",
      "icon": "🛵",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "q",
      "label": "BFS queue",
      "sub": "one level = one step",
      "icon": "🚶",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "end",
      "label": "(2,2)",
      "sub": "exit",
      "icon": "🏁",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "Answer",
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
          "from": "start",
          "to": "q",
          "label": "level 1: (0,0)",
          "note": "[[0,0,0],[1,1,0],[1,1,0]]: start counts as 1 cell.",
          "vars": {
            "steps": 1,
            "queue": "(0,0)"
          },
          "code": "public class Main {\n    static int shortestPathBinaryMatrix(int[][] grid) {\n        int n = grid.length;\n        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;\n        int[][] dirs = {{-1,-1},{-1,0},{-1,1},{0,-1},{0,1},{1,-1},{1,0},{1,1}};\n        Deque<int[]> q = new ArrayDeque<>();\n        q.offer(new int[]{0, 0});\n        grid[0][0] = 1;                                   // mark visited\n        int steps = 1;\n        while (!q.isEmpty()) {\n            for (int size = q.size(); size > 0; size--) {\n                int[] cell = q.poll();\n                if (cell[0] == n - 1 && cell[1] == n - 1) return steps;\n                for (int[] d : dirs) {\n                    int r = cell[0] + d[0], c = cell[1] + d[1];\n                    if (r >= 0 && c >= 0 && r < n && c < n && grid[r][c] == 0) {\n                        grid[r][c] = 1;\n                        q.offer(new int[]{r, c});\n                    }\n                }\n            }\n            steps++;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 1}, {1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{1, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n    }\n}"
        },
        {
          "at": "q",
          "label": "level 2: (0,1)",
          "note": "Only (0,1) is open around the start.",
          "kind": "ok",
          "vars": {
            "steps": 2,
            "queue": "(0,1)"
          },
          "code": "public class Main {\n    static int shortestPathBinaryMatrix(int[][] grid) {\n        int n = grid.length;\n        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;\n        int[][] dirs = {{-1,-1},{-1,0},{-1,1},{0,-1},{0,1},{1,-1},{1,0},{1,1}};\n        Deque<int[]> q = new ArrayDeque<>();\n        q.offer(new int[]{0, 0});\n        grid[0][0] = 1;                                   // mark visited\n        int steps = 1;\n        while (!q.isEmpty()) {\n            for (int size = q.size(); size > 0; size--) {\n                int[] cell = q.poll();\n                if (cell[0] == n - 1 && cell[1] == n - 1) return steps;\n                for (int[] d : dirs) {\n                    int r = cell[0] + d[0], c = cell[1] + d[1];\n                    if (r >= 0 && c >= 0 && r < n && c < n && grid[r][c] == 0) {\n                        grid[r][c] = 1;\n                        q.offer(new int[]{r, c});\n                    }\n                }\n            }\n            steps++;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 1}, {1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{1, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n    }\n}"
        },
        {
          "at": "q",
          "label": "level 3: (0,2), (1,2)",
          "note": "Both reached diagonally or sideways from (0,1).",
          "kind": "ok",
          "vars": {
            "steps": 3,
            "queue": "(0,2) (1,2)"
          },
          "code": "public class Main {\n    static int shortestPathBinaryMatrix(int[][] grid) {\n        int n = grid.length;\n        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;\n        int[][] dirs = {{-1,-1},{-1,0},{-1,1},{0,-1},{0,1},{1,-1},{1,0},{1,1}};\n        Deque<int[]> q = new ArrayDeque<>();\n        q.offer(new int[]{0, 0});\n        grid[0][0] = 1;                                   // mark visited\n        int steps = 1;\n        while (!q.isEmpty()) {\n            for (int size = q.size(); size > 0; size--) {\n                int[] cell = q.poll();\n                if (cell[0] == n - 1 && cell[1] == n - 1) return steps;\n                for (int[] d : dirs) {\n                    int r = cell[0] + d[0], c = cell[1] + d[1];\n                    if (r >= 0 && c >= 0 && r < n && c < n && grid[r][c] == 0) {\n                        grid[r][c] = 1;\n                        q.offer(new int[]{r, c});\n                    }\n                }\n            }\n            steps++;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 1}, {1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{1, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n    }\n}"
        },
        {
          "from": "q",
          "to": "end",
          "label": "level 4: (2,2)",
          "note": "(1,2) steps down to the exit.",
          "kind": "ok",
          "vars": {
            "steps": 4
          },
          "code": "public class Main {\n    static int shortestPathBinaryMatrix(int[][] grid) {\n        int n = grid.length;\n        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;\n        int[][] dirs = {{-1,-1},{-1,0},{-1,1},{0,-1},{0,1},{1,-1},{1,0},{1,1}};\n        Deque<int[]> q = new ArrayDeque<>();\n        q.offer(new int[]{0, 0});\n        grid[0][0] = 1;                                   // mark visited\n        int steps = 1;\n        while (!q.isEmpty()) {\n            for (int size = q.size(); size > 0; size--) {\n                int[] cell = q.poll();\n                if (cell[0] == n - 1 && cell[1] == n - 1) return steps;\n                for (int[] d : dirs) {\n                    int r = cell[0] + d[0], c = cell[1] + d[1];\n                    if (r >= 0 && c >= 0 && r < n && c < n && grid[r][c] == 0) {\n                        grid[r][c] = 1;\n                        q.offer(new int[]{r, c});\n                    }\n                }\n            }\n            steps++;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 1}, {1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{1, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n    }\n}"
        },
        {
          "from": "end",
          "to": "ans",
          "label": "4",
          "note": "The first time BFS reaches the exit is the shortest path.",
          "kind": "ok",
          "code": "public class Main {\n    static int shortestPathBinaryMatrix(int[][] grid) {\n        int n = grid.length;\n        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;\n        int[][] dirs = {{-1,-1},{-1,0},{-1,1},{0,-1},{0,1},{1,-1},{1,0},{1,1}};\n        Deque<int[]> q = new ArrayDeque<>();\n        q.offer(new int[]{0, 0});\n        grid[0][0] = 1;                                   // mark visited\n        int steps = 1;\n        while (!q.isEmpty()) {\n            for (int size = q.size(); size > 0; size--) {\n                int[] cell = q.poll();\n                if (cell[0] == n - 1 && cell[1] == n - 1) return steps;\n                for (int[] d : dirs) {\n                    int r = cell[0] + d[0], c = cell[1] + d[1];\n                    if (r >= 0 && c >= 0 && r < n && c < n && grid[r][c] == 0) {\n                        grid[r][c] = 1;\n                        q.offer(new int[]{r, c});\n                    }\n                }\n            }\n            steps++;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 1}, {1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{0, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n        System.out.println(shortestPathBinaryMatrix(new int[][]{{1, 0, 0}, {1, 1, 0}, {1, 1, 0}}));\n    }\n}"
        }
      ]
    }
  ]
};
