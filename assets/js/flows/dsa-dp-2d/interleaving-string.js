FLOWS["dsa-dp-2d/interleaving-string"] = {
  "title": "Interleaving String",
  "nodes": [
    {
      "id": "s1",
      "label": "take from s1",
      "sub": "dp[i-1][j]",
      "icon": "1️⃣",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "s2",
      "label": "take from s2",
      "sub": "dp[i][j-1]",
      "icon": "2️⃣",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "cell",
      "label": "dp[i][j]",
      "sub": "",
      "icon": "🔲",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "dp[m][n]",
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
          "from": "s1",
          "to": "cell",
          "label": "a, a from s1",
          "note": "s3 starts \"aa\".",
          "kind": "ok",
          "vars": {
            "i": 2,
            "j": 0
          },
          "code": "public class Main {\n    static boolean isInterleave(String a, String b, String c) {\n        if (a.length() + b.length() != c.length()) return false;\n        boolean[][] dp = new boolean[a.length() + 1][b.length() + 1];\n        dp[0][0] = true;\n        for (int i = 0; i <= a.length(); i++)\n            for (int j = 0; j <= b.length(); j++) {\n                if (i > 0 && dp[i - 1][j] && a.charAt(i - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n                if (j > 0 && dp[i][j - 1] && b.charAt(j - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n            }\n        return dp[a.length()][b.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isInterleave(\"aabcc\", \"dbbca\", \"aadbbcbcac\") + \" \" + isInterleave(\"aabcc\", \"dbbca\", \"aadbbbaccc\") + \" \" + isInterleave(\"\", \"\", \"\"));\n    }\n}"
        },
        {
          "from": "s2",
          "to": "cell",
          "label": "d, b, b from s2",
          "note": "\"aadbb\".",
          "kind": "ok",
          "vars": {
            "i": 2,
            "j": 3
          },
          "code": "public class Main {\n    static boolean isInterleave(String a, String b, String c) {\n        if (a.length() + b.length() != c.length()) return false;\n        boolean[][] dp = new boolean[a.length() + 1][b.length() + 1];\n        dp[0][0] = true;\n        for (int i = 0; i <= a.length(); i++)\n            for (int j = 0; j <= b.length(); j++) {\n                if (i > 0 && dp[i - 1][j] && a.charAt(i - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n                if (j > 0 && dp[i][j - 1] && b.charAt(j - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n            }\n        return dp[a.length()][b.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isInterleave(\"aabcc\", \"dbbca\", \"aadbbcbcac\") + \" \" + isInterleave(\"aabcc\", \"dbbca\", \"aadbbbaccc\") + \" \" + isInterleave(\"\", \"\", \"\"));\n    }\n}"
        },
        {
          "from": "s1",
          "to": "cell",
          "label": "c from s1",
          "note": "\"aadbbc\".",
          "kind": "ok",
          "vars": {
            "i": 3,
            "j": 3
          },
          "code": "public class Main {\n    static boolean isInterleave(String a, String b, String c) {\n        if (a.length() + b.length() != c.length()) return false;\n        boolean[][] dp = new boolean[a.length() + 1][b.length() + 1];\n        dp[0][0] = true;\n        for (int i = 0; i <= a.length(); i++)\n            for (int j = 0; j <= b.length(); j++) {\n                if (i > 0 && dp[i - 1][j] && a.charAt(i - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n                if (j > 0 && dp[i][j - 1] && b.charAt(j - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n            }\n        return dp[a.length()][b.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isInterleave(\"aabcc\", \"dbbca\", \"aadbbcbcac\") + \" \" + isInterleave(\"aabcc\", \"dbbca\", \"aadbbbaccc\") + \" \" + isInterleave(\"\", \"\", \"\"));\n    }\n}"
        },
        {
          "from": "s2",
          "to": "cell",
          "label": "mix the rest",
          "note": "Where both strings offer the same char, the table keeps both options open.",
          "vars": {
            "i": 4,
            "j": 5
          },
          "code": "public class Main {\n    static boolean isInterleave(String a, String b, String c) {\n        if (a.length() + b.length() != c.length()) return false;\n        boolean[][] dp = new boolean[a.length() + 1][b.length() + 1];\n        dp[0][0] = true;\n        for (int i = 0; i <= a.length(); i++)\n            for (int j = 0; j <= b.length(); j++) {\n                if (i > 0 && dp[i - 1][j] && a.charAt(i - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n                if (j > 0 && dp[i][j - 1] && b.charAt(j - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n            }\n        return dp[a.length()][b.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isInterleave(\"aabcc\", \"dbbca\", \"aadbbcbcac\") + \" \" + isInterleave(\"aabcc\", \"dbbca\", \"aadbbbaccc\") + \" \" + isInterleave(\"\", \"\", \"\"));\n    }\n}"
        },
        {
          "from": "cell",
          "to": "ans",
          "label": "true",
          "note": "dp[5][5] is reachable.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean isInterleave(String a, String b, String c) {\n        if (a.length() + b.length() != c.length()) return false;\n        boolean[][] dp = new boolean[a.length() + 1][b.length() + 1];\n        dp[0][0] = true;\n        for (int i = 0; i <= a.length(); i++)\n            for (int j = 0; j <= b.length(); j++) {\n                if (i > 0 && dp[i - 1][j] && a.charAt(i - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n                if (j > 0 && dp[i][j - 1] && b.charAt(j - 1) == c.charAt(i + j - 1)) dp[i][j] = true;\n            }\n        return dp[a.length()][b.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isInterleave(\"aabcc\", \"dbbca\", \"aadbbcbcac\") + \" \" + isInterleave(\"aabcc\", \"dbbca\", \"aadbbbaccc\") + \" \" + isInterleave(\"\", \"\", \"\"));\n    }\n}"
        }
      ]
    }
  ]
};
