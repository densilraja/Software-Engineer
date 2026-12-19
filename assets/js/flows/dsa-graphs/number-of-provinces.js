FLOWS["dsa-graphs/number-of-provinces"] = {
  "title": "Number of Provinces",
  "nodes": [
    {
      "id": "c0",
      "label": "city 0",
      "sub": "",
      "icon": "🏙️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "c1",
      "label": "city 1",
      "sub": "",
      "icon": "🏙️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "c2",
      "label": "city 2",
      "sub": "",
      "icon": "🏙️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "Provinces",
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
          "at": "c0",
          "label": "new DFS from 0",
          "note": "[[1,1,0],[1,1,0],[0,0,1]]: city 0 is unvisited, so a province starts.",
          "vars": {
            "provinces": 1
          },
          "code": "public class Main {\n    static int findCircleNum(int[][] isConnected) {\n        int n = isConnected.length, provinces = 0;\n        boolean[] seen = new boolean[n];\n        for (int i = 0; i < n; i++) {\n            if (seen[i]) continue;\n            provinces++;\n            dfs(isConnected, i, seen);\n        }\n        return provinces;\n    }\n\n    static void dfs(int[][] g, int city, boolean[] seen) {\n        seen[city] = true;\n        for (int next = 0; next < g.length; next++)\n            if (g[city][next] == 1 && !seen[next]) dfs(g, next, seen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findCircleNum(new int[][]{{1, 1, 0}, {1, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0, 1}, {0, 1, 1, 0}, {0, 1, 1, 1}, {1, 0, 1, 1}}));\n    }\n}"
        },
        {
          "from": "c0",
          "to": "c1",
          "label": "0 - 1 connected",
          "note": "DFS marks city 1 in the same province.",
          "kind": "ok",
          "vars": {
            "seen": "0, 1"
          },
          "code": "public class Main {\n    static int findCircleNum(int[][] isConnected) {\n        int n = isConnected.length, provinces = 0;\n        boolean[] seen = new boolean[n];\n        for (int i = 0; i < n; i++) {\n            if (seen[i]) continue;\n            provinces++;\n            dfs(isConnected, i, seen);\n        }\n        return provinces;\n    }\n\n    static void dfs(int[][] g, int city, boolean[] seen) {\n        seen[city] = true;\n        for (int next = 0; next < g.length; next++)\n            if (g[city][next] == 1 && !seen[next]) dfs(g, next, seen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findCircleNum(new int[][]{{1, 1, 0}, {1, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0, 1}, {0, 1, 1, 0}, {0, 1, 1, 1}, {1, 0, 1, 1}}));\n    }\n}"
        },
        {
          "at": "c1",
          "label": "skip 1",
          "note": "City 1 is already seen, so no new province.",
          "kind": "warn",
          "code": "public class Main {\n    static int findCircleNum(int[][] isConnected) {\n        int n = isConnected.length, provinces = 0;\n        boolean[] seen = new boolean[n];\n        for (int i = 0; i < n; i++) {\n            if (seen[i]) continue;\n            provinces++;\n            dfs(isConnected, i, seen);\n        }\n        return provinces;\n    }\n\n    static void dfs(int[][] g, int city, boolean[] seen) {\n        seen[city] = true;\n        for (int next = 0; next < g.length; next++)\n            if (g[city][next] == 1 && !seen[next]) dfs(g, next, seen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findCircleNum(new int[][]{{1, 1, 0}, {1, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0, 1}, {0, 1, 1, 0}, {0, 1, 1, 1}, {1, 0, 1, 1}}));\n    }\n}"
        },
        {
          "at": "c2",
          "label": "new DFS from 2",
          "note": "City 2 has no links to 0 or 1.",
          "kind": "ok",
          "vars": {
            "provinces": 2,
            "seen": "0, 1, 2"
          },
          "code": "public class Main {\n    static int findCircleNum(int[][] isConnected) {\n        int n = isConnected.length, provinces = 0;\n        boolean[] seen = new boolean[n];\n        for (int i = 0; i < n; i++) {\n            if (seen[i]) continue;\n            provinces++;\n            dfs(isConnected, i, seen);\n        }\n        return provinces;\n    }\n\n    static void dfs(int[][] g, int city, boolean[] seen) {\n        seen[city] = true;\n        for (int next = 0; next < g.length; next++)\n            if (g[city][next] == 1 && !seen[next]) dfs(g, next, seen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findCircleNum(new int[][]{{1, 1, 0}, {1, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0, 1}, {0, 1, 1, 0}, {0, 1, 1, 1}, {1, 0, 1, 1}}));\n    }\n}"
        },
        {
          "from": "c2",
          "to": "ans",
          "label": "2",
          "note": "Two DFS starts means two provinces.",
          "kind": "ok",
          "code": "public class Main {\n    static int findCircleNum(int[][] isConnected) {\n        int n = isConnected.length, provinces = 0;\n        boolean[] seen = new boolean[n];\n        for (int i = 0; i < n; i++) {\n            if (seen[i]) continue;\n            provinces++;\n            dfs(isConnected, i, seen);\n        }\n        return provinces;\n    }\n\n    static void dfs(int[][] g, int city, boolean[] seen) {\n        seen[city] = true;\n        for (int next = 0; next < g.length; next++)\n            if (g[city][next] == 1 && !seen[next]) dfs(g, next, seen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findCircleNum(new int[][]{{1, 1, 0}, {1, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}}));\n        System.out.println(findCircleNum(new int[][]{{1, 0, 0, 1}, {0, 1, 1, 0}, {0, 1, 1, 1}, {1, 0, 1, 1}}));\n    }\n}"
        }
      ]
    }
  ]
};
