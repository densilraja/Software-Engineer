FLOWS["dsa-graphs/surrounded-regions"] = {
  "title": "Surrounded Regions",
  "nodes": [
    {
      "id": "border",
      "label": "border O's",
      "sub": "",
      "icon": "🧱",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "safe",
      "label": "mark connected as S",
      "sub": "",
      "icon": "🛟",
      "x": 850,
      "y": 130,
      "w": 211
    },
    {
      "id": "flip",
      "label": "O → X, S → O",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "board",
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
          "from": "border",
          "to": "safe",
          "label": "(3,1) is O",
          "note": "Only border O; it's not connected to the inner ones.",
          "kind": "ok",
          "vars": {
            "safe": 1
          },
          "code": "public class Main {\n    static void mark(char[][] b, int r, int c) {\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != 'O') return;\n        b[r][c] = 'S';\n        mark(b, r + 1, c); mark(b, r - 1, c); mark(b, r, c + 1); mark(b, r, c - 1);\n    }\n    static void solve(char[][] b) {\n        int R = b.length, C = b[0].length;\n        for (int r = 0; r < R; r++) { mark(b, r, 0); mark(b, r, C - 1); }\n        for (int c = 0; c < C; c++) { mark(b, 0, c); mark(b, R - 1, c); }\n        for (char[] row : b) for (int c = 0; c < C; c++) row[c] = row[c] == 'S' ? 'O' : 'X';\n    }\n\n    public static void main(String[] args) {\n        char[][] b = {\"XXXX\".toCharArray(), \"XOOX\".toCharArray(), \"XXOX\".toCharArray(), \"XOXX\".toCharArray()};\n        solve(b);\n        for (char[] row : b) System.out.println(new String(row));\n    }\n}"
        },
        {
          "from": "safe",
          "to": "flip",
          "label": "inner (1,1),(1,2),(2,2)",
          "note": "Never reached from the border.",
          "kind": "warn",
          "vars": {
            "captured": 3
          },
          "code": "public class Main {\n    static void mark(char[][] b, int r, int c) {\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != 'O') return;\n        b[r][c] = 'S';\n        mark(b, r + 1, c); mark(b, r - 1, c); mark(b, r, c + 1); mark(b, r, c - 1);\n    }\n    static void solve(char[][] b) {\n        int R = b.length, C = b[0].length;\n        for (int r = 0; r < R; r++) { mark(b, r, 0); mark(b, r, C - 1); }\n        for (int c = 0; c < C; c++) { mark(b, 0, c); mark(b, R - 1, c); }\n        for (char[] row : b) for (int c = 0; c < C; c++) row[c] = row[c] == 'S' ? 'O' : 'X';\n    }\n\n    public static void main(String[] args) {\n        char[][] b = {\"XXXX\".toCharArray(), \"XOOX\".toCharArray(), \"XXOX\".toCharArray(), \"XOXX\".toCharArray()};\n        solve(b);\n        for (char[] row : b) System.out.println(new String(row));\n    }\n}"
        },
        {
          "from": "flip",
          "to": "ans",
          "label": "flip",
          "note": "Captured become X; S goes back to O.",
          "kind": "ok",
          "code": "public class Main {\n    static void mark(char[][] b, int r, int c) {\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != 'O') return;\n        b[r][c] = 'S';\n        mark(b, r + 1, c); mark(b, r - 1, c); mark(b, r, c + 1); mark(b, r, c - 1);\n    }\n    static void solve(char[][] b) {\n        int R = b.length, C = b[0].length;\n        for (int r = 0; r < R; r++) { mark(b, r, 0); mark(b, r, C - 1); }\n        for (int c = 0; c < C; c++) { mark(b, 0, c); mark(b, R - 1, c); }\n        for (char[] row : b) for (int c = 0; c < C; c++) row[c] = row[c] == 'S' ? 'O' : 'X';\n    }\n\n    public static void main(String[] args) {\n        char[][] b = {\"XXXX\".toCharArray(), \"XOOX\".toCharArray(), \"XXOX\".toCharArray(), \"XOXX\".toCharArray()};\n        solve(b);\n        for (char[] row : b) System.out.println(new String(row));\n    }\n}"
        }
      ]
    }
  ]
};
