FLOWS["dsa-dp-1d/palindromic-substrings"] = {
  "title": "Palindromic Substrings",
  "nodes": [
    {
      "id": "c",
      "label": "centre",
      "sub": "",
      "icon": "🎯",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "ex",
      "label": "expand",
      "sub": "",
      "icon": "↔️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cnt",
      "label": "count",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "total",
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
          "from": "c",
          "to": "ex",
          "label": "'a' at 0",
          "note": "\"aaa\": a.",
          "vars": {
            "count": 1
          },
          "code": "public class Main {\n    static int countSubstrings(String s) {\n        int count = 0;\n        for (int c = 0; c < 2 * s.length() - 1; c++) {\n            int l = c / 2, r = l + c % 2;\n            while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { count++; l--; r++; }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countSubstrings(\"abc\") + \" \" + countSubstrings(\"aaa\") + \" \" + countSubstrings(\"abba\"));\n    }\n}"
        },
        {
          "from": "c",
          "to": "ex",
          "label": "gap 0|1",
          "note": "aa.",
          "vars": {
            "count": 2
          },
          "code": "public class Main {\n    static int countSubstrings(String s) {\n        int count = 0;\n        for (int c = 0; c < 2 * s.length() - 1; c++) {\n            int l = c / 2, r = l + c % 2;\n            while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { count++; l--; r++; }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countSubstrings(\"abc\") + \" \" + countSubstrings(\"aaa\") + \" \" + countSubstrings(\"abba\"));\n    }\n}"
        },
        {
          "from": "c",
          "to": "ex",
          "label": "'a' at 1",
          "note": "a, then aaa.",
          "kind": "ok",
          "vars": {
            "count": 4
          },
          "code": "public class Main {\n    static int countSubstrings(String s) {\n        int count = 0;\n        for (int c = 0; c < 2 * s.length() - 1; c++) {\n            int l = c / 2, r = l + c % 2;\n            while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { count++; l--; r++; }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countSubstrings(\"abc\") + \" \" + countSubstrings(\"aaa\") + \" \" + countSubstrings(\"abba\"));\n    }\n}"
        },
        {
          "from": "c",
          "to": "ex",
          "label": "gap 1|2, 'a' at 2",
          "note": "aa, a.",
          "kind": "ok",
          "vars": {
            "count": 6
          },
          "code": "public class Main {\n    static int countSubstrings(String s) {\n        int count = 0;\n        for (int c = 0; c < 2 * s.length() - 1; c++) {\n            int l = c / 2, r = l + c % 2;\n            while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { count++; l--; r++; }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countSubstrings(\"abc\") + \" \" + countSubstrings(\"aaa\") + \" \" + countSubstrings(\"abba\"));\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "ans",
          "label": "6",
          "note": "Every centre counted.",
          "kind": "ok",
          "code": "public class Main {\n    static int countSubstrings(String s) {\n        int count = 0;\n        for (int c = 0; c < 2 * s.length() - 1; c++) {\n            int l = c / 2, r = l + c % 2;\n            while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { count++; l--; r++; }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countSubstrings(\"abc\") + \" \" + countSubstrings(\"aaa\") + \" \" + countSubstrings(\"abba\"));\n    }\n}"
        }
      ]
    }
  ]
};
