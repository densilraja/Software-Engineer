FLOWS["dsa-graphs/redundant-connection"] = {
  "title": "Redundant Connection",
  "nodes": [
    {
      "id": "edge",
      "label": "next edge",
      "sub": "",
      "icon": "🔗",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "find",
      "label": "find roots",
      "sub": "",
      "icon": "🔍",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "same",
      "label": "same root?",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "redundant edge",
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
          "from": "edge",
          "to": "find",
          "label": "1-2, 2-3, 3-4",
          "note": "All merge: one set {1,2,3,4}.",
          "kind": "ok",
          "vars": {
            "sets": "{1,2,3,4} {5}"
          },
          "code": "public class Main {\n    static int[] parent;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n\n    static int[] findRedundantConnection(int[][] edges) {\n        parent = new int[edges.length + 1];\n        for (int i = 0; i < parent.length; i++) parent[i] = i;\n        for (int[] e : edges) {\n            int a = find(e[0]), b = find(e[1]);\n            if (a == b) return e;\n            parent[a] = b;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(findRedundantConnection(new int[][]{{1, 2}, {1, 3}, {2, 3}})));\n        System.out.println(Arrays.toString(findRedundantConnection(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 4}, {1, 5}})));\n    }\n}"
        },
        {
          "from": "edge",
          "to": "find",
          "label": "1-4",
          "note": "find(1) == find(4).",
          "kind": "err",
          "code": "public class Main {\n    static int[] parent;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n\n    static int[] findRedundantConnection(int[][] edges) {\n        parent = new int[edges.length + 1];\n        for (int i = 0; i < parent.length; i++) parent[i] = i;\n        for (int[] e : edges) {\n            int a = find(e[0]), b = find(e[1]);\n            if (a == b) return e;\n            parent[a] = b;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(findRedundantConnection(new int[][]{{1, 2}, {1, 3}, {2, 3}})));\n        System.out.println(Arrays.toString(findRedundantConnection(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 4}, {1, 5}})));\n    }\n}"
        },
        {
          "from": "same",
          "to": "ans",
          "label": "[1, 4]",
          "note": "This edge closes the cycle.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] parent;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n\n    static int[] findRedundantConnection(int[][] edges) {\n        parent = new int[edges.length + 1];\n        for (int i = 0; i < parent.length; i++) parent[i] = i;\n        for (int[] e : edges) {\n            int a = find(e[0]), b = find(e[1]);\n            if (a == b) return e;\n            parent[a] = b;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(findRedundantConnection(new int[][]{{1, 2}, {1, 3}, {2, 3}})));\n        System.out.println(Arrays.toString(findRedundantConnection(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 4}, {1, 5}})));\n    }\n}"
        }
      ]
    }
  ]
};
