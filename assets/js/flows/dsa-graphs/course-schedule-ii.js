FLOWS["dsa-graphs/course-schedule-ii"] = {
  "title": "Course Schedule II",
  "nodes": [
    {
      "id": "deg",
      "label": "in-degrees",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "q",
      "label": "ready queue",
      "sub": "",
      "icon": "🚶",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "ord",
      "label": "order",
      "sub": "",
      "icon": "📋",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "result",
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
          "from": "deg",
          "to": "q",
          "label": "ready: 0",
          "note": "In-degrees [0,1,1,2].",
          "vars": {
            "indeg": "[0,1,1,2]",
            "order": "[]"
          },
          "code": "public class Main {\n    static int[] findOrder(int n, int[][] pre) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);\n        int[] order = new int[n];\n        int k = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); order[k++] = u;\n            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);\n        }\n        return k == n ? order : new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(findOrder(4, new int[][]{{1, 0}, {2, 0}, {3, 1}, {3, 2}})));\n        System.out.println(Arrays.toString(findOrder(2, new int[][]{{1, 0}, {0, 1}})));\n    }\n}"
        },
        {
          "from": "q",
          "to": "ord",
          "label": "take 0",
          "note": "1 and 2 become ready.",
          "kind": "ok",
          "vars": {
            "indeg": "[0,0,0,2]",
            "order": "[0]"
          },
          "code": "public class Main {\n    static int[] findOrder(int n, int[][] pre) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);\n        int[] order = new int[n];\n        int k = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); order[k++] = u;\n            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);\n        }\n        return k == n ? order : new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(findOrder(4, new int[][]{{1, 0}, {2, 0}, {3, 1}, {3, 2}})));\n        System.out.println(Arrays.toString(findOrder(2, new int[][]{{1, 0}, {0, 1}})));\n    }\n}"
        },
        {
          "from": "q",
          "to": "ord",
          "label": "take 1, take 2",
          "note": "3's in-degree drops to 0.",
          "kind": "ok",
          "vars": {
            "indeg": "[0,0,0,0]",
            "order": "[0,1,2]"
          },
          "code": "public class Main {\n    static int[] findOrder(int n, int[][] pre) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);\n        int[] order = new int[n];\n        int k = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); order[k++] = u;\n            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);\n        }\n        return k == n ? order : new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(findOrder(4, new int[][]{{1, 0}, {2, 0}, {3, 1}, {3, 2}})));\n        System.out.println(Arrays.toString(findOrder(2, new int[][]{{1, 0}, {0, 1}})));\n    }\n}"
        },
        {
          "from": "q",
          "to": "ord",
          "label": "take 3",
          "note": "All four taken.",
          "kind": "ok",
          "vars": {
            "order": "[0,1,2,3]"
          },
          "code": "public class Main {\n    static int[] findOrder(int n, int[][] pre) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);\n        int[] order = new int[n];\n        int k = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); order[k++] = u;\n            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);\n        }\n        return k == n ? order : new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(findOrder(4, new int[][]{{1, 0}, {2, 0}, {3, 1}, {3, 2}})));\n        System.out.println(Arrays.toString(findOrder(2, new int[][]{{1, 0}, {0, 1}})));\n    }\n}"
        },
        {
          "from": "ord",
          "to": "ans",
          "label": "[0,1,2,3]",
          "note": "Valid order.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] findOrder(int n, int[][] pre) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);\n        int[] order = new int[n];\n        int k = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); order[k++] = u;\n            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);\n        }\n        return k == n ? order : new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(findOrder(4, new int[][]{{1, 0}, {2, 0}, {3, 1}, {3, 2}})));\n        System.out.println(Arrays.toString(findOrder(2, new int[][]{{1, 0}, {0, 1}})));\n    }\n}"
        }
      ]
    }
  ]
};
