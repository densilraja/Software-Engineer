FLOWS["dsa-intervals/min-interval-each-query"] = {
  "title": "Minimum Interval to Include Each Query",
  "nodes": [
    {
      "id": "q",
      "label": "next query (sorted)",
      "sub": "",
      "icon": "❓",
      "x": 150,
      "y": 130,
      "w": 211
    },
    {
      "id": "push",
      "label": "push started intervals",
      "sub": "(size, end)",
      "icon": "➕",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "pop",
      "label": "pop ended ones",
      "sub": "end < q",
      "icon": "🗑️",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "ans",
      "label": "top size",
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
          "from": "q",
          "to": "push",
          "label": "q 2",
          "note": "Push [1,4] (4) and [2,4] (3).",
          "vars": {
            "q": 2,
            "heap": "{3,4}",
            "ans": 3
          },
          "code": "public class Main {\n    static int[] minInterval(int[][] iv, int[] queries) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        Integer[] order = new Integer[queries.length];\n        for (int i = 0; i < order.length; i++) order[i] = i;\n        Arrays.sort(order, (a, b) -> Integer.compare(queries[a], queries[b]));\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);  // [size, end]\n        int[] ans = new int[queries.length];\n        int i = 0;\n        for (int qi : order) {\n            int q = queries[qi];\n            while (i < iv.length && iv[i][0] <= q) { pq.add(new int[]{iv[i][1] - iv[i][0] + 1, iv[i][1]}); i++; }\n            while (!pq.isEmpty() && pq.peek()[1] < q) pq.poll();\n            ans[qi] = pq.isEmpty() ? -1 : pq.peek()[0];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(minInterval(new int[][]{{1, 4}, {2, 4}, {3, 6}, {4, 4}}, new int[]{2, 3, 4, 5})));\n        System.out.println(Arrays.toString(minInterval(new int[][]{{2, 3}, {2, 5}, {1, 8}, {20, 25}}, new int[]{2, 19, 5, 22})));\n    }\n}"
        },
        {
          "from": "q",
          "to": "push",
          "label": "q 3",
          "note": "Push [3,6] (4). Top is still size 3.",
          "kind": "ok",
          "vars": {
            "q": 3,
            "heap": "{3,4,4}",
            "ans": 3
          },
          "code": "public class Main {\n    static int[] minInterval(int[][] iv, int[] queries) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        Integer[] order = new Integer[queries.length];\n        for (int i = 0; i < order.length; i++) order[i] = i;\n        Arrays.sort(order, (a, b) -> Integer.compare(queries[a], queries[b]));\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);  // [size, end]\n        int[] ans = new int[queries.length];\n        int i = 0;\n        for (int qi : order) {\n            int q = queries[qi];\n            while (i < iv.length && iv[i][0] <= q) { pq.add(new int[]{iv[i][1] - iv[i][0] + 1, iv[i][1]}); i++; }\n            while (!pq.isEmpty() && pq.peek()[1] < q) pq.poll();\n            ans[qi] = pq.isEmpty() ? -1 : pq.peek()[0];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(minInterval(new int[][]{{1, 4}, {2, 4}, {3, 6}, {4, 4}}, new int[]{2, 3, 4, 5})));\n        System.out.println(Arrays.toString(minInterval(new int[][]{{2, 3}, {2, 5}, {1, 8}, {20, 25}}, new int[]{2, 19, 5, 22})));\n    }\n}"
        },
        {
          "from": "q",
          "to": "push",
          "label": "q 4",
          "note": "Push [4,4] (1).",
          "kind": "ok",
          "vars": {
            "q": 4,
            "heap": "{1,3,4,4}",
            "ans": 1
          },
          "code": "public class Main {\n    static int[] minInterval(int[][] iv, int[] queries) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        Integer[] order = new Integer[queries.length];\n        for (int i = 0; i < order.length; i++) order[i] = i;\n        Arrays.sort(order, (a, b) -> Integer.compare(queries[a], queries[b]));\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);  // [size, end]\n        int[] ans = new int[queries.length];\n        int i = 0;\n        for (int qi : order) {\n            int q = queries[qi];\n            while (i < iv.length && iv[i][0] <= q) { pq.add(new int[]{iv[i][1] - iv[i][0] + 1, iv[i][1]}); i++; }\n            while (!pq.isEmpty() && pq.peek()[1] < q) pq.poll();\n            ans[qi] = pq.isEmpty() ? -1 : pq.peek()[0];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(minInterval(new int[][]{{1, 4}, {2, 4}, {3, 6}, {4, 4}}, new int[]{2, 3, 4, 5})));\n        System.out.println(Arrays.toString(minInterval(new int[][]{{2, 3}, {2, 5}, {1, 8}, {20, 25}}, new int[]{2, 19, 5, 22})));\n    }\n}"
        },
        {
          "from": "q",
          "to": "pop",
          "label": "q 5",
          "note": "Pop [4,4], [2,4], [1,4] (they end before 5).",
          "kind": "warn",
          "vars": {
            "q": 5,
            "heap": "{4}",
            "ans": 4
          },
          "code": "public class Main {\n    static int[] minInterval(int[][] iv, int[] queries) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        Integer[] order = new Integer[queries.length];\n        for (int i = 0; i < order.length; i++) order[i] = i;\n        Arrays.sort(order, (a, b) -> Integer.compare(queries[a], queries[b]));\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);  // [size, end]\n        int[] ans = new int[queries.length];\n        int i = 0;\n        for (int qi : order) {\n            int q = queries[qi];\n            while (i < iv.length && iv[i][0] <= q) { pq.add(new int[]{iv[i][1] - iv[i][0] + 1, iv[i][1]}); i++; }\n            while (!pq.isEmpty() && pq.peek()[1] < q) pq.poll();\n            ans[qi] = pq.isEmpty() ? -1 : pq.peek()[0];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(minInterval(new int[][]{{1, 4}, {2, 4}, {3, 6}, {4, 4}}, new int[]{2, 3, 4, 5})));\n        System.out.println(Arrays.toString(minInterval(new int[][]{{2, 3}, {2, 5}, {1, 8}, {20, 25}}, new int[]{2, 19, 5, 22})));\n    }\n}"
        },
        {
          "from": "pop",
          "to": "ans",
          "label": "[3,3,1,4]",
          "note": "Answers back in query order.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] minInterval(int[][] iv, int[] queries) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        Integer[] order = new Integer[queries.length];\n        for (int i = 0; i < order.length; i++) order[i] = i;\n        Arrays.sort(order, (a, b) -> Integer.compare(queries[a], queries[b]));\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);  // [size, end]\n        int[] ans = new int[queries.length];\n        int i = 0;\n        for (int qi : order) {\n            int q = queries[qi];\n            while (i < iv.length && iv[i][0] <= q) { pq.add(new int[]{iv[i][1] - iv[i][0] + 1, iv[i][1]}); i++; }\n            while (!pq.isEmpty() && pq.peek()[1] < q) pq.poll();\n            ans[qi] = pq.isEmpty() ? -1 : pq.peek()[0];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(minInterval(new int[][]{{1, 4}, {2, 4}, {3, 6}, {4, 4}}, new int[]{2, 3, 4, 5})));\n        System.out.println(Arrays.toString(minInterval(new int[][]{{2, 3}, {2, 5}, {1, 8}, {20, 25}}, new int[]{2, 19, 5, 22})));\n    }\n}"
        }
      ]
    }
  ]
};
