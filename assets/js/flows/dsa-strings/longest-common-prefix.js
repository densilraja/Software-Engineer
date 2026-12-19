FLOWS["dsa-strings/longest-common-prefix"] = {
  "title": "Longest Common Prefix",
  "nodes": [
    {
      "id": "col",
      "label": "column i",
      "sub": "",
      "icon": "📏",
      "x": 150,
      "y": 260,
      "w": 140
    },
    {
      "id": "cmp",
      "label": "compare all words",
      "sub": "flower / flow / flight",
      "icon": "⚖️",
      "x": 500,
      "y": 260,
      "w": 198.4
    },
    {
      "id": "ans",
      "label": "Answer",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "col",
          "to": "cmp",
          "label": "i = 0: 'f'",
          "note": "All three words have 'f'.",
          "kind": "ok",
          "vars": {
            "i": 0,
            "prefix": "f"
          },
          "code": "public class Main {\n    static String longestCommonPrefix(String[] strs) {\n        if (strs.length == 0) return \"\";\n        String first = strs[0];\n        for (int i = 0; i < first.length(); i++) {\n            char c = first.charAt(i);\n            for (int j = 1; j < strs.length; j++)\n                if (i == strs[j].length() || strs[j].charAt(i) != c) return first.substring(0, i);\n        }\n        return first;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"flower\", \"flow\", \"flight\"}) + \"\\\"\");\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"dog\", \"racecar\", \"car\"}) + \"\\\"\");\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"interview\", \"internet\", \"interval\"}) + \"\\\"\");\n    }\n}"
        },
        {
          "from": "col",
          "to": "cmp",
          "label": "i = 1: 'l'",
          "note": "All three have 'l'.",
          "kind": "ok",
          "vars": {
            "i": 1,
            "prefix": "fl"
          },
          "code": "public class Main {\n    static String longestCommonPrefix(String[] strs) {\n        if (strs.length == 0) return \"\";\n        String first = strs[0];\n        for (int i = 0; i < first.length(); i++) {\n            char c = first.charAt(i);\n            for (int j = 1; j < strs.length; j++)\n                if (i == strs[j].length() || strs[j].charAt(i) != c) return first.substring(0, i);\n        }\n        return first;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"flower\", \"flow\", \"flight\"}) + \"\\\"\");\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"dog\", \"racecar\", \"car\"}) + \"\\\"\");\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"interview\", \"internet\", \"interval\"}) + \"\\\"\");\n    }\n}"
        },
        {
          "from": "col",
          "to": "cmp",
          "label": "i = 2: 'o' vs 'i'",
          "note": "\"flight\" has 'i', a mismatch.",
          "kind": "err",
          "vars": {
            "i": 2
          },
          "code": "public class Main {\n    static String longestCommonPrefix(String[] strs) {\n        if (strs.length == 0) return \"\";\n        String first = strs[0];\n        for (int i = 0; i < first.length(); i++) {\n            char c = first.charAt(i);\n            for (int j = 1; j < strs.length; j++)\n                if (i == strs[j].length() || strs[j].charAt(i) != c) return first.substring(0, i);\n        }\n        return first;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"flower\", \"flow\", \"flight\"}) + \"\\\"\");\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"dog\", \"racecar\", \"car\"}) + \"\\\"\");\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"interview\", \"internet\", \"interval\"}) + \"\\\"\");\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "\"fl\"",
          "note": "Return the first 2 characters.",
          "kind": "ok",
          "code": "public class Main {\n    static String longestCommonPrefix(String[] strs) {\n        if (strs.length == 0) return \"\";\n        String first = strs[0];\n        for (int i = 0; i < first.length(); i++) {\n            char c = first.charAt(i);\n            for (int j = 1; j < strs.length; j++)\n                if (i == strs[j].length() || strs[j].charAt(i) != c) return first.substring(0, i);\n        }\n        return first;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"flower\", \"flow\", \"flight\"}) + \"\\\"\");\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"dog\", \"racecar\", \"car\"}) + \"\\\"\");\n        System.out.println(\"\\\"\" + longestCommonPrefix(new String[]{\"interview\", \"internet\", \"interval\"}) + \"\\\"\");\n    }\n}"
        }
      ]
    }
  ]
};
