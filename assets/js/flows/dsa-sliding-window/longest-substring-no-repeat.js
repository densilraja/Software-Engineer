FLOWS["dsa-sliding-window/longest-substring-no-repeat"] = {
  "title": "Longest Substring Without Repeating Characters",
  "nodes": [
    {
      "id": "r",
      "label": "right reads s[r]",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 184
    },
    {
      "id": "map",
      "label": "last index map",
      "sub": "",
      "icon": "🗂️",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "l",
      "label": "left jumps",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 140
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
          "to": "map",
          "label": "a, b, c",
          "note": "\"abcabcbb\": first three chars are new.",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 2,
            "window": "abc",
            "best": 3
          },
          "code": "public class Main {\n    static int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> last = new HashMap<>();\n        int l = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (last.containsKey(c)) l = Math.max(l, last.get(c) + 1);\n            last.put(c, r);\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLongestSubstring(\"abcabcbb\"));\n        System.out.println(lengthOfLongestSubstring(\"bbbbb\"));\n        System.out.println(lengthOfLongestSubstring(\"pwwkew\"));\n    }\n}"
        },
        {
          "from": "r",
          "to": "map",
          "label": "'a' seen at 0",
          "note": "Repeat found inside the window.",
          "kind": "warn",
          "vars": {
            "r": 3
          },
          "code": "public class Main {\n    static int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> last = new HashMap<>();\n        int l = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (last.containsKey(c)) l = Math.max(l, last.get(c) + 1);\n            last.put(c, r);\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLongestSubstring(\"abcabcbb\"));\n        System.out.println(lengthOfLongestSubstring(\"bbbbb\"));\n        System.out.println(lengthOfLongestSubstring(\"pwwkew\"));\n    }\n}"
        },
        {
          "from": "map",
          "to": "l",
          "label": "l = 0 + 1 = 1",
          "note": "Jump left past the old 'a'.",
          "kind": "ok",
          "vars": {
            "l": 1,
            "window": "bca"
          },
          "code": "public class Main {\n    static int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> last = new HashMap<>();\n        int l = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (last.containsKey(c)) l = Math.max(l, last.get(c) + 1);\n            last.put(c, r);\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLongestSubstring(\"abcabcbb\"));\n        System.out.println(lengthOfLongestSubstring(\"bbbbb\"));\n        System.out.println(lengthOfLongestSubstring(\"pwwkew\"));\n    }\n}"
        },
        {
          "from": "r",
          "to": "map",
          "label": "'b' seen at 1",
          "note": "Same again: l = 2, window \"cab\".",
          "kind": "warn",
          "vars": {
            "l": 2,
            "r": 4,
            "window": "cab"
          },
          "code": "public class Main {\n    static int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> last = new HashMap<>();\n        int l = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (last.containsKey(c)) l = Math.max(l, last.get(c) + 1);\n            last.put(c, r);\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLongestSubstring(\"abcabcbb\"));\n        System.out.println(lengthOfLongestSubstring(\"bbbbb\"));\n        System.out.println(lengthOfLongestSubstring(\"pwwkew\"));\n    }\n}"
        },
        {
          "from": "r",
          "to": "map",
          "label": "'b' seen at 4",
          "note": "At r = 6, l jumps to 5, window \"cb\".",
          "kind": "warn",
          "vars": {
            "l": 5,
            "r": 6,
            "window": "cb"
          },
          "code": "public class Main {\n    static int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> last = new HashMap<>();\n        int l = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (last.containsKey(c)) l = Math.max(l, last.get(c) + 1);\n            last.put(c, r);\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLongestSubstring(\"abcabcbb\"));\n        System.out.println(lengthOfLongestSubstring(\"bbbbb\"));\n        System.out.println(lengthOfLongestSubstring(\"pwwkew\"));\n    }\n}"
        },
        {
          "from": "l",
          "to": "ans",
          "label": "best = 3",
          "note": "No window ever beats length 3.",
          "kind": "ok",
          "vars": {
            "best": 3
          },
          "code": "public class Main {\n    static int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> last = new HashMap<>();\n        int l = 0, best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (last.containsKey(c)) l = Math.max(l, last.get(c) + 1);\n            last.put(c, r);\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLongestSubstring(\"abcabcbb\"));\n        System.out.println(lengthOfLongestSubstring(\"bbbbb\"));\n        System.out.println(lengthOfLongestSubstring(\"pwwkew\"));\n    }\n}"
        }
      ]
    }
  ]
};
