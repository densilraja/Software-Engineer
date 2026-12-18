FLOWS["dsa-binary-search/search-2d-matrix"] = {
  "title": "Search a 2D Matrix",
  "nodes": [
    {
      "id": "lo",
      "label": "lo",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "mid",
      "label": "mid → [r][c]",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "hi",
      "label": "hi",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "found?",
      "sub": "",
      "icon": "✅",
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
          "from": "lo",
          "to": "mid",
          "label": "mid 5 → [1][1] = 11",
          "note": "Target 3: 11 > 3, go left.",
          "kind": "warn",
          "vars": {
            "lo": 0,
            "hi": 11,
            "mid": 5
          },
          "code": "public class Main {\n    static boolean searchMatrix(int[][] m, int target) {\n        int rows = m.length, cols = m[0].length, lo = 0, hi = rows * cols - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            int v = m[mid / cols][mid % cols];\n            if (v == target) return true;\n            if (v < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[][] m = {{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};\n        System.out.println(searchMatrix(m, 3) + \" \" + searchMatrix(m, 13));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "hi",
          "label": "hi = 4",
          "note": "Search indices 0..4.",
          "vars": {
            "hi": 4
          },
          "code": "public class Main {\n    static boolean searchMatrix(int[][] m, int target) {\n        int rows = m.length, cols = m[0].length, lo = 0, hi = rows * cols - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            int v = m[mid / cols][mid % cols];\n            if (v == target) return true;\n            if (v < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[][] m = {{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};\n        System.out.println(searchMatrix(m, 3) + \" \" + searchMatrix(m, 13));\n    }\n}"
        },
        {
          "from": "lo",
          "to": "mid",
          "label": "mid 2 → [0][2] = 5",
          "note": "5 > 3, go left.",
          "kind": "warn",
          "vars": {
            "mid": 2,
            "hi": 1
          },
          "code": "public class Main {\n    static boolean searchMatrix(int[][] m, int target) {\n        int rows = m.length, cols = m[0].length, lo = 0, hi = rows * cols - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            int v = m[mid / cols][mid % cols];\n            if (v == target) return true;\n            if (v < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[][] m = {{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};\n        System.out.println(searchMatrix(m, 3) + \" \" + searchMatrix(m, 13));\n    }\n}"
        },
        {
          "from": "lo",
          "to": "mid",
          "label": "mid 0 → 1",
          "note": "1 < 3, go right: lo = 1.",
          "kind": "warn",
          "vars": {
            "mid": 0,
            "lo": 1
          },
          "code": "public class Main {\n    static boolean searchMatrix(int[][] m, int target) {\n        int rows = m.length, cols = m[0].length, lo = 0, hi = rows * cols - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            int v = m[mid / cols][mid % cols];\n            if (v == target) return true;\n            if (v < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[][] m = {{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};\n        System.out.println(searchMatrix(m, 3) + \" \" + searchMatrix(m, 13));\n    }\n}"
        },
        {
          "from": "lo",
          "to": "mid",
          "label": "mid 1 → [0][1] = 3",
          "note": "Found.",
          "kind": "ok",
          "vars": {
            "mid": 1
          },
          "code": "public class Main {\n    static boolean searchMatrix(int[][] m, int target) {\n        int rows = m.length, cols = m[0].length, lo = 0, hi = rows * cols - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            int v = m[mid / cols][mid % cols];\n            if (v == target) return true;\n            if (v < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[][] m = {{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};\n        System.out.println(searchMatrix(m, 3) + \" \" + searchMatrix(m, 13));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "ans",
          "label": "true",
          "note": "log2(12) ≈ 4 checks.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean searchMatrix(int[][] m, int target) {\n        int rows = m.length, cols = m[0].length, lo = 0, hi = rows * cols - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            int v = m[mid / cols][mid % cols];\n            if (v == target) return true;\n            if (v < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[][] m = {{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};\n        System.out.println(searchMatrix(m, 3) + \" \" + searchMatrix(m, 13));\n    }\n}"
        }
      ]
    }
  ]
};
