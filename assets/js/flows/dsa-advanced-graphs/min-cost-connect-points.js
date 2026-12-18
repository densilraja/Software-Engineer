FLOWS["dsa-advanced-graphs/min-cost-connect-points"] = {
  "title": "Min Cost to Connect All Points",
  "nodes": [
    {
      "id": "tree",
      "label": "tree so far",
      "sub": "",
      "icon": "🌲",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "min",
      "label": "minDist to tree",
      "sub": "",
      "icon": "📏",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "pick",
      "label": "add closest point",
      "sub": "",
      "icon": "➕",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ans",
      "label": "total cost",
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
          "from": "tree",
          "to": "min",
          "label": "add (0,0)",
          "note": "minDist: (2,2) 4, (3,10) 13, (5,2) 7, (7,0) 7.",
          "vars": {
            "total": 0
          },
          "code": "public class Main {\n    static int minCostConnectPoints(int[][] p) {\n        int n = p.length, total = 0;\n        int[] minDist = new int[n];\n        boolean[] in = new boolean[n];\n        Arrays.fill(minDist, Integer.MAX_VALUE);\n        minDist[0] = 0;\n        for (int added = 0; added < n; added++) {\n            int u = -1;\n            for (int i = 0; i < n; i++) if (!in[i] && (u == -1 || minDist[i] < minDist[u])) u = i;\n            in[u] = true;\n            total += minDist[u];\n            for (int v = 0; v < n; v++) if (!in[v]) {\n                int d = Math.abs(p[u][0] - p[v][0]) + Math.abs(p[u][1] - p[v][1]);\n                minDist[v] = Math.min(minDist[v], d);\n            }\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minCostConnectPoints(new int[][]{{0, 0}, {2, 2}, {3, 10}, {5, 2}, {7, 0}}));\n        System.out.println(minCostConnectPoints(new int[][]{{3, 12}, {-2, 5}, {-4, 1}}));\n    }\n}"
        },
        {
          "from": "min",
          "to": "pick",
          "label": "add (2,2) +4",
          "note": "(5,2) now 3 away.",
          "kind": "ok",
          "vars": {
            "total": 4
          },
          "code": "public class Main {\n    static int minCostConnectPoints(int[][] p) {\n        int n = p.length, total = 0;\n        int[] minDist = new int[n];\n        boolean[] in = new boolean[n];\n        Arrays.fill(minDist, Integer.MAX_VALUE);\n        minDist[0] = 0;\n        for (int added = 0; added < n; added++) {\n            int u = -1;\n            for (int i = 0; i < n; i++) if (!in[i] && (u == -1 || minDist[i] < minDist[u])) u = i;\n            in[u] = true;\n            total += minDist[u];\n            for (int v = 0; v < n; v++) if (!in[v]) {\n                int d = Math.abs(p[u][0] - p[v][0]) + Math.abs(p[u][1] - p[v][1]);\n                minDist[v] = Math.min(minDist[v], d);\n            }\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minCostConnectPoints(new int[][]{{0, 0}, {2, 2}, {3, 10}, {5, 2}, {7, 0}}));\n        System.out.println(minCostConnectPoints(new int[][]{{3, 12}, {-2, 5}, {-4, 1}}));\n    }\n}"
        },
        {
          "from": "min",
          "to": "pick",
          "label": "add (5,2) +3",
          "note": "(7,0) now 4 away.",
          "kind": "ok",
          "vars": {
            "total": 7
          },
          "code": "public class Main {\n    static int minCostConnectPoints(int[][] p) {\n        int n = p.length, total = 0;\n        int[] minDist = new int[n];\n        boolean[] in = new boolean[n];\n        Arrays.fill(minDist, Integer.MAX_VALUE);\n        minDist[0] = 0;\n        for (int added = 0; added < n; added++) {\n            int u = -1;\n            for (int i = 0; i < n; i++) if (!in[i] && (u == -1 || minDist[i] < minDist[u])) u = i;\n            in[u] = true;\n            total += minDist[u];\n            for (int v = 0; v < n; v++) if (!in[v]) {\n                int d = Math.abs(p[u][0] - p[v][0]) + Math.abs(p[u][1] - p[v][1]);\n                minDist[v] = Math.min(minDist[v], d);\n            }\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minCostConnectPoints(new int[][]{{0, 0}, {2, 2}, {3, 10}, {5, 2}, {7, 0}}));\n        System.out.println(minCostConnectPoints(new int[][]{{3, 12}, {-2, 5}, {-4, 1}}));\n    }\n}"
        },
        {
          "from": "min",
          "to": "pick",
          "label": "add (7,0) +4",
          "note": "4 away from (5,2).",
          "kind": "ok",
          "vars": {
            "total": 11
          },
          "code": "public class Main {\n    static int minCostConnectPoints(int[][] p) {\n        int n = p.length, total = 0;\n        int[] minDist = new int[n];\n        boolean[] in = new boolean[n];\n        Arrays.fill(minDist, Integer.MAX_VALUE);\n        minDist[0] = 0;\n        for (int added = 0; added < n; added++) {\n            int u = -1;\n            for (int i = 0; i < n; i++) if (!in[i] && (u == -1 || minDist[i] < minDist[u])) u = i;\n            in[u] = true;\n            total += minDist[u];\n            for (int v = 0; v < n; v++) if (!in[v]) {\n                int d = Math.abs(p[u][0] - p[v][0]) + Math.abs(p[u][1] - p[v][1]);\n                minDist[v] = Math.min(minDist[v], d);\n            }\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minCostConnectPoints(new int[][]{{0, 0}, {2, 2}, {3, 10}, {5, 2}, {7, 0}}));\n        System.out.println(minCostConnectPoints(new int[][]{{3, 12}, {-2, 5}, {-4, 1}}));\n    }\n}"
        },
        {
          "from": "min",
          "to": "pick",
          "label": "add (3,10) +9",
          "note": "Closest to (2,2): 1 + 8 = 9.",
          "kind": "ok",
          "vars": {
            "total": 20
          },
          "code": "public class Main {\n    static int minCostConnectPoints(int[][] p) {\n        int n = p.length, total = 0;\n        int[] minDist = new int[n];\n        boolean[] in = new boolean[n];\n        Arrays.fill(minDist, Integer.MAX_VALUE);\n        minDist[0] = 0;\n        for (int added = 0; added < n; added++) {\n            int u = -1;\n            for (int i = 0; i < n; i++) if (!in[i] && (u == -1 || minDist[i] < minDist[u])) u = i;\n            in[u] = true;\n            total += minDist[u];\n            for (int v = 0; v < n; v++) if (!in[v]) {\n                int d = Math.abs(p[u][0] - p[v][0]) + Math.abs(p[u][1] - p[v][1]);\n                minDist[v] = Math.min(minDist[v], d);\n            }\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minCostConnectPoints(new int[][]{{0, 0}, {2, 2}, {3, 10}, {5, 2}, {7, 0}}));\n        System.out.println(minCostConnectPoints(new int[][]{{3, 12}, {-2, 5}, {-4, 1}}));\n    }\n}"
        },
        {
          "from": "pick",
          "to": "ans",
          "label": "20",
          "note": "All five connected.",
          "kind": "ok",
          "code": "public class Main {\n    static int minCostConnectPoints(int[][] p) {\n        int n = p.length, total = 0;\n        int[] minDist = new int[n];\n        boolean[] in = new boolean[n];\n        Arrays.fill(minDist, Integer.MAX_VALUE);\n        minDist[0] = 0;\n        for (int added = 0; added < n; added++) {\n            int u = -1;\n            for (int i = 0; i < n; i++) if (!in[i] && (u == -1 || minDist[i] < minDist[u])) u = i;\n            in[u] = true;\n            total += minDist[u];\n            for (int v = 0; v < n; v++) if (!in[v]) {\n                int d = Math.abs(p[u][0] - p[v][0]) + Math.abs(p[u][1] - p[v][1]);\n                minDist[v] = Math.min(minDist[v], d);\n            }\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minCostConnectPoints(new int[][]{{0, 0}, {2, 2}, {3, 10}, {5, 2}, {7, 0}}));\n        System.out.println(minCostConnectPoints(new int[][]{{3, 12}, {-2, 5}, {-4, 1}}));\n    }\n}"
        }
      ]
    }
  ]
};
