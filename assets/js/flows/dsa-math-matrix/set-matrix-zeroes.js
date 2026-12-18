FLOWS["dsa-math-matrix/set-matrix-zeroes"] = {
  "title": "Set Matrix Zeroes",
  "nodes": [
    {
      "id": "scan",
      "label": "scan cells",
      "sub": "",
      "icon": "🔍",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "mark",
      "label": "mark row 0 / col 0",
      "sub": "",
      "icon": "🖍️",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "clear",
      "label": "clear bottom-up",
      "sub": "",
      "icon": "🧽",
      "x": 150,
      "y": 390,
      "w": 175
    },
    {
      "id": "ans",
      "label": "result",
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
          "from": "scan",
          "to": "mark",
          "label": "0 at (1,1)",
          "note": "[[1,1,1],[1,0,1],[1,1,1]]: mark m[1][0] and m[0][1].",
          "vars": {
            "marks": "row 1, col 1"
          },
          "code": "public class Main {\n    static void setZeroes(int[][] m) {\n        int R = m.length, C = m[0].length;\n        boolean col0 = false;\n        for (int r = 0; r < R; r++) {\n            if (m[r][0] == 0) col0 = true;\n            for (int c = 1; c < C; c++) if (m[r][c] == 0) { m[r][0] = 0; m[0][c] = 0; }\n        }\n        for (int r = R - 1; r >= 0; r--) {                     // bottom-up keeps row 0 marks until last\n            for (int c = C - 1; c >= 1; c--) if (m[r][0] == 0 || m[0][c] == 0) m[r][c] = 0;\n            if (col0) m[r][0] = 0;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[][] a = {{1, 1, 1}, {1, 0, 1}, {1, 1, 1}};\n        int[][] b = {{0, 1, 2, 0}, {3, 4, 5, 2}, {1, 3, 1, 5}};\n        setZeroes(a); setZeroes(b);\n        System.out.println(Arrays.deepToString(a));\n        System.out.println(Arrays.deepToString(b));\n    }\n}"
        },
        {
          "from": "mark",
          "to": "clear",
          "label": "row 2",
          "note": "Only column 1 is marked: [1,0,1].",
          "kind": "ok",
          "code": "public class Main {\n    static void setZeroes(int[][] m) {\n        int R = m.length, C = m[0].length;\n        boolean col0 = false;\n        for (int r = 0; r < R; r++) {\n            if (m[r][0] == 0) col0 = true;\n            for (int c = 1; c < C; c++) if (m[r][c] == 0) { m[r][0] = 0; m[0][c] = 0; }\n        }\n        for (int r = R - 1; r >= 0; r--) {                     // bottom-up keeps row 0 marks until last\n            for (int c = C - 1; c >= 1; c--) if (m[r][0] == 0 || m[0][c] == 0) m[r][c] = 0;\n            if (col0) m[r][0] = 0;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[][] a = {{1, 1, 1}, {1, 0, 1}, {1, 1, 1}};\n        int[][] b = {{0, 1, 2, 0}, {3, 4, 5, 2}, {1, 3, 1, 5}};\n        setZeroes(a); setZeroes(b);\n        System.out.println(Arrays.deepToString(a));\n        System.out.println(Arrays.deepToString(b));\n    }\n}"
        },
        {
          "from": "mark",
          "to": "clear",
          "label": "row 1",
          "note": "Row marked: [0,0,0].",
          "kind": "ok",
          "code": "public class Main {\n    static void setZeroes(int[][] m) {\n        int R = m.length, C = m[0].length;\n        boolean col0 = false;\n        for (int r = 0; r < R; r++) {\n            if (m[r][0] == 0) col0 = true;\n            for (int c = 1; c < C; c++) if (m[r][c] == 0) { m[r][0] = 0; m[0][c] = 0; }\n        }\n        for (int r = R - 1; r >= 0; r--) {                     // bottom-up keeps row 0 marks until last\n            for (int c = C - 1; c >= 1; c--) if (m[r][0] == 0 || m[0][c] == 0) m[r][c] = 0;\n            if (col0) m[r][0] = 0;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[][] a = {{1, 1, 1}, {1, 0, 1}, {1, 1, 1}};\n        int[][] b = {{0, 1, 2, 0}, {3, 4, 5, 2}, {1, 3, 1, 5}};\n        setZeroes(a); setZeroes(b);\n        System.out.println(Arrays.deepToString(a));\n        System.out.println(Arrays.deepToString(b));\n    }\n}"
        },
        {
          "from": "clear",
          "to": "ans",
          "label": "row 0 last",
          "note": "[1,0,1]. Marks used before being overwritten.",
          "kind": "ok",
          "code": "public class Main {\n    static void setZeroes(int[][] m) {\n        int R = m.length, C = m[0].length;\n        boolean col0 = false;\n        for (int r = 0; r < R; r++) {\n            if (m[r][0] == 0) col0 = true;\n            for (int c = 1; c < C; c++) if (m[r][c] == 0) { m[r][0] = 0; m[0][c] = 0; }\n        }\n        for (int r = R - 1; r >= 0; r--) {                     // bottom-up keeps row 0 marks until last\n            for (int c = C - 1; c >= 1; c--) if (m[r][0] == 0 || m[0][c] == 0) m[r][c] = 0;\n            if (col0) m[r][0] = 0;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[][] a = {{1, 1, 1}, {1, 0, 1}, {1, 1, 1}};\n        int[][] b = {{0, 1, 2, 0}, {3, 4, 5, 2}, {1, 3, 1, 5}};\n        setZeroes(a); setZeroes(b);\n        System.out.println(Arrays.deepToString(a));\n        System.out.println(Arrays.deepToString(b));\n    }\n}"
        }
      ]
    }
  ]
};
