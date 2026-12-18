FLOWS["dsa-backtracking/n-queens"] = {
  "title": "N-Queens",
  "nodes": [
    {
      "id": "row",
      "label": "row r",
      "sub": "",
      "icon": "↕️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "col",
      "label": "try column c",
      "sub": "",
      "icon": "↔️",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "att",
      "label": "attacked?",
      "sub": "col, r-c, r+c",
      "icon": "⚔️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "out",
      "label": "solutions",
      "sub": "",
      "icon": "👑",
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
          "from": "row",
          "to": "col",
          "label": "r0: c0",
          "note": "n = 4: try the top-left corner.",
          "vars": {
            "queens": "(0,0)"
          },
          "code": "public class Main {\n    static List<List<String>> solveNQueens(int n) {\n        List<List<String>> out = new ArrayList<>();\n        char[][] b = new char[n][n];\n        for (char[] row : b) Arrays.fill(row, '.');\n        go(0, n, b, new boolean[n], new boolean[2 * n], new boolean[2 * n], out);\n        return out;\n    }\n    static void go(int r, int n, char[][] b, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> out) {\n        if (r == n) {\n            List<String> board = new ArrayList<>();\n            for (char[] row : b) board.add(new String(row));\n            out.add(board);\n            return;\n        }\n        for (int c = 0; c < n; c++) {\n            if (col[c] || d1[r - c + n] || d2[r + c]) continue;\n            col[c] = d1[r - c + n] = d2[r + c] = true; b[r][c] = 'Q';\n            go(r + 1, n, b, col, d1, d2, out);\n            col[c] = d1[r - c + n] = d2[r + c] = false; b[r][c] = '.';\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solveNQueens(4));\n        System.out.println(solveNQueens(1) + \" \" + solveNQueens(8).size());\n    }\n}"
        },
        {
          "from": "col",
          "to": "att",
          "label": "r1: c2",
          "note": "c0 and c1 are attacked.",
          "kind": "ok",
          "vars": {
            "queens": "(0,0)(1,2)"
          },
          "code": "public class Main {\n    static List<List<String>> solveNQueens(int n) {\n        List<List<String>> out = new ArrayList<>();\n        char[][] b = new char[n][n];\n        for (char[] row : b) Arrays.fill(row, '.');\n        go(0, n, b, new boolean[n], new boolean[2 * n], new boolean[2 * n], out);\n        return out;\n    }\n    static void go(int r, int n, char[][] b, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> out) {\n        if (r == n) {\n            List<String> board = new ArrayList<>();\n            for (char[] row : b) board.add(new String(row));\n            out.add(board);\n            return;\n        }\n        for (int c = 0; c < n; c++) {\n            if (col[c] || d1[r - c + n] || d2[r + c]) continue;\n            col[c] = d1[r - c + n] = d2[r + c] = true; b[r][c] = 'Q';\n            go(r + 1, n, b, col, d1, d2, out);\n            col[c] = d1[r - c + n] = d2[r + c] = false; b[r][c] = '.';\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solveNQueens(4));\n        System.out.println(solveNQueens(1) + \" \" + solveNQueens(8).size());\n    }\n}"
        },
        {
          "from": "att",
          "to": "row",
          "label": "r2: all attacked",
          "note": "Dead end: backtrack to r1, try c3.",
          "kind": "err",
          "code": "public class Main {\n    static List<List<String>> solveNQueens(int n) {\n        List<List<String>> out = new ArrayList<>();\n        char[][] b = new char[n][n];\n        for (char[] row : b) Arrays.fill(row, '.');\n        go(0, n, b, new boolean[n], new boolean[2 * n], new boolean[2 * n], out);\n        return out;\n    }\n    static void go(int r, int n, char[][] b, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> out) {\n        if (r == n) {\n            List<String> board = new ArrayList<>();\n            for (char[] row : b) board.add(new String(row));\n            out.add(board);\n            return;\n        }\n        for (int c = 0; c < n; c++) {\n            if (col[c] || d1[r - c + n] || d2[r + c]) continue;\n            col[c] = d1[r - c + n] = d2[r + c] = true; b[r][c] = 'Q';\n            go(r + 1, n, b, col, d1, d2, out);\n            col[c] = d1[r - c + n] = d2[r + c] = false; b[r][c] = '.';\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solveNQueens(4));\n        System.out.println(solveNQueens(1) + \" \" + solveNQueens(8).size());\n    }\n}"
        },
        {
          "from": "row",
          "to": "col",
          "label": "(0,0)(1,3)(2,1)",
          "note": "Then row 3 is fully attacked: backtrack to r0.",
          "kind": "err",
          "code": "public class Main {\n    static List<List<String>> solveNQueens(int n) {\n        List<List<String>> out = new ArrayList<>();\n        char[][] b = new char[n][n];\n        for (char[] row : b) Arrays.fill(row, '.');\n        go(0, n, b, new boolean[n], new boolean[2 * n], new boolean[2 * n], out);\n        return out;\n    }\n    static void go(int r, int n, char[][] b, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> out) {\n        if (r == n) {\n            List<String> board = new ArrayList<>();\n            for (char[] row : b) board.add(new String(row));\n            out.add(board);\n            return;\n        }\n        for (int c = 0; c < n; c++) {\n            if (col[c] || d1[r - c + n] || d2[r + c]) continue;\n            col[c] = d1[r - c + n] = d2[r + c] = true; b[r][c] = 'Q';\n            go(r + 1, n, b, col, d1, d2, out);\n            col[c] = d1[r - c + n] = d2[r + c] = false; b[r][c] = '.';\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solveNQueens(4));\n        System.out.println(solveNQueens(1) + \" \" + solveNQueens(8).size());\n    }\n}"
        },
        {
          "from": "row",
          "to": "col",
          "label": "r0: c1",
          "note": "(0,1)(1,3)(2,0)(3,2) works.",
          "kind": "ok",
          "vars": {
            "queens": "(0,1)(1,3)(2,0)(3,2)",
            "found": 1
          },
          "code": "public class Main {\n    static List<List<String>> solveNQueens(int n) {\n        List<List<String>> out = new ArrayList<>();\n        char[][] b = new char[n][n];\n        for (char[] row : b) Arrays.fill(row, '.');\n        go(0, n, b, new boolean[n], new boolean[2 * n], new boolean[2 * n], out);\n        return out;\n    }\n    static void go(int r, int n, char[][] b, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> out) {\n        if (r == n) {\n            List<String> board = new ArrayList<>();\n            for (char[] row : b) board.add(new String(row));\n            out.add(board);\n            return;\n        }\n        for (int c = 0; c < n; c++) {\n            if (col[c] || d1[r - c + n] || d2[r + c]) continue;\n            col[c] = d1[r - c + n] = d2[r + c] = true; b[r][c] = 'Q';\n            go(r + 1, n, b, col, d1, d2, out);\n            col[c] = d1[r - c + n] = d2[r + c] = false; b[r][c] = '.';\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solveNQueens(4));\n        System.out.println(solveNQueens(1) + \" \" + solveNQueens(8).size());\n    }\n}"
        },
        {
          "from": "col",
          "to": "out",
          "label": "2 solutions",
          "note": "The second is its mirror.",
          "kind": "ok",
          "vars": {
            "found": 2
          },
          "code": "public class Main {\n    static List<List<String>> solveNQueens(int n) {\n        List<List<String>> out = new ArrayList<>();\n        char[][] b = new char[n][n];\n        for (char[] row : b) Arrays.fill(row, '.');\n        go(0, n, b, new boolean[n], new boolean[2 * n], new boolean[2 * n], out);\n        return out;\n    }\n    static void go(int r, int n, char[][] b, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> out) {\n        if (r == n) {\n            List<String> board = new ArrayList<>();\n            for (char[] row : b) board.add(new String(row));\n            out.add(board);\n            return;\n        }\n        for (int c = 0; c < n; c++) {\n            if (col[c] || d1[r - c + n] || d2[r + c]) continue;\n            col[c] = d1[r - c + n] = d2[r + c] = true; b[r][c] = 'Q';\n            go(r + 1, n, b, col, d1, d2, out);\n            col[c] = d1[r - c + n] = d2[r + c] = false; b[r][c] = '.';\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solveNQueens(4));\n        System.out.println(solveNQueens(1) + \" \" + solveNQueens(8).size());\n    }\n}"
        }
      ]
    }
  ]
};
