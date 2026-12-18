FLOWS["dsa-math-matrix"] = {
  "title": "Rotate a 3 × 3 matrix in place",
  "nodes": [
    {
      "id": "orig",
      "label": "original",
      "sub": "[[1,2,3],[4,5,6],[7,8,9]]",
      "icon": "🖼️",
      "x": 150,
      "y": 130,
      "w": 220
    },
    {
      "id": "tr",
      "label": "transpose",
      "sub": "swap m[i][j] and m[j][i]",
      "icon": "↘️",
      "x": 850,
      "y": 130,
      "w": 212.8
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
          "from": "orig",
          "to": "tr",
          "label": "transpose",
          "note": "Rows become columns.",
          "vars": {
            "m": "[[1,4,7],[2,5,8],[3,6,9]]"
          },
          "code": "public class Main {\n    static void rotate(int[][] m) {\n        int n = m.length;\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }   // transpose\n        for (int[] row : m)\n            for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; } // mirror\n    }\n\n    public static void main(String[] args) {\n        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n        rotate(m);\n        System.out.println(Arrays.deepToString(m));\n        System.out.println(\"2^10 = \" + (long) Math.pow(2, 10) + \", 10 % 3 = \" + (10 % 3) + \", -7 % 3 = \" + (-7 % 3) + \", floorMod = \" + Math.floorMod(-7, 3));\n    }\n}"
        },
        {
          "from": "tr",
          "to": "rev",
          "label": "reverse each row",
          "note": "Mirror left to right.",
          "kind": "ok",
          "vars": {
            "m": "[[7,4,1],[8,5,2],[9,6,3]]"
          },
          "code": "public class Main {\n    static void rotate(int[][] m) {\n        int n = m.length;\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }   // transpose\n        for (int[] row : m)\n            for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; } // mirror\n    }\n\n    public static void main(String[] args) {\n        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n        rotate(m);\n        System.out.println(Arrays.deepToString(m));\n        System.out.println(\"2^10 = \" + (long) Math.pow(2, 10) + \", 10 % 3 = \" + (10 % 3) + \", -7 % 3 = \" + (-7 % 3) + \", floorMod = \" + Math.floorMod(-7, 3));\n    }\n}"
        },
        {
          "from": "rev",
          "to": "ans",
          "label": "90° clockwise",
          "note": "O(1) extra space.",
          "kind": "ok",
          "code": "public class Main {\n    static void rotate(int[][] m) {\n        int n = m.length;\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }   // transpose\n        for (int[] row : m)\n            for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; } // mirror\n    }\n\n    public static void main(String[] args) {\n        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n        rotate(m);\n        System.out.println(Arrays.deepToString(m));\n        System.out.println(\"2^10 = \" + (long) Math.pow(2, 10) + \", 10 % 3 = \" + (10 % 3) + \", -7 % 3 = \" + (-7 % 3) + \", floorMod = \" + Math.floorMod(-7, 3));\n    }\n}"
        }
      ]
    }
  ]
};
