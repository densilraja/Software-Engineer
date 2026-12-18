FLOWS["dsa-dp-2d/distinct-subsequences"] = {
  "title": "Distinct Subsequences",
  "nodes": [
    {
      "id": "ch",
      "label": "s[i-1]",
      "sub": "",
      "icon": "🔤",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "skip",
      "label": "skip it",
      "sub": "dp[i-1][j]",
      "icon": "⏭️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "use",
      "label": "use it",
      "sub": "dp[i-1][j-1]",
      "icon": "✅",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "dp[t]",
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
          "from": "ch",
          "to": "use",
          "label": "b",
          "note": "\"babgbag\", \"bag\": dp = [1,1,0,0].",
          "vars": {
            "dp": "[1,1,0,0]"
          },
          "code": "public class Main {\n    static int numDistinct(String s, String t) {\n        long[] dp = new long[t.length() + 1];\n        dp[0] = 1;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = t.length(); j >= 1; j--)\n                if (s.charAt(i - 1) == t.charAt(j - 1)) dp[j] += dp[j - 1];\n        return (int) dp[t.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDistinct(\"rabbbit\", \"rabbit\") + \" \" + numDistinct(\"babgbag\", \"bag\"));\n    }\n}"
        },
        {
          "from": "ch",
          "to": "use",
          "label": "a",
          "note": "\"ba\" once.",
          "vars": {
            "dp": "[1,1,1,0]"
          },
          "code": "public class Main {\n    static int numDistinct(String s, String t) {\n        long[] dp = new long[t.length() + 1];\n        dp[0] = 1;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = t.length(); j >= 1; j--)\n                if (s.charAt(i - 1) == t.charAt(j - 1)) dp[j] += dp[j - 1];\n        return (int) dp[t.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDistinct(\"rabbbit\", \"rabbit\") + \" \" + numDistinct(\"babgbag\", \"bag\"));\n    }\n}"
        },
        {
          "from": "ch",
          "to": "use",
          "label": "b",
          "note": "Another b start.",
          "vars": {
            "dp": "[1,2,1,0]"
          },
          "code": "public class Main {\n    static int numDistinct(String s, String t) {\n        long[] dp = new long[t.length() + 1];\n        dp[0] = 1;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = t.length(); j >= 1; j--)\n                if (s.charAt(i - 1) == t.charAt(j - 1)) dp[j] += dp[j - 1];\n        return (int) dp[t.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDistinct(\"rabbbit\", \"rabbit\") + \" \" + numDistinct(\"babgbag\", \"bag\"));\n    }\n}"
        },
        {
          "from": "ch",
          "to": "use",
          "label": "g",
          "note": "\"bag\" once.",
          "kind": "ok",
          "vars": {
            "dp": "[1,2,1,1]"
          },
          "code": "public class Main {\n    static int numDistinct(String s, String t) {\n        long[] dp = new long[t.length() + 1];\n        dp[0] = 1;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = t.length(); j >= 1; j--)\n                if (s.charAt(i - 1) == t.charAt(j - 1)) dp[j] += dp[j - 1];\n        return (int) dp[t.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDistinct(\"rabbbit\", \"rabbit\") + \" \" + numDistinct(\"babgbag\", \"bag\"));\n    }\n}"
        },
        {
          "from": "ch",
          "to": "use",
          "label": "b, a, g",
          "note": "b → [1,3,1,1], a → [1,3,4,1], g → [1,3,4,5].",
          "kind": "ok",
          "vars": {
            "dp": "[1,3,4,5]"
          },
          "code": "public class Main {\n    static int numDistinct(String s, String t) {\n        long[] dp = new long[t.length() + 1];\n        dp[0] = 1;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = t.length(); j >= 1; j--)\n                if (s.charAt(i - 1) == t.charAt(j - 1)) dp[j] += dp[j - 1];\n        return (int) dp[t.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDistinct(\"rabbbit\", \"rabbit\") + \" \" + numDistinct(\"babgbag\", \"bag\"));\n    }\n}"
        }
      ]
    }
  ]
};
