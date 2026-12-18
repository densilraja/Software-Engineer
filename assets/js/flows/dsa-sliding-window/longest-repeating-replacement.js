FLOWS["dsa-sliding-window/longest-repeating-replacement"] = {
  "title": "Longest Repeating Character Replacement",
  "nodes": [
    {
      "id": "r",
      "label": "right adds letter",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 193
    },
    {
      "id": "cnt",
      "label": "counts + maxCount",
      "sub": "",
      "icon": "📊",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "l",
      "label": "left shrinks",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "best length",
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
          "from": "r",
          "to": "cnt",
          "label": "AABA",
          "note": "\"AABABBA\", k = 1: window [0..3], A = 3, need 4 - 3 = 1 change.",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 3,
            "maxCount": 3,
            "best": 4
          },
          "code": "public class Main {\n    static int characterReplacement(String s, int k) {\n        int[] count = new int[26];\n        int l = 0, maxCount = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            maxCount = Math.max(maxCount, ++count[s.charAt(r) - 'A']);\n            while (r - l + 1 - maxCount > k) {\n                count[s.charAt(l) - 'A']--;\n                l++;\n            }\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(characterReplacement(\"ABAB\", 2));\n        System.out.println(characterReplacement(\"AABABBA\", 1));\n    }\n}"
        },
        {
          "from": "r",
          "to": "cnt",
          "label": "AABAB",
          "note": "Length 5, need 5 - 3 = 2 > k.",
          "kind": "err",
          "vars": {
            "r": 4
          },
          "code": "public class Main {\n    static int characterReplacement(String s, int k) {\n        int[] count = new int[26];\n        int l = 0, maxCount = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            maxCount = Math.max(maxCount, ++count[s.charAt(r) - 'A']);\n            while (r - l + 1 - maxCount > k) {\n                count[s.charAt(l) - 'A']--;\n                l++;\n            }\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(characterReplacement(\"ABAB\", 2));\n        System.out.println(characterReplacement(\"AABABBA\", 1));\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "l",
          "label": "drop 'A'",
          "note": "Shrink: window ABAB, still length 4.",
          "kind": "warn",
          "vars": {
            "l": 1
          },
          "code": "public class Main {\n    static int characterReplacement(String s, int k) {\n        int[] count = new int[26];\n        int l = 0, maxCount = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            maxCount = Math.max(maxCount, ++count[s.charAt(r) - 'A']);\n            while (r - l + 1 - maxCount > k) {\n                count[s.charAt(l) - 'A']--;\n                l++;\n            }\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(characterReplacement(\"ABAB\", 2));\n        System.out.println(characterReplacement(\"AABABBA\", 1));\n    }\n}"
        },
        {
          "from": "r",
          "to": "cnt",
          "label": "ABABB",
          "note": "B = 3 now, need 5 - 3 = 2 > k, shrink again.",
          "kind": "warn",
          "vars": {
            "l": 2,
            "r": 5,
            "maxCount": 3
          },
          "code": "public class Main {\n    static int characterReplacement(String s, int k) {\n        int[] count = new int[26];\n        int l = 0, maxCount = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            maxCount = Math.max(maxCount, ++count[s.charAt(r) - 'A']);\n            while (r - l + 1 - maxCount > k) {\n                count[s.charAt(l) - 'A']--;\n                l++;\n            }\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(characterReplacement(\"ABAB\", 2));\n        System.out.println(characterReplacement(\"AABABBA\", 1));\n    }\n}"
        },
        {
          "from": "r",
          "to": "cnt",
          "label": "BABBA",
          "note": "Length 5 needs 2 changes: shrink to ABBA.",
          "kind": "warn",
          "vars": {
            "l": 3,
            "r": 6
          },
          "code": "public class Main {\n    static int characterReplacement(String s, int k) {\n        int[] count = new int[26];\n        int l = 0, maxCount = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            maxCount = Math.max(maxCount, ++count[s.charAt(r) - 'A']);\n            while (r - l + 1 - maxCount > k) {\n                count[s.charAt(l) - 'A']--;\n                l++;\n            }\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(characterReplacement(\"ABAB\", 2));\n        System.out.println(characterReplacement(\"AABABBA\", 1));\n    }\n}"
        },
        {
          "from": "l",
          "to": "ans",
          "label": "4",
          "note": "Best window length stays 4 (for example AABA → AAAA).",
          "kind": "ok",
          "vars": {
            "best": 4
          },
          "code": "public class Main {\n    static int characterReplacement(String s, int k) {\n        int[] count = new int[26];\n        int l = 0, maxCount = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            maxCount = Math.max(maxCount, ++count[s.charAt(r) - 'A']);\n            while (r - l + 1 - maxCount > k) {\n                count[s.charAt(l) - 'A']--;\n                l++;\n            }\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(characterReplacement(\"ABAB\", 2));\n        System.out.println(characterReplacement(\"AABABBA\", 1));\n    }\n}"
        }
      ]
    }
  ]
};
