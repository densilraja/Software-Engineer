FLOWS["dsa-sliding-window/max-vowels-substring"] = {
  "title": "Maximum Number of Vowels in a Substring of Given Length",
  "nodes": [
    {
      "id": "in",
      "label": "char entering",
      "sub": "",
      "icon": "➕",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "win",
      "label": "window (k = 3)",
      "sub": "",
      "icon": "🪟",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "out",
      "label": "char leaving",
      "sub": "",
      "icon": "➖",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "Answer",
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
          "at": "win",
          "label": "\"abc\"",
          "note": "\"abciiidef\": the first window has one vowel.",
          "vars": {
            "count": 1,
            "best": 1
          },
          "code": "public class Main {\n    static boolean isVowel(char c) { return \"aeiou\".indexOf(c) >= 0; }\n\n    static int maxVowels(String s, int k) {\n        int count = 0;\n        for (int i = 0; i < k; i++) if (isVowel(s.charAt(i))) count++;\n        int best = count;\n        for (int i = k; i < s.length(); i++) {\n            if (isVowel(s.charAt(i))) count++;\n            if (isVowel(s.charAt(i - k))) count--;\n            best = Math.max(best, count);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxVowels(\"abciiidef\", 3));\n        System.out.println(maxVowels(\"aeiou\", 2));\n        System.out.println(maxVowels(\"leetcode\", 3));\n    }\n}"
        },
        {
          "from": "in",
          "to": "win",
          "label": "+'i', -'a'",
          "note": "A vowel enters and a vowel leaves.",
          "vars": {
            "window": "bci",
            "count": 1
          },
          "code": "public class Main {\n    static boolean isVowel(char c) { return \"aeiou\".indexOf(c) >= 0; }\n\n    static int maxVowels(String s, int k) {\n        int count = 0;\n        for (int i = 0; i < k; i++) if (isVowel(s.charAt(i))) count++;\n        int best = count;\n        for (int i = k; i < s.length(); i++) {\n            if (isVowel(s.charAt(i))) count++;\n            if (isVowel(s.charAt(i - k))) count--;\n            best = Math.max(best, count);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxVowels(\"abciiidef\", 3));\n        System.out.println(maxVowels(\"aeiou\", 2));\n        System.out.println(maxVowels(\"leetcode\", 3));\n    }\n}"
        },
        {
          "from": "in",
          "to": "win",
          "label": "+'i', -'b'",
          "note": "Vowel in, consonant out.",
          "kind": "ok",
          "vars": {
            "window": "cii",
            "count": 2,
            "best": 2
          },
          "code": "public class Main {\n    static boolean isVowel(char c) { return \"aeiou\".indexOf(c) >= 0; }\n\n    static int maxVowels(String s, int k) {\n        int count = 0;\n        for (int i = 0; i < k; i++) if (isVowel(s.charAt(i))) count++;\n        int best = count;\n        for (int i = k; i < s.length(); i++) {\n            if (isVowel(s.charAt(i))) count++;\n            if (isVowel(s.charAt(i - k))) count--;\n            best = Math.max(best, count);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxVowels(\"abciiidef\", 3));\n        System.out.println(maxVowels(\"aeiou\", 2));\n        System.out.println(maxVowels(\"leetcode\", 3));\n    }\n}"
        },
        {
          "from": "in",
          "to": "win",
          "label": "+'i', -'c'",
          "note": "Again.",
          "kind": "ok",
          "vars": {
            "window": "iii",
            "count": 3,
            "best": 3
          },
          "code": "public class Main {\n    static boolean isVowel(char c) { return \"aeiou\".indexOf(c) >= 0; }\n\n    static int maxVowels(String s, int k) {\n        int count = 0;\n        for (int i = 0; i < k; i++) if (isVowel(s.charAt(i))) count++;\n        int best = count;\n        for (int i = k; i < s.length(); i++) {\n            if (isVowel(s.charAt(i))) count++;\n            if (isVowel(s.charAt(i - k))) count--;\n            best = Math.max(best, count);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxVowels(\"abciiidef\", 3));\n        System.out.println(maxVowels(\"aeiou\", 2));\n        System.out.println(maxVowels(\"leetcode\", 3));\n    }\n}"
        },
        {
          "from": "win",
          "to": "ans",
          "label": "3",
          "note": "That equals k, so it cannot get any better.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean isVowel(char c) { return \"aeiou\".indexOf(c) >= 0; }\n\n    static int maxVowels(String s, int k) {\n        int count = 0;\n        for (int i = 0; i < k; i++) if (isVowel(s.charAt(i))) count++;\n        int best = count;\n        for (int i = k; i < s.length(); i++) {\n            if (isVowel(s.charAt(i))) count++;\n            if (isVowel(s.charAt(i - k))) count--;\n            best = Math.max(best, count);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxVowels(\"abciiidef\", 3));\n        System.out.println(maxVowels(\"aeiou\", 2));\n        System.out.println(maxVowels(\"leetcode\", 3));\n    }\n}"
        }
      ]
    }
  ]
};
