FLOWS["dsa-graphs/course-schedule"] = {
  "title": "Course Schedule",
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
      "label": "queue of in-degree 0",
      "sub": "",
      "icon": "🚶",
      "x": 850,
      "y": 130,
      "w": 220
    },
    {
      "id": "take",
      "label": "take course",
      "sub": "reduce neighbours",
      "icon": "📚",
      "x": 150,
      "y": 390,
      "w": 162.4
    },
    {
      "id": "ans",
      "label": "all taken?",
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
          "label": "course 0 free",
          "note": "4 courses: 0 → 1 → 2 → 3 → 1. In-degrees [0,2,1,1].",
          "vars": {
            "indeg": "[0,2,1,1]",
            "taken": 0
          },
          "code": "public class Main {\n    static boolean canFinish(int n, int[][] pre) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);\n        int taken = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); taken++;\n            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);\n        }\n        return taken == n;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canFinish(2, new int[][]{{1, 0}}) + \" \" + canFinish(2, new int[][]{{1, 0}, {0, 1}}));\n        System.out.println(canFinish(4, new int[][]{{1, 0}, {2, 1}, {3, 2}, {1, 3}}));\n    }\n}"
        },
        {
          "from": "q",
          "to": "take",
          "label": "take 0",
          "note": "Course 1's in-degree drops to 1.",
          "vars": {
            "indeg": "[0,1,1,1]",
            "taken": 1
          },
          "code": "public class Main {\n    static boolean canFinish(int n, int[][] pre) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);\n        int taken = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); taken++;\n            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);\n        }\n        return taken == n;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canFinish(2, new int[][]{{1, 0}}) + \" \" + canFinish(2, new int[][]{{1, 0}, {0, 1}}));\n        System.out.println(canFinish(4, new int[][]{{1, 0}, {2, 1}, {3, 2}, {1, 3}}));\n    }\n}"
        },
        {
          "from": "take",
          "to": "q",
          "label": "queue empty",
          "note": "1, 2, 3 wait on each other in a cycle.",
          "kind": "err",
          "code": "public class Main {\n    static boolean canFinish(int n, int[][] pre) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);\n        int taken = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); taken++;\n            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);\n        }\n        return taken == n;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canFinish(2, new int[][]{{1, 0}}) + \" \" + canFinish(2, new int[][]{{1, 0}, {0, 1}}));\n        System.out.println(canFinish(4, new int[][]{{1, 0}, {2, 1}, {3, 2}, {1, 3}}));\n    }\n}"
        },
        {
          "from": "q",
          "to": "ans",
          "label": "1 of 4 → false",
          "note": "A cycle blocks the rest.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean canFinish(int n, int[][] pre) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] p : pre) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }\n        Deque<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);\n        int taken = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll(); taken++;\n            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);\n        }\n        return taken == n;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canFinish(2, new int[][]{{1, 0}}) + \" \" + canFinish(2, new int[][]{{1, 0}, {0, 1}}));\n        System.out.println(canFinish(4, new int[][]{{1, 0}, {2, 1}, {3, 2}, {1, 3}}));\n    }\n}"
        }
      ]
    }
  ]
};
