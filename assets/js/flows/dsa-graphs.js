FLOWS["dsa-graphs"] = {
  "title": "BFS from node 0 spreads level by level",
  "nodes": [
    {
      "id": "q",
      "label": "queue",
      "sub": "",
      "icon": "🚶",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "n0",
      "label": "node 0",
      "sub": "dist 0",
      "icon": "🏠",
      "x": 500,
      "y": 130,
      "w": 140
    },
    {
      "id": "l1",
      "label": "nodes 1, 2",
      "sub": "dist 1",
      "icon": "1️⃣",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "l2",
      "label": "nodes 3, 4",
      "sub": "dist 2",
      "icon": "2️⃣",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "l3",
      "label": "node 5",
      "sub": "dist 3",
      "icon": "3️⃣",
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
          "from": "q",
          "to": "n0",
          "label": "start at 0",
          "note": "dist[0] = 0.",
          "vars": {
            "queue": "[0]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 6;\n        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 4}, {4, 5}};\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, -1);\n        Deque<Integer> q = new ArrayDeque<>(List.of(0));\n        dist[0] = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll();\n            for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }\n        }\n        System.out.println(\"BFS distances from 0: \" + Arrays.toString(dist));\n    }\n}"
        },
        {
          "from": "n0",
          "to": "l1",
          "label": "visit 1, 2",
          "note": "Neighbours of 0.",
          "kind": "ok",
          "vars": {
            "queue": "[1,2]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 6;\n        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 4}, {4, 5}};\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, -1);\n        Deque<Integer> q = new ArrayDeque<>(List.of(0));\n        dist[0] = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll();\n            for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }\n        }\n        System.out.println(\"BFS distances from 0: \" + Arrays.toString(dist));\n    }\n}"
        },
        {
          "from": "l1",
          "to": "l2",
          "label": "visit 3, 4",
          "note": "From 1 and 2.",
          "kind": "ok",
          "vars": {
            "queue": "[3,4]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 6;\n        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 4}, {4, 5}};\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, -1);\n        Deque<Integer> q = new ArrayDeque<>(List.of(0));\n        dist[0] = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll();\n            for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }\n        }\n        System.out.println(\"BFS distances from 0: \" + Arrays.toString(dist));\n    }\n}"
        },
        {
          "from": "l2",
          "to": "l3",
          "label": "visit 5",
          "note": "From 4.",
          "kind": "ok",
          "vars": {
            "queue": "[5]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 6;\n        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 4}, {4, 5}};\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, -1);\n        Deque<Integer> q = new ArrayDeque<>(List.of(0));\n        dist[0] = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll();\n            for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }\n        }\n        System.out.println(\"BFS distances from 0: \" + Arrays.toString(dist));\n    }\n}"
        },
        {
          "from": "l3",
          "to": "q",
          "label": "[0,1,1,2,2,3]",
          "note": "Each node's first visit is its shortest distance.",
          "kind": "ok",
          "vars": {
            "queue": "[]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 6;\n        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 4}, {4, 5}};\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, -1);\n        Deque<Integer> q = new ArrayDeque<>(List.of(0));\n        dist[0] = 0;\n        while (!q.isEmpty()) {\n            int u = q.poll();\n            for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }\n        }\n        System.out.println(\"BFS distances from 0: \" + Arrays.toString(dist));\n    }\n}"
        }
      ]
    }
  ]
};
