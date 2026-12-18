FLOWS["dsa-dp-2d/edit-distance"] = {
  "title": "Edit Distance",
  "nodes": [
    {
      "id": "rep",
      "label": "replace",
      "sub": "dp[i-1][j-1] + 1",
      "icon": "🔁",
      "x": 150,
      "y": 130,
      "w": 155.2
    },
    {
      "id": "del",
      "label": "delete",
      "sub": "dp[i-1][j] + 1",
      "icon": "➖",
      "x": 850,
      "y": 130,
      "w": 140.8
    },
    {
      "id": "ins",
      "label": "insert",
      "sub": "dp[i][j-1] + 1",
      "icon": "➕",
      "x": 150,
      "y": 390,
      "w": 140.8
    },
    {
      "id": "cell",
      "label": "dp[i][j]",
      "sub": "",
      "icon": "🔲",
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
          "from": "rep",
          "to": "cell",
          "label": "h → r",
          "note": "horse → ros: replace h with r.",
          "kind": "warn",
          "vars": {
            "ops": 1,
            "word": "rorse"
          },
          "code": "public class Main {\n    static int minDistance(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1]\n                         : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n        return dp[m][n];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minDistance(\"horse\", \"ros\") + \" \" + minDistance(\"intention\", \"execution\") + \" \" + minDistance(\"\", \"abc\"));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "cell",
          "label": "o == o",
          "note": "Free.",
          "kind": "ok",
          "vars": {
            "ops": 1
          },
          "code": "public class Main {\n    static int minDistance(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1]\n                         : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n        return dp[m][n];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minDistance(\"horse\", \"ros\") + \" \" + minDistance(\"intention\", \"execution\") + \" \" + minDistance(\"\", \"abc\"));\n    }\n}"
        },
        {
          "from": "del",
          "to": "cell",
          "label": "delete r",
          "note": "rorse → rose.",
          "kind": "warn",
          "vars": {
            "ops": 2,
            "word": "rose"
          },
          "code": "public class Main {\n    static int minDistance(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1]\n                         : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n        return dp[m][n];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minDistance(\"horse\", \"ros\") + \" \" + minDistance(\"intention\", \"execution\") + \" \" + minDistance(\"\", \"abc\"));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "cell",
          "label": "s == s",
          "note": "Free.",
          "kind": "ok",
          "code": "public class Main {\n    static int minDistance(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1]\n                         : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n        return dp[m][n];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minDistance(\"horse\", \"ros\") + \" \" + minDistance(\"intention\", \"execution\") + \" \" + minDistance(\"\", \"abc\"));\n    }\n}"
        },
        {
          "from": "del",
          "to": "cell",
          "label": "delete e",
          "note": "rose → ros.",
          "kind": "warn",
          "vars": {
            "ops": 3,
            "word": "ros"
          },
          "code": "public class Main {\n    static int minDistance(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1]\n                         : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n        return dp[m][n];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minDistance(\"horse\", \"ros\") + \" \" + minDistance(\"intention\", \"execution\") + \" \" + minDistance(\"\", \"abc\"));\n    }\n}"
        }
      ]
    }
  ]
};
