FLOWS["dsa-graphs/connected-components"] = {
  "title": "Number of Connected Components",
  "nodes": [
    {
      "id": "start",
      "label": "n singletons",
      "sub": "",
      "icon": "🔵",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "edge",
      "label": "next edge",
      "sub": "",
      "icon": "🔗",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "union",
      "label": "union if different",
      "sub": "",
      "icon": "🤝",
      "x": 150,
      "y": 390,
      "w": 202
    },
    {
      "id": "ans",
      "label": "components",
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
          "to": "edge",
          "label": "5 components",
          "note": "{0} {1} {2} {3} {4}.",
          "vars": {
            "comps": 5
          },
          "code": "public class Main {\n    static int[] parent, rank;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n    static boolean union(int a, int b) {\n        a = find(a); b = find(b);\n        if (a == b) return false;\n        if (rank[a] < rank[b]) { int t = a; a = b; b = t; }\n        parent[b] = a;\n        if (rank[a] == rank[b]) rank[a]++;\n        return true;\n    }\n\n    static int countComponents(int n, int[][] edges) {\n        parent = new int[n]; rank = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        int comps = n;\n        for (int[] e : edges) if (union(e[0], e[1])) comps--;\n        return comps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {3, 4}}));\n        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {3, 4}}));\n    }\n}"
        },
        {
          "from": "edge",
          "to": "union",
          "label": "0-1, 1-2",
          "note": "Two merges.",
          "kind": "ok",
          "vars": {
            "comps": 3
          },
          "code": "public class Main {\n    static int[] parent, rank;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n    static boolean union(int a, int b) {\n        a = find(a); b = find(b);\n        if (a == b) return false;\n        if (rank[a] < rank[b]) { int t = a; a = b; b = t; }\n        parent[b] = a;\n        if (rank[a] == rank[b]) rank[a]++;\n        return true;\n    }\n\n    static int countComponents(int n, int[][] edges) {\n        parent = new int[n]; rank = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        int comps = n;\n        for (int[] e : edges) if (union(e[0], e[1])) comps--;\n        return comps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {3, 4}}));\n        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {3, 4}}));\n    }\n}"
        },
        {
          "from": "edge",
          "to": "union",
          "label": "3-4",
          "note": "One more.",
          "kind": "ok",
          "vars": {
            "comps": 2
          },
          "code": "public class Main {\n    static int[] parent, rank;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n    static boolean union(int a, int b) {\n        a = find(a); b = find(b);\n        if (a == b) return false;\n        if (rank[a] < rank[b]) { int t = a; a = b; b = t; }\n        parent[b] = a;\n        if (rank[a] == rank[b]) rank[a]++;\n        return true;\n    }\n\n    static int countComponents(int n, int[][] edges) {\n        parent = new int[n]; rank = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        int comps = n;\n        for (int[] e : edges) if (union(e[0], e[1])) comps--;\n        return comps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {3, 4}}));\n        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {3, 4}}));\n    }\n}"
        },
        {
          "from": "union",
          "to": "ans",
          "label": "2",
          "note": "{0,1,2} and {3,4}.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] parent, rank;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n    static boolean union(int a, int b) {\n        a = find(a); b = find(b);\n        if (a == b) return false;\n        if (rank[a] < rank[b]) { int t = a; a = b; b = t; }\n        parent[b] = a;\n        if (rank[a] == rank[b]) rank[a]++;\n        return true;\n    }\n\n    static int countComponents(int n, int[][] edges) {\n        parent = new int[n]; rank = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        int comps = n;\n        for (int[] e : edges) if (union(e[0], e[1])) comps--;\n        return comps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {3, 4}}));\n        System.out.println(countComponents(5, new int[][]{{0, 1}, {1, 2}, {2, 3}, {3, 4}}));\n    }\n}"
        }
      ]
    }
  ]
};
