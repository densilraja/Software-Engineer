FLOWS["dsa-dp-2d/unique-paths"] = {
  "title": "Unique Paths",
  "nodes": [
    {
      "id": "row",
      "label": "row array",
      "sub": "",
      "icon": "📊",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "up",
      "label": "row[j] (up)",
      "sub": "",
      "icon": "⬆️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "left",
      "label": "row[j-1] (left)",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 175
    },
    {
      "id": "ans",
      "label": "row[n-1]",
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
          "from": "row",
          "to": "up",
          "label": "[1,1]",
          "note": "m = 3, n = 2: first row.",
          "vars": {
            "i": 0,
            "row": "[1,1]"
          },
          "code": "public class Main {\n    static int uniquePaths(int m, int n) {\n        int[] row = new int[n];\n        Arrays.fill(row, 1);\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++) row[j] += row[j - 1];\n        return row[n - 1];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(uniquePaths(3, 7) + \" \" + uniquePaths(3, 2) + \" \" + uniquePaths(1, 1));\n    }\n}"
        },
        {
          "from": "left",
          "to": "up",
          "label": "row 1: [1,2]",
          "note": "1 + 1.",
          "kind": "ok",
          "vars": {
            "i": 1,
            "row": "[1,2]"
          },
          "code": "public class Main {\n    static int uniquePaths(int m, int n) {\n        int[] row = new int[n];\n        Arrays.fill(row, 1);\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++) row[j] += row[j - 1];\n        return row[n - 1];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(uniquePaths(3, 7) + \" \" + uniquePaths(3, 2) + \" \" + uniquePaths(1, 1));\n    }\n}"
        },
        {
          "from": "left",
          "to": "up",
          "label": "row 2: [1,3]",
          "note": "2 + 1.",
          "kind": "ok",
          "vars": {
            "i": 2,
            "row": "[1,3]"
          },
          "code": "public class Main {\n    static int uniquePaths(int m, int n) {\n        int[] row = new int[n];\n        Arrays.fill(row, 1);\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++) row[j] += row[j - 1];\n        return row[n - 1];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(uniquePaths(3, 7) + \" \" + uniquePaths(3, 2) + \" \" + uniquePaths(1, 1));\n    }\n}"
        },
        {
          "from": "up",
          "to": "ans",
          "label": "3",
          "note": "Down-down-right, down-right-down, right-down-down.",
          "kind": "ok",
          "code": "public class Main {\n    static int uniquePaths(int m, int n) {\n        int[] row = new int[n];\n        Arrays.fill(row, 1);\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++) row[j] += row[j - 1];\n        return row[n - 1];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(uniquePaths(3, 7) + \" \" + uniquePaths(3, 2) + \" \" + uniquePaths(1, 1));\n    }\n}"
        }
      ]
    }
  ]
};
