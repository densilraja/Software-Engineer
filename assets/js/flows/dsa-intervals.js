FLOWS["dsa-intervals"] = {
  "title": "Sorting makes overlaps local",
  "nodes": [
    {
      "id": "raw",
      "label": "unsorted",
      "sub": "[8,10] [1,3] [2,6] [15,18]",
      "icon": "📋",
      "x": 150,
      "y": 130,
      "w": 227.20000000000002
    },
    {
      "id": "sort",
      "label": "sort by start",
      "sub": "",
      "icon": "🔢",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "cmp",
      "label": "compare with previous",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 229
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
          "from": "raw",
          "to": "sort",
          "label": "O(n log n)",
          "note": "Sort once.",
          "vars": {
            "list": "[1,3] [2,6] [8,10] [15,18]"
          },
          "code": "public class Main {\n    static boolean overlap(int[] x, int[] y) { return x[0] <= y[1] && y[0] <= x[1]; }\n\n    public static void main(String[] args) {\n        System.out.println(overlap(new int[]{1, 5}, new int[]{4, 8}) + \" \" + overlap(new int[]{1, 3}, new int[]{4, 6}));\n        int[][] iv = {{8, 10}, {1, 3}, {2, 6}, {15, 18}};\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        System.out.println(Arrays.deepToString(iv));\n    }\n}"
        },
        {
          "from": "sort",
          "to": "cmp",
          "label": "[2,6] vs [1,3]",
          "note": "2 <= 3: overlap.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean overlap(int[] x, int[] y) { return x[0] <= y[1] && y[0] <= x[1]; }\n\n    public static void main(String[] args) {\n        System.out.println(overlap(new int[]{1, 5}, new int[]{4, 8}) + \" \" + overlap(new int[]{1, 3}, new int[]{4, 6}));\n        int[][] iv = {{8, 10}, {1, 3}, {2, 6}, {15, 18}};\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        System.out.println(Arrays.deepToString(iv));\n    }\n}"
        },
        {
          "from": "sort",
          "to": "cmp",
          "label": "[8,10] vs [2,6]",
          "note": "8 > 6: no overlap.",
          "kind": "warn",
          "code": "public class Main {\n    static boolean overlap(int[] x, int[] y) { return x[0] <= y[1] && y[0] <= x[1]; }\n\n    public static void main(String[] args) {\n        System.out.println(overlap(new int[]{1, 5}, new int[]{4, 8}) + \" \" + overlap(new int[]{1, 3}, new int[]{4, 6}));\n        int[][] iv = {{8, 10}, {1, 3}, {2, 6}, {15, 18}};\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        System.out.println(Arrays.deepToString(iv));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "one pass",
          "note": "Only neighbours need checking.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean overlap(int[] x, int[] y) { return x[0] <= y[1] && y[0] <= x[1]; }\n\n    public static void main(String[] args) {\n        System.out.println(overlap(new int[]{1, 5}, new int[]{4, 8}) + \" \" + overlap(new int[]{1, 3}, new int[]{4, 6}));\n        int[][] iv = {{8, 10}, {1, 3}, {2, 6}, {15, 18}};\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        System.out.println(Arrays.deepToString(iv));\n    }\n}"
        }
      ]
    }
  ]
};
