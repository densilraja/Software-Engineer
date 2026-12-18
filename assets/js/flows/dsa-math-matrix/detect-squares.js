FLOWS["dsa-math-matrix/detect-squares"] = {
  "title": "Detect Squares",
  "nodes": [
    {
      "id": "q",
      "label": "query (11,10)",
      "sub": "",
      "icon": "📍",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "diag",
      "label": "diagonal candidate",
      "sub": "|dx| == |dy|",
      "icon": "↗️",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "corners",
      "label": "other two corners",
      "sub": "",
      "icon": "📐",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ans",
      "label": "count",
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
          "to": "diag",
          "label": "(3,10)?",
          "note": "dy = 0: not a diagonal.",
          "kind": "err",
          "code": "public class Main {\n    static class DetectSquares {\n        private final Map<Long, Integer> cnt = new HashMap<>();\n        private final List<int[]> pts = new ArrayList<>();\n        private static long key(int x, int y) { return ((long) x << 32) | (y & 0xffffffffL); }\n\n        void add(int[] p) {\n            if (cnt.merge(key(p[0], p[1]), 1, Integer::sum) == 1) pts.add(p);\n        }\n        int count(int[] q) {\n            int res = 0, x = q[0], y = q[1];\n            for (int[] p : pts) {\n                if (Math.abs(p[0] - x) != Math.abs(p[1] - y) || p[0] == x) continue;\n                res += cnt.get(key(p[0], p[1])) * cnt.getOrDefault(key(x, p[1]), 0) * cnt.getOrDefault(key(p[0], y), 0);\n            }\n            return res;\n        }\n    }\n\n    public static void main(String[] args) {\n        DetectSquares ds = new DetectSquares();\n        ds.add(new int[]{3, 10}); ds.add(new int[]{11, 2}); ds.add(new int[]{3, 2});\n        System.out.print(ds.count(new int[]{11, 10}) + \" \" + ds.count(new int[]{14, 8}) + \" \");\n        ds.add(new int[]{11, 2});\n        System.out.println(ds.count(new int[]{11, 10}));\n    }\n}"
        },
        {
          "from": "q",
          "to": "diag",
          "label": "(3,2)",
          "note": "dx = 8, dy = 8: diagonal.",
          "kind": "ok",
          "code": "public class Main {\n    static class DetectSquares {\n        private final Map<Long, Integer> cnt = new HashMap<>();\n        private final List<int[]> pts = new ArrayList<>();\n        private static long key(int x, int y) { return ((long) x << 32) | (y & 0xffffffffL); }\n\n        void add(int[] p) {\n            if (cnt.merge(key(p[0], p[1]), 1, Integer::sum) == 1) pts.add(p);\n        }\n        int count(int[] q) {\n            int res = 0, x = q[0], y = q[1];\n            for (int[] p : pts) {\n                if (Math.abs(p[0] - x) != Math.abs(p[1] - y) || p[0] == x) continue;\n                res += cnt.get(key(p[0], p[1])) * cnt.getOrDefault(key(x, p[1]), 0) * cnt.getOrDefault(key(p[0], y), 0);\n            }\n            return res;\n        }\n    }\n\n    public static void main(String[] args) {\n        DetectSquares ds = new DetectSquares();\n        ds.add(new int[]{3, 10}); ds.add(new int[]{11, 2}); ds.add(new int[]{3, 2});\n        System.out.print(ds.count(new int[]{11, 10}) + \" \" + ds.count(new int[]{14, 8}) + \" \");\n        ds.add(new int[]{11, 2});\n        System.out.println(ds.count(new int[]{11, 10}));\n    }\n}"
        },
        {
          "from": "diag",
          "to": "corners",
          "label": "(11,2) and (3,10)",
          "note": "Both exist: 1 × 1 × 1.",
          "kind": "ok",
          "vars": {
            "count": 1
          },
          "code": "public class Main {\n    static class DetectSquares {\n        private final Map<Long, Integer> cnt = new HashMap<>();\n        private final List<int[]> pts = new ArrayList<>();\n        private static long key(int x, int y) { return ((long) x << 32) | (y & 0xffffffffL); }\n\n        void add(int[] p) {\n            if (cnt.merge(key(p[0], p[1]), 1, Integer::sum) == 1) pts.add(p);\n        }\n        int count(int[] q) {\n            int res = 0, x = q[0], y = q[1];\n            for (int[] p : pts) {\n                if (Math.abs(p[0] - x) != Math.abs(p[1] - y) || p[0] == x) continue;\n                res += cnt.get(key(p[0], p[1])) * cnt.getOrDefault(key(x, p[1]), 0) * cnt.getOrDefault(key(p[0], y), 0);\n            }\n            return res;\n        }\n    }\n\n    public static void main(String[] args) {\n        DetectSquares ds = new DetectSquares();\n        ds.add(new int[]{3, 10}); ds.add(new int[]{11, 2}); ds.add(new int[]{3, 2});\n        System.out.print(ds.count(new int[]{11, 10}) + \" \" + ds.count(new int[]{14, 8}) + \" \");\n        ds.add(new int[]{11, 2});\n        System.out.println(ds.count(new int[]{11, 10}));\n    }\n}"
        },
        {
          "from": "corners",
          "to": "ans",
          "label": "after another (11,2): 2",
          "note": "1 × 2 × 1.",
          "kind": "ok",
          "vars": {
            "count": 2
          },
          "code": "public class Main {\n    static class DetectSquares {\n        private final Map<Long, Integer> cnt = new HashMap<>();\n        private final List<int[]> pts = new ArrayList<>();\n        private static long key(int x, int y) { return ((long) x << 32) | (y & 0xffffffffL); }\n\n        void add(int[] p) {\n            if (cnt.merge(key(p[0], p[1]), 1, Integer::sum) == 1) pts.add(p);\n        }\n        int count(int[] q) {\n            int res = 0, x = q[0], y = q[1];\n            for (int[] p : pts) {\n                if (Math.abs(p[0] - x) != Math.abs(p[1] - y) || p[0] == x) continue;\n                res += cnt.get(key(p[0], p[1])) * cnt.getOrDefault(key(x, p[1]), 0) * cnt.getOrDefault(key(p[0], y), 0);\n            }\n            return res;\n        }\n    }\n\n    public static void main(String[] args) {\n        DetectSquares ds = new DetectSquares();\n        ds.add(new int[]{3, 10}); ds.add(new int[]{11, 2}); ds.add(new int[]{3, 2});\n        System.out.print(ds.count(new int[]{11, 10}) + \" \" + ds.count(new int[]{14, 8}) + \" \");\n        ds.add(new int[]{11, 2});\n        System.out.println(ds.count(new int[]{11, 10}));\n    }\n}"
        }
      ]
    }
  ]
};
