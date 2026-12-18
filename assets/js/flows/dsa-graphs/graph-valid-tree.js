FLOWS["dsa-graphs/graph-valid-tree"] = {
  "title": "Graph Valid Tree",
  "nodes": [
    {
      "id": "cnt",
      "label": "edges == n - 1?",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 175
    },
    {
      "id": "uf",
      "label": "Union-Find",
      "sub": "",
      "icon": "🔗",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cyc",
      "label": "same root?",
      "sub": "cycle",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "tree?",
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
          "from": "cnt",
          "to": "uf",
          "label": "4 edges, n = 5",
          "note": "Right count.",
          "kind": "ok",
          "vars": {
            "edges": 4
          },
          "code": "public class Main {\n    static int[] parent;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n\n    static boolean validTree(int n, int[][] edges) {\n        if (edges.length != n - 1) return false;\n        parent = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        for (int[] e : edges) {\n            int a = find(e[0]), b = find(e[1]);\n            if (a == b) return false;               // already connected: cycle\n            parent[a] = b;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(validTree(5, new int[][]{{0, 1}, {0, 2}, {0, 3}, {1, 4}}));\n        System.out.println(validTree(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {1, 3}, {1, 4}}));\n    }\n}"
        },
        {
          "from": "uf",
          "to": "uf",
          "label": "union 0-1, 0-2, 0-3",
          "note": "All different roots.",
          "kind": "ok",
          "vars": {
            "sets": 2
          },
          "code": "public class Main {\n    static int[] parent;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n\n    static boolean validTree(int n, int[][] edges) {\n        if (edges.length != n - 1) return false;\n        parent = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        for (int[] e : edges) {\n            int a = find(e[0]), b = find(e[1]);\n            if (a == b) return false;               // already connected: cycle\n            parent[a] = b;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(validTree(5, new int[][]{{0, 1}, {0, 2}, {0, 3}, {1, 4}}));\n        System.out.println(validTree(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {1, 3}, {1, 4}}));\n    }\n}"
        },
        {
          "from": "uf",
          "to": "cyc",
          "label": "union 1-4",
          "note": "Different roots: merge.",
          "kind": "ok",
          "vars": {
            "sets": 1
          },
          "code": "public class Main {\n    static int[] parent;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n\n    static boolean validTree(int n, int[][] edges) {\n        if (edges.length != n - 1) return false;\n        parent = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        for (int[] e : edges) {\n            int a = find(e[0]), b = find(e[1]);\n            if (a == b) return false;               // already connected: cycle\n            parent[a] = b;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(validTree(5, new int[][]{{0, 1}, {0, 2}, {0, 3}, {1, 4}}));\n        System.out.println(validTree(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {1, 3}, {1, 4}}));\n    }\n}"
        },
        {
          "from": "cyc",
          "to": "ans",
          "label": "true",
          "note": "Second example has 5 edges: false immediately.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] parent;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n\n    static boolean validTree(int n, int[][] edges) {\n        if (edges.length != n - 1) return false;\n        parent = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        for (int[] e : edges) {\n            int a = find(e[0]), b = find(e[1]);\n            if (a == b) return false;               // already connected: cycle\n            parent[a] = b;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(validTree(5, new int[][]{{0, 1}, {0, 2}, {0, 3}, {1, 4}}));\n        System.out.println(validTree(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {1, 3}, {1, 4}}));\n    }\n}"
        }
      ]
    }
  ]
};
