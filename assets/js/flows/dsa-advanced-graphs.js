FLOWS["dsa-advanced-graphs"] = {
  "title": "Dijkstra from node 0",
  "nodes": [
    {
      "id": "pq",
      "label": "min-heap",
      "sub": "(dist, node)",
      "icon": "⛰️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "n0",
      "label": "0",
      "sub": "dist 0",
      "icon": "🏠",
      "x": 500,
      "y": 130,
      "w": 140
    },
    {
      "id": "n2",
      "label": "2",
      "sub": "dist 1",
      "icon": "📍",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "n1",
      "label": "1",
      "sub": "dist 3",
      "icon": "📍",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "n3",
      "label": "3",
      "sub": "dist 4",
      "icon": "📍",
      "x": 500,
      "y": 390,
      "w": 140
    },
    {
      "id": "n4",
      "label": "4",
      "sub": "dist 7",
      "icon": "🏁",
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
          "from": "pq",
          "to": "n0",
          "label": "pop (0, 0)",
          "note": "Relax 0 → 1 (4) and 0 → 2 (1).",
          "vars": {
            "dist": "[0,4,1,∞,∞]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        int[][] edges = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}, {3, 4, 3}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));\n        pq.add(new int[]{0, 0});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            int d = top[0], u = top[1];\n            if (d > dist[u]) continue;                      // stale entry\n            for (int[] e : adj.get(u))\n                if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        System.out.println(\"shortest from 0: \" + Arrays.toString(dist));\n    }\n}"
        },
        {
          "from": "n0",
          "to": "n2",
          "label": "pop (1, 2)",
          "note": "2 → 1 costs 1 + 2 = 3 < 4: improve. 2 → 3 = 6.",
          "kind": "ok",
          "vars": {
            "dist": "[0,3,1,6,∞]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        int[][] edges = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}, {3, 4, 3}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));\n        pq.add(new int[]{0, 0});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            int d = top[0], u = top[1];\n            if (d > dist[u]) continue;                      // stale entry\n            for (int[] e : adj.get(u))\n                if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        System.out.println(\"shortest from 0: \" + Arrays.toString(dist));\n    }\n}"
        },
        {
          "from": "n2",
          "to": "n1",
          "label": "pop (3, 1)",
          "note": "1 → 3 = 4 < 6: improve.",
          "kind": "ok",
          "vars": {
            "dist": "[0,3,1,4,∞]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        int[][] edges = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}, {3, 4, 3}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));\n        pq.add(new int[]{0, 0});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            int d = top[0], u = top[1];\n            if (d > dist[u]) continue;                      // stale entry\n            for (int[] e : adj.get(u))\n                if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        System.out.println(\"shortest from 0: \" + Arrays.toString(dist));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "pq",
          "label": "pop (4, 1) stale",
          "note": "dist[1] is already 3: skip.",
          "kind": "warn",
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        int[][] edges = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}, {3, 4, 3}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));\n        pq.add(new int[]{0, 0});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            int d = top[0], u = top[1];\n            if (d > dist[u]) continue;                      // stale entry\n            for (int[] e : adj.get(u))\n                if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        System.out.println(\"shortest from 0: \" + Arrays.toString(dist));\n    }\n}"
        },
        {
          "from": "n1",
          "to": "n3",
          "label": "pop (4, 3)",
          "note": "3 → 4 = 7.",
          "kind": "ok",
          "vars": {
            "dist": "[0,3,1,4,7]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        int[][] edges = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}, {3, 4, 3}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));\n        pq.add(new int[]{0, 0});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            int d = top[0], u = top[1];\n            if (d > dist[u]) continue;                      // stale entry\n            for (int[] e : adj.get(u))\n                if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        System.out.println(\"shortest from 0: \" + Arrays.toString(dist));\n    }\n}"
        },
        {
          "from": "n3",
          "to": "n4",
          "label": "pop (7, 4)",
          "note": "All final.",
          "kind": "ok",
          "code": "public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        int[][] edges = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}, {3, 4, 3}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));\n        pq.add(new int[]{0, 0});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            int d = top[0], u = top[1];\n            if (d > dist[u]) continue;                      // stale entry\n            for (int[] e : adj.get(u))\n                if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        System.out.println(\"shortest from 0: \" + Arrays.toString(dist));\n    }\n}"
        }
      ]
    }
  ]
};
