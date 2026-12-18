FLOWS["dsa-dp-1d/longest-palindromic-substring"] = {
  "title": "Longest Palindromic Substring",
  "nodes": [
    {
      "id": "c",
      "label": "centre",
      "sub": "char or gap",
      "icon": "🎯",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "ex",
      "label": "expand l--, r++",
      "sub": "",
      "icon": "↔️",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "best",
      "label": "longest so far",
      "sub": "",
      "icon": "🏆",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "ans",
      "label": "answer",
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
          "label": "centre 'a' (i=1)",
          "note": "\"babad\": b-a-b matches.",
          "kind": "ok",
          "vars": {
            "centre": 1,
            "best": "bab"
          },
          "code": "public class Main {\n    static int lo, len;\n    static void expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        if (r - l - 1 > len) { lo = l + 1; len = r - l - 1; }\n    }\n    static String longestPalindrome(String s) {\n        lo = 0; len = 0;\n        for (int i = 0; i < s.length(); i++) { expand(s, i, i); expand(s, i, i + 1); }\n        return s.substring(lo, lo + len);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestPalindrome(\"babad\") + \" \" + longestPalindrome(\"cbbd\") + \" \" + longestPalindrome(\"forgeeksskeegfor\"));\n    }\n}"
        },
        {
          "from": "ex",
          "to": "best",
          "label": "\"bab\"",
          "note": "Length 3.",
          "kind": "ok",
          "code": "public class Main {\n    static int lo, len;\n    static void expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        if (r - l - 1 > len) { lo = l + 1; len = r - l - 1; }\n    }\n    static String longestPalindrome(String s) {\n        lo = 0; len = 0;\n        for (int i = 0; i < s.length(); i++) { expand(s, i, i); expand(s, i, i + 1); }\n        return s.substring(lo, lo + len);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestPalindrome(\"babad\") + \" \" + longestPalindrome(\"cbbd\") + \" \" + longestPalindrome(\"forgeeksskeegfor\"));\n    }\n}"
        },
        {
          "from": "c",
          "to": "ex",
          "label": "centre 'b' (i=2)",
          "note": "\"aba\" also length 3, not longer.",
          "vars": {
            "centre": 2
          },
          "code": "public class Main {\n    static int lo, len;\n    static void expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        if (r - l - 1 > len) { lo = l + 1; len = r - l - 1; }\n    }\n    static String longestPalindrome(String s) {\n        lo = 0; len = 0;\n        for (int i = 0; i < s.length(); i++) { expand(s, i, i); expand(s, i, i + 1); }\n        return s.substring(lo, lo + len);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestPalindrome(\"babad\") + \" \" + longestPalindrome(\"cbbd\") + \" \" + longestPalindrome(\"forgeeksskeegfor\"));\n    }\n}"
        },
        {
          "from": "c",
          "to": "ex",
          "label": "gaps",
          "note": "No two equal neighbours, so no even palindromes.",
          "kind": "err",
          "code": "public class Main {\n    static int lo, len;\n    static void expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        if (r - l - 1 > len) { lo = l + 1; len = r - l - 1; }\n    }\n    static String longestPalindrome(String s) {\n        lo = 0; len = 0;\n        for (int i = 0; i < s.length(); i++) { expand(s, i, i); expand(s, i, i + 1); }\n        return s.substring(lo, lo + len);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestPalindrome(\"babad\") + \" \" + longestPalindrome(\"cbbd\") + \" \" + longestPalindrome(\"forgeeksskeegfor\"));\n    }\n}"
        },
        {
          "from": "best",
          "to": "ans",
          "label": "\"bab\"",
          "note": "First longest found.",
          "kind": "ok",
          "code": "public class Main {\n    static int lo, len;\n    static void expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        if (r - l - 1 > len) { lo = l + 1; len = r - l - 1; }\n    }\n    static String longestPalindrome(String s) {\n        lo = 0; len = 0;\n        for (int i = 0; i < s.length(); i++) { expand(s, i, i); expand(s, i, i + 1); }\n        return s.substring(lo, lo + len);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestPalindrome(\"babad\") + \" \" + longestPalindrome(\"cbbd\") + \" \" + longestPalindrome(\"forgeeksskeegfor\"));\n    }\n}"
        }
      ]
    }
  ]
};
