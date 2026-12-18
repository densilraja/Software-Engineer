FLOWS["dsa-dp-2d/longest-common-subsequence"] = {
  "title": "Longest Common Subsequence",
  "nodes": [
    {
      "id": "diag",
      "label": "dp[i-1][j-1]",
      "sub": "",
      "icon": "↖️",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "up",
      "label": "dp[i-1][j]",
      "sub": "",
      "icon": "⬆️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "left",
      "label": "dp[i][j-1]",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 140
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
          "from": "diag",
          "to": "cell",
          "label": "a == a",
          "note": "\"abcde\" vs \"ace\": dp[1][1] = 1.",
          "kind": "ok",
          "vars": {
            "i": 1,
            "j": 1,
            "lcs": 1
          },
          "code": "public class Main {\n    static int lcs(String a, String b) {\n        int[][] dp = new int[a.length() + 1][b.length() + 1];\n        for (int i = 1; i <= a.length(); i++)\n            for (int j = 1; j <= b.length(); j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);\n        return dp[a.length()][b.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lcs(\"abcde\", \"ace\") + \" \" + lcs(\"abc\", \"abc\") + \" \" + lcs(\"abc\", \"def\"));\n    }\n}"
        },
        {
          "from": "up",
          "to": "cell",
          "label": "b vs c",
          "note": "No match: carry the max.",
          "vars": {
            "i": 2,
            "j": 2,
            "lcs": 1
          },
          "code": "public class Main {\n    static int lcs(String a, String b) {\n        int[][] dp = new int[a.length() + 1][b.length() + 1];\n        for (int i = 1; i <= a.length(); i++)\n            for (int j = 1; j <= b.length(); j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);\n        return dp[a.length()][b.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lcs(\"abcde\", \"ace\") + \" \" + lcs(\"abc\", \"abc\") + \" \" + lcs(\"abc\", \"def\"));\n    }\n}"
        },
        {
          "from": "diag",
          "to": "cell",
          "label": "c == c",
          "note": "dp[3][2] = dp[2][1] + 1 = 2.",
          "kind": "ok",
          "vars": {
            "i": 3,
            "j": 2,
            "lcs": 2
          },
          "code": "public class Main {\n    static int lcs(String a, String b) {\n        int[][] dp = new int[a.length() + 1][b.length() + 1];\n        for (int i = 1; i <= a.length(); i++)\n            for (int j = 1; j <= b.length(); j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);\n        return dp[a.length()][b.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lcs(\"abcde\", \"ace\") + \" \" + lcs(\"abc\", \"abc\") + \" \" + lcs(\"abc\", \"def\"));\n    }\n}"
        },
        {
          "from": "diag",
          "to": "cell",
          "label": "e == e",
          "note": "dp[5][3] = dp[4][2] + 1 = 3.",
          "kind": "ok",
          "vars": {
            "i": 5,
            "j": 3,
            "lcs": 3
          },
          "code": "public class Main {\n    static int lcs(String a, String b) {\n        int[][] dp = new int[a.length() + 1][b.length() + 1];\n        for (int i = 1; i <= a.length(); i++)\n            for (int j = 1; j <= b.length(); j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);\n        return dp[a.length()][b.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lcs(\"abcde\", \"ace\") + \" \" + lcs(\"abc\", \"abc\") + \" \" + lcs(\"abc\", \"def\"));\n    }\n}"
        }
      ]
    }
  ]
};
