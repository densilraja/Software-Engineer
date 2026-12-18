FLOWS["dsa-dp-1d/decode-ways"] = {
  "title": "Decode Ways",
  "nodes": [
    {
      "id": "one",
      "label": "one digit",
      "sub": "s[i-1] != 0",
      "icon": "1️⃣",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "two",
      "label": "two digits",
      "sub": "10..26",
      "icon": "🔟",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "dp",
      "label": "dp[i]",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "ways",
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
          "from": "one",
          "to": "dp",
          "label": "\"2\" → 1",
          "note": "\"226\": dp[1] = 1.",
          "vars": {
            "i": 1,
            "ways": 1
          },
          "code": "public class Main {\n    static int numDecodings(String s) {\n        int prev2 = 1, prev1 = s.charAt(0) == '0' ? 0 : 1;     // dp[0], dp[1]\n        for (int i = 2; i <= s.length(); i++) {\n            int cur = 0;\n            if (s.charAt(i - 1) != '0') cur += prev1;\n            int two = Integer.parseInt(s.substring(i - 2, i));\n            if (two >= 10 && two <= 26) cur += prev2;\n            prev2 = prev1; prev1 = cur;\n        }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDecodings(\"12\") + \" \" + numDecodings(\"226\") + \" \" + numDecodings(\"06\") + \" \" + numDecodings(\"11106\"));\n    }\n}"
        },
        {
          "from": "one",
          "to": "dp",
          "label": "\"2\" + dp[1]",
          "note": "One-digit path: 1.",
          "vars": {
            "i": 2
          },
          "code": "public class Main {\n    static int numDecodings(String s) {\n        int prev2 = 1, prev1 = s.charAt(0) == '0' ? 0 : 1;     // dp[0], dp[1]\n        for (int i = 2; i <= s.length(); i++) {\n            int cur = 0;\n            if (s.charAt(i - 1) != '0') cur += prev1;\n            int two = Integer.parseInt(s.substring(i - 2, i));\n            if (two >= 10 && two <= 26) cur += prev2;\n            prev2 = prev1; prev1 = cur;\n        }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDecodings(\"12\") + \" \" + numDecodings(\"226\") + \" \" + numDecodings(\"06\") + \" \" + numDecodings(\"11106\"));\n    }\n}"
        },
        {
          "from": "two",
          "to": "dp",
          "label": "\"22\" + dp[0]",
          "note": "Two-digit path: 1. dp[2] = 2.",
          "kind": "ok",
          "vars": {
            "i": 2,
            "ways": 2
          },
          "code": "public class Main {\n    static int numDecodings(String s) {\n        int prev2 = 1, prev1 = s.charAt(0) == '0' ? 0 : 1;     // dp[0], dp[1]\n        for (int i = 2; i <= s.length(); i++) {\n            int cur = 0;\n            if (s.charAt(i - 1) != '0') cur += prev1;\n            int two = Integer.parseInt(s.substring(i - 2, i));\n            if (two >= 10 && two <= 26) cur += prev2;\n            prev2 = prev1; prev1 = cur;\n        }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDecodings(\"12\") + \" \" + numDecodings(\"226\") + \" \" + numDecodings(\"06\") + \" \" + numDecodings(\"11106\"));\n    }\n}"
        },
        {
          "from": "two",
          "to": "dp",
          "label": "\"6\" + \"26\"",
          "note": "dp[3] = dp[2] + dp[1] = 3.",
          "kind": "ok",
          "vars": {
            "i": 3,
            "ways": 3
          },
          "code": "public class Main {\n    static int numDecodings(String s) {\n        int prev2 = 1, prev1 = s.charAt(0) == '0' ? 0 : 1;     // dp[0], dp[1]\n        for (int i = 2; i <= s.length(); i++) {\n            int cur = 0;\n            if (s.charAt(i - 1) != '0') cur += prev1;\n            int two = Integer.parseInt(s.substring(i - 2, i));\n            if (two >= 10 && two <= 26) cur += prev2;\n            prev2 = prev1; prev1 = cur;\n        }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDecodings(\"12\") + \" \" + numDecodings(\"226\") + \" \" + numDecodings(\"06\") + \" \" + numDecodings(\"11106\"));\n    }\n}"
        },
        {
          "from": "dp",
          "to": "ans",
          "label": "3",
          "note": "BBF, BZ, VF.",
          "kind": "ok",
          "code": "public class Main {\n    static int numDecodings(String s) {\n        int prev2 = 1, prev1 = s.charAt(0) == '0' ? 0 : 1;     // dp[0], dp[1]\n        for (int i = 2; i <= s.length(); i++) {\n            int cur = 0;\n            if (s.charAt(i - 1) != '0') cur += prev1;\n            int two = Integer.parseInt(s.substring(i - 2, i));\n            if (two >= 10 && two <= 26) cur += prev2;\n            prev2 = prev1; prev1 = cur;\n        }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numDecodings(\"12\") + \" \" + numDecodings(\"226\") + \" \" + numDecodings(\"06\") + \" \" + numDecodings(\"11106\"));\n    }\n}"
        }
      ]
    }
  ]
};
