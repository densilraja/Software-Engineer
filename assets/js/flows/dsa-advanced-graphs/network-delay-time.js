FLOWS["dsa-advanced-graphs/network-delay-time"] = {
  "title": "Network Delay Time",
  "nodes": [
    {
      "id": "src",
      "label": "source k = 2",
      "sub": "",
      "icon": "📡",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "pq",
      "label": "min-heap",
      "sub": "",
      "icon": "⛰️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "dist",
      "label": "dist[]",
      "sub": "",
      "icon": "📏",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "max dist",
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
          "from": "src",
          "to": "pq",
          "label": "pop node 2",
          "note": "Edges to 1 and 3 cost 1.",
          "vars": {
            "dist": "[∞,1,0,1,∞]"
          },
          "code": "public class Main {\n    static int networkDelayTime(int[][] times, int n, int k) {\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());\n        for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});\n        int[] dist = new int[n + 1];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[k] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);\n        pq.add(new int[]{0, k});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            if (top[0] > dist[top[1]]) continue;\n            for (int[] e : adj.get(top[1]))\n                if (top[0] + e[1] < dist[e[0]]) { dist[e[0]] = top[0] + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        int ans = 0;\n        for (int i = 1; i <= n; i++) {\n            if (dist[i] == Integer.MAX_VALUE) return -1;\n            ans = Math.max(ans, dist[i]);\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(networkDelayTime(new int[][]{{2, 1, 1}, {2, 3, 1}, {3, 4, 1}}, 4, 2));\n        System.out.println(networkDelayTime(new int[][]{{1, 2, 1}}, 2, 2));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "dist",
          "label": "pop node 1",
          "note": "No outgoing edges.",
          "vars": {
            "popped": 1
          },
          "code": "public class Main {\n    static int networkDelayTime(int[][] times, int n, int k) {\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());\n        for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});\n        int[] dist = new int[n + 1];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[k] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);\n        pq.add(new int[]{0, k});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            if (top[0] > dist[top[1]]) continue;\n            for (int[] e : adj.get(top[1]))\n                if (top[0] + e[1] < dist[e[0]]) { dist[e[0]] = top[0] + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        int ans = 0;\n        for (int i = 1; i <= n; i++) {\n            if (dist[i] == Integer.MAX_VALUE) return -1;\n            ans = Math.max(ans, dist[i]);\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(networkDelayTime(new int[][]{{2, 1, 1}, {2, 3, 1}, {3, 4, 1}}, 4, 2));\n        System.out.println(networkDelayTime(new int[][]{{1, 2, 1}}, 2, 2));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "dist",
          "label": "pop node 3",
          "note": "3 → 4 costs 1: dist[4] = 2.",
          "kind": "ok",
          "vars": {
            "dist": "[∞,1,0,1,2]"
          },
          "code": "public class Main {\n    static int networkDelayTime(int[][] times, int n, int k) {\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());\n        for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});\n        int[] dist = new int[n + 1];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[k] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);\n        pq.add(new int[]{0, k});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            if (top[0] > dist[top[1]]) continue;\n            for (int[] e : adj.get(top[1]))\n                if (top[0] + e[1] < dist[e[0]]) { dist[e[0]] = top[0] + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        int ans = 0;\n        for (int i = 1; i <= n; i++) {\n            if (dist[i] == Integer.MAX_VALUE) return -1;\n            ans = Math.max(ans, dist[i]);\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(networkDelayTime(new int[][]{{2, 1, 1}, {2, 3, 1}, {3, 4, 1}}, 4, 2));\n        System.out.println(networkDelayTime(new int[][]{{1, 2, 1}}, 2, 2));\n    }\n}"
        },
        {
          "from": "dist",
          "to": "ans",
          "label": "max = 2",
          "note": "Node 4 gets it last.",
          "kind": "ok",
          "code": "public class Main {\n    static int networkDelayTime(int[][] times, int n, int k) {\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());\n        for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});\n        int[] dist = new int[n + 1];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[k] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);\n        pq.add(new int[]{0, k});\n        while (!pq.isEmpty()) {\n            int[] top = pq.poll();\n            if (top[0] > dist[top[1]]) continue;\n            for (int[] e : adj.get(top[1]))\n                if (top[0] + e[1] < dist[e[0]]) { dist[e[0]] = top[0] + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }\n        }\n        int ans = 0;\n        for (int i = 1; i <= n; i++) {\n            if (dist[i] == Integer.MAX_VALUE) return -1;\n            ans = Math.max(ans, dist[i]);\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(networkDelayTime(new int[][]{{2, 1, 1}, {2, 3, 1}, {3, 4, 1}}, 4, 2));\n        System.out.println(networkDelayTime(new int[][]{{1, 2, 1}}, 2, 2));\n    }\n}"
        }
      ]
    }
  ]
};
