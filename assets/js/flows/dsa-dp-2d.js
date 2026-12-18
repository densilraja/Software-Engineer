FLOWS["dsa-dp-2d"] = {
  "title": "Unique paths in a 3 × 4 grid",
  "nodes": [
    {
      "id": "up",
      "label": "cell above",
      "sub": "dp[i-1][j]",
      "icon": "⬆️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "left",
      "label": "cell to the left",
      "sub": "dp[i][j-1]",
      "icon": "⬅️",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "cell",
      "label": "dp[i][j]",
      "sub": "up + left",
      "icon": "🔲",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "bottom-right",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 148
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "up",
          "to": "cell",
          "label": "row 0 and col 0 = 1",
          "note": "Only one way along an edge.",
          "vars": {
            "row": 0
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int m = 3, n = 4;\n        int[][] dp = new int[m][n];\n        for (int i = 0; i < m; i++)\n            for (int j = 0; j < n; j++)\n                dp[i][j] = (i == 0 || j == 0) ? 1 : dp[i - 1][j] + dp[i][j - 1];\n        for (int[] row : dp) System.out.println(Arrays.toString(row));\n        System.out.println(\"paths = \" + dp[m - 1][n - 1]);\n    }\n}"
        },
        {
          "from": "left",
          "to": "cell",
          "label": "row 1: 1, 2, 3, 4",
          "note": "Each cell adds up + left.",
          "kind": "ok",
          "vars": {
            "row": 1
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int m = 3, n = 4;\n        int[][] dp = new int[m][n];\n        for (int i = 0; i < m; i++)\n            for (int j = 0; j < n; j++)\n                dp[i][j] = (i == 0 || j == 0) ? 1 : dp[i - 1][j] + dp[i][j - 1];\n        for (int[] row : dp) System.out.println(Arrays.toString(row));\n        System.out.println(\"paths = \" + dp[m - 1][n - 1]);\n    }\n}"
        },
        {
          "from": "up",
          "to": "cell",
          "label": "row 2: 1, 3, 6, 10",
          "note": "Built from row 1.",
          "kind": "ok",
          "vars": {
            "row": 2
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int m = 3, n = 4;\n        int[][] dp = new int[m][n];\n        for (int i = 0; i < m; i++)\n            for (int j = 0; j < n; j++)\n                dp[i][j] = (i == 0 || j == 0) ? 1 : dp[i - 1][j] + dp[i][j - 1];\n        for (int[] row : dp) System.out.println(Arrays.toString(row));\n        System.out.println(\"paths = \" + dp[m - 1][n - 1]);\n    }\n}"
        },
        {
          "from": "cell",
          "to": "ans",
          "label": "10",
          "note": "C(5, 2) = 10.",
          "kind": "ok",
          "vars": {
            "paths": 10
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int m = 3, n = 4;\n        int[][] dp = new int[m][n];\n        for (int i = 0; i < m; i++)\n            for (int j = 0; j < n; j++)\n                dp[i][j] = (i == 0 || j == 0) ? 1 : dp[i - 1][j] + dp[i][j - 1];\n        for (int[] row : dp) System.out.println(Arrays.toString(row));\n        System.out.println(\"paths = \" + dp[m - 1][n - 1]);\n    }\n}"
        }
      ]
    }
  ]
};
