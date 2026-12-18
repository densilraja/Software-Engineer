FLOWS["dsa-heap/k-closest-points"] = {
  "title": "K Closest Points to Origin",
  "nodes": [
    {
      "id": "p",
      "label": "point",
      "sub": "",
      "icon": "📍",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "d",
      "label": "x² + y²",
      "sub": "",
      "icon": "📏",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "heap",
      "label": "max-heap size k",
      "sub": "",
      "icon": "⛰️",
      "x": 150,
      "y": 390,
      "w": 175
    },
    {
      "id": "ans",
      "label": "k closest",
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
          "from": "p",
          "to": "d",
          "label": "(3,3) → 18",
          "note": "k = 2.",
          "vars": {
            "heap": "{18}"
          },
          "code": "public class Main {\n    static int[][] kClosest(int[][] points, int k) {\n        PriorityQueue<int[]> pq = new PriorityQueue<>(\n            (a, b) -> Integer.compare(b[0] * b[0] + b[1] * b[1], a[0] * a[0] + a[1] * a[1]));\n        for (int[] p : points) {\n            pq.offer(p);\n            if (pq.size() > k) pq.poll();\n        }\n        int[][] res = pq.toArray(new int[0][]);\n        Arrays.sort(res, (a, b) -> Integer.compare(a[0] * a[0] + a[1] * a[1], b[0] * b[0] + b[1] * b[1]));\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(kClosest(new int[][]{{1, 3}, {-2, 2}}, 1)));\n        System.out.println(Arrays.deepToString(kClosest(new int[][]{{3, 3}, {5, -1}, {-2, 4}}, 2)));\n    }\n}"
        },
        {
          "from": "p",
          "to": "d",
          "label": "(5,-1) → 26",
          "note": "Heap {26, 18}.",
          "vars": {
            "heap": "{26,18}"
          },
          "code": "public class Main {\n    static int[][] kClosest(int[][] points, int k) {\n        PriorityQueue<int[]> pq = new PriorityQueue<>(\n            (a, b) -> Integer.compare(b[0] * b[0] + b[1] * b[1], a[0] * a[0] + a[1] * a[1]));\n        for (int[] p : points) {\n            pq.offer(p);\n            if (pq.size() > k) pq.poll();\n        }\n        int[][] res = pq.toArray(new int[0][]);\n        Arrays.sort(res, (a, b) -> Integer.compare(a[0] * a[0] + a[1] * a[1], b[0] * b[0] + b[1] * b[1]));\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(kClosest(new int[][]{{1, 3}, {-2, 2}}, 1)));\n        System.out.println(Arrays.deepToString(kClosest(new int[][]{{3, 3}, {5, -1}, {-2, 4}}, 2)));\n    }\n}"
        },
        {
          "from": "p",
          "to": "heap",
          "label": "(-2,4) → 20",
          "note": "Size 3: poll the farthest (26).",
          "kind": "warn",
          "vars": {
            "heap": "{20,18}"
          },
          "code": "public class Main {\n    static int[][] kClosest(int[][] points, int k) {\n        PriorityQueue<int[]> pq = new PriorityQueue<>(\n            (a, b) -> Integer.compare(b[0] * b[0] + b[1] * b[1], a[0] * a[0] + a[1] * a[1]));\n        for (int[] p : points) {\n            pq.offer(p);\n            if (pq.size() > k) pq.poll();\n        }\n        int[][] res = pq.toArray(new int[0][]);\n        Arrays.sort(res, (a, b) -> Integer.compare(a[0] * a[0] + a[1] * a[1], b[0] * b[0] + b[1] * b[1]));\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(kClosest(new int[][]{{1, 3}, {-2, 2}}, 1)));\n        System.out.println(Arrays.deepToString(kClosest(new int[][]{{3, 3}, {5, -1}, {-2, 4}}, 2)));\n    }\n}"
        },
        {
          "from": "heap",
          "to": "ans",
          "label": "[[3,3],[-2,4]]",
          "note": "Two closest.",
          "kind": "ok",
          "code": "public class Main {\n    static int[][] kClosest(int[][] points, int k) {\n        PriorityQueue<int[]> pq = new PriorityQueue<>(\n            (a, b) -> Integer.compare(b[0] * b[0] + b[1] * b[1], a[0] * a[0] + a[1] * a[1]));\n        for (int[] p : points) {\n            pq.offer(p);\n            if (pq.size() > k) pq.poll();\n        }\n        int[][] res = pq.toArray(new int[0][]);\n        Arrays.sort(res, (a, b) -> Integer.compare(a[0] * a[0] + a[1] * a[1], b[0] * b[0] + b[1] * b[1]));\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(kClosest(new int[][]{{1, 3}, {-2, 2}}, 1)));\n        System.out.println(Arrays.deepToString(kClosest(new int[][]{{3, 3}, {5, -1}, {-2, 4}}, 2)));\n    }\n}"
        }
      ]
    }
  ]
};
