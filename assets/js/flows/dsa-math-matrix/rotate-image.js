FLOWS["dsa-math-matrix/rotate-image"] = {
  "title": "Rotate Image",
  "nodes": [
    {
      "id": "m",
      "label": "matrix",
      "sub": "",
      "icon": "🖼️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "tr",
      "label": "transpose",
      "sub": "",
      "icon": "↘️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "rev",
      "label": "reverse rows",
      "sub": "",
      "icon": "↔️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "rotated",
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
          "from": "m",
          "to": "tr",
          "label": "swap (0,1)↔(1,0) ...",
          "note": "Swap across the main diagonal.",
          "vars": {
            "m": "[[1,4,7],[2,5,8],[3,6,9]]"
          },
          "code": "public class Main {\n    static void rotate(int[][] m) {\n        int n = m.length;\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }\n        for (int[] row : m)\n            for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; }\n    }\n\n    public static void main(String[] args) {\n        int[][] a = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n        int[][] b = {{5, 1, 9, 11}, {2, 4, 8, 10}, {13, 3, 6, 7}, {15, 14, 12, 16}};\n        rotate(a); rotate(b);\n        System.out.println(Arrays.deepToString(a));\n        System.out.println(Arrays.deepToString(b));\n    }\n}"
        },
        {
          "from": "tr",
          "to": "rev",
          "label": "[1,4,7] → [7,4,1]",
          "note": "Then every row.",
          "kind": "ok",
          "vars": {
            "m": "[[7,4,1],[8,5,2],[9,6,3]]"
          },
          "code": "public class Main {\n    static void rotate(int[][] m) {\n        int n = m.length;\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }\n        for (int[] row : m)\n            for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; }\n    }\n\n    public static void main(String[] args) {\n        int[][] a = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n        int[][] b = {{5, 1, 9, 11}, {2, 4, 8, 10}, {13, 3, 6, 7}, {15, 14, 12, 16}};\n        rotate(a); rotate(b);\n        System.out.println(Arrays.deepToString(a));\n        System.out.println(Arrays.deepToString(b));\n    }\n}"
        },
        {
          "from": "rev",
          "to": "ans",
          "label": "done",
          "note": "In place.",
          "kind": "ok",
          "code": "public class Main {\n    static void rotate(int[][] m) {\n        int n = m.length;\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }\n        for (int[] row : m)\n            for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; }\n    }\n\n    public static void main(String[] args) {\n        int[][] a = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n        int[][] b = {{5, 1, 9, 11}, {2, 4, 8, 10}, {13, 3, 6, 7}, {15, 14, 12, 16}};\n        rotate(a); rotate(b);\n        System.out.println(Arrays.deepToString(a));\n        System.out.println(Arrays.deepToString(b));\n    }\n}"
        }
      ]
    }
  ]
};
