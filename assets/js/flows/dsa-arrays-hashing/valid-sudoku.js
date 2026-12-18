FLOWS["dsa-arrays-hashing/valid-sudoku"] = {
  "title": "Valid Sudoku",
  "nodes": [
    {
      "id": "cell",
      "label": "cell (r, c) = d",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 175
    },
    {
      "id": "row",
      "label": "row sets",
      "sub": "",
      "icon": "↔️",
      "x": 500,
      "y": 130,
      "w": 140
    },
    {
      "id": "col",
      "label": "column sets",
      "sub": "",
      "icon": "↕️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "box",
      "label": "box sets",
      "sub": "(r/3, c/3)",
      "icon": "🟦",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "Answer",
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
          "from": "cell",
          "to": "row",
          "label": "5 in row 0",
          "note": "Record digit 5 for row 0.",
          "kind": "ok",
          "vars": {
            "r": 0,
            "c": 0,
            "d": 5
          },
          "code": "public class Main {\n    static boolean isValidSudoku(char[][] b) {\n        Set<String> seen = new HashSet<>();\n        for (int r = 0; r < 9; r++)\n            for (int c = 0; c < 9; c++) {\n                char d = b[r][c];\n                if (d == '.') continue;\n                if (!seen.add(d + \" in row \" + r) || !seen.add(d + \" in col \" + c)\n                        || !seen.add(d + \" in box \" + r / 3 + \"-\" + c / 3)) return false;\n            }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        String[] rows = {\"53..7....\", \"6..195...\", \".98....6.\", \"8...6...3\", \"4..8.3..1\", \"7...2...6\", \".6....28.\", \"...419..5\", \"....8..79\"};\n        char[][] board = new char[9][];\n        for (int i = 0; i < 9; i++) board[i] = rows[i].toCharArray();\n        System.out.println(isValidSudoku(board));\n        board[0][0] = '8';                       // now two 8s in the top-left box (and column 0)\n        System.out.println(isValidSudoku(board));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "col",
          "label": "5 in col 0",
          "note": "And for column 0.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean isValidSudoku(char[][] b) {\n        Set<String> seen = new HashSet<>();\n        for (int r = 0; r < 9; r++)\n            for (int c = 0; c < 9; c++) {\n                char d = b[r][c];\n                if (d == '.') continue;\n                if (!seen.add(d + \" in row \" + r) || !seen.add(d + \" in col \" + c)\n                        || !seen.add(d + \" in box \" + r / 3 + \"-\" + c / 3)) return false;\n            }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        String[] rows = {\"53..7....\", \"6..195...\", \".98....6.\", \"8...6...3\", \"4..8.3..1\", \"7...2...6\", \".6....28.\", \"...419..5\", \"....8..79\"};\n        char[][] board = new char[9][];\n        for (int i = 0; i < 9; i++) board[i] = rows[i].toCharArray();\n        System.out.println(isValidSudoku(board));\n        board[0][0] = '8';                       // now two 8s in the top-left box (and column 0)\n        System.out.println(isValidSudoku(board));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "box",
          "label": "5 in box 0-0",
          "note": "And for box (0, 0).",
          "kind": "ok",
          "code": "public class Main {\n    static boolean isValidSudoku(char[][] b) {\n        Set<String> seen = new HashSet<>();\n        for (int r = 0; r < 9; r++)\n            for (int c = 0; c < 9; c++) {\n                char d = b[r][c];\n                if (d == '.') continue;\n                if (!seen.add(d + \" in row \" + r) || !seen.add(d + \" in col \" + c)\n                        || !seen.add(d + \" in box \" + r / 3 + \"-\" + c / 3)) return false;\n            }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        String[] rows = {\"53..7....\", \"6..195...\", \".98....6.\", \"8...6...3\", \"4..8.3..1\", \"7...2...6\", \".6....28.\", \"...419..5\", \"....8..79\"};\n        char[][] board = new char[9][];\n        for (int i = 0; i < 9; i++) board[i] = rows[i].toCharArray();\n        System.out.println(isValidSudoku(board));\n        board[0][0] = '8';                       // now two 8s in the top-left box (and column 0)\n        System.out.println(isValidSudoku(board));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "box",
          "label": "8 at (2,2)? 8 already in box 0-0",
          "note": "If we changed (0,0) to 8, the 8 at (2,2) would repeat in box 0-0.",
          "kind": "err",
          "vars": {
            "r": 2,
            "c": 2,
            "d": 8
          },
          "code": "public class Main {\n    static boolean isValidSudoku(char[][] b) {\n        Set<String> seen = new HashSet<>();\n        for (int r = 0; r < 9; r++)\n            for (int c = 0; c < 9; c++) {\n                char d = b[r][c];\n                if (d == '.') continue;\n                if (!seen.add(d + \" in row \" + r) || !seen.add(d + \" in col \" + c)\n                        || !seen.add(d + \" in box \" + r / 3 + \"-\" + c / 3)) return false;\n            }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        String[] rows = {\"53..7....\", \"6..195...\", \".98....6.\", \"8...6...3\", \"4..8.3..1\", \"7...2...6\", \".6....28.\", \"...419..5\", \"....8..79\"};\n        char[][] board = new char[9][];\n        for (int i = 0; i < 9; i++) board[i] = rows[i].toCharArray();\n        System.out.println(isValidSudoku(board));\n        board[0][0] = '8';                       // now two 8s in the top-left box (and column 0)\n        System.out.println(isValidSudoku(board));\n    }\n}"
        },
        {
          "from": "box",
          "to": "ans",
          "label": "false",
          "note": "Any failed add means the board is invalid.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean isValidSudoku(char[][] b) {\n        Set<String> seen = new HashSet<>();\n        for (int r = 0; r < 9; r++)\n            for (int c = 0; c < 9; c++) {\n                char d = b[r][c];\n                if (d == '.') continue;\n                if (!seen.add(d + \" in row \" + r) || !seen.add(d + \" in col \" + c)\n                        || !seen.add(d + \" in box \" + r / 3 + \"-\" + c / 3)) return false;\n            }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        String[] rows = {\"53..7....\", \"6..195...\", \".98....6.\", \"8...6...3\", \"4..8.3..1\", \"7...2...6\", \".6....28.\", \"...419..5\", \"....8..79\"};\n        char[][] board = new char[9][];\n        for (int i = 0; i < 9; i++) board[i] = rows[i].toCharArray();\n        System.out.println(isValidSudoku(board));\n        board[0][0] = '8';                       // now two 8s in the top-left box (and column 0)\n        System.out.println(isValidSudoku(board));\n    }\n}"
        }
      ]
    }
  ]
};
