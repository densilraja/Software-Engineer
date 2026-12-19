FLOWS["dsa-sliding-window/find-all-anagrams"] = {
  "title": "Find All Anagrams in a String",
  "nodes": [
    {
      "id": "need",
      "label": "counts of p",
      "sub": "a1 b1 c1",
      "icon": "🎯",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "win",
      "label": "window counts (size 3)",
      "sub": "",
      "icon": "🪟",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "chk",
      "label": "equal?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "Answer",
      "sub": "",
      "icon": "📋",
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
          "from": "win",
          "to": "chk",
          "label": "\"cba\"",
          "note": "\"cbaebabacd\": the first window has a1 b1 c1.",
          "kind": "ok",
          "vars": {
            "start": 0,
            "found": "[0]"
          },
          "code": "public class Main {\n    static List<Integer> findAnagrams(String s, String p) {\n        List<Integer> res = new ArrayList<>();\n        if (p.length() > s.length()) return res;\n        int[] need = new int[26], win = new int[26];\n        for (char c : p.toCharArray()) need[c - 'a']++;\n        int m = p.length();\n        for (int i = 0; i < s.length(); i++) {\n            win[s.charAt(i) - 'a']++;\n            if (i >= m) win[s.charAt(i - m) - 'a']--;\n            if (i >= m - 1 && Arrays.equals(need, win)) res.add(i - m + 1);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findAnagrams(\"cbaebabacd\", \"abc\"));\n        System.out.println(findAnagrams(\"abab\", \"ab\"));\n    }\n}"
        },
        {
          "from": "win",
          "to": "chk",
          "label": "\"bae\"",
          "note": "'e' entered, 'c' left: no match.",
          "kind": "warn",
          "vars": {
            "start": 1
          },
          "code": "public class Main {\n    static List<Integer> findAnagrams(String s, String p) {\n        List<Integer> res = new ArrayList<>();\n        if (p.length() > s.length()) return res;\n        int[] need = new int[26], win = new int[26];\n        for (char c : p.toCharArray()) need[c - 'a']++;\n        int m = p.length();\n        for (int i = 0; i < s.length(); i++) {\n            win[s.charAt(i) - 'a']++;\n            if (i >= m) win[s.charAt(i - m) - 'a']--;\n            if (i >= m - 1 && Arrays.equals(need, win)) res.add(i - m + 1);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findAnagrams(\"cbaebabacd\", \"abc\"));\n        System.out.println(findAnagrams(\"abab\", \"ab\"));\n    }\n}"
        },
        {
          "at": "win",
          "label": "\"aeb\" \"eba\" \"bab\" \"aba\"",
          "note": "None of these match.",
          "kind": "warn",
          "vars": {
            "start": 5
          },
          "code": "public class Main {\n    static List<Integer> findAnagrams(String s, String p) {\n        List<Integer> res = new ArrayList<>();\n        if (p.length() > s.length()) return res;\n        int[] need = new int[26], win = new int[26];\n        for (char c : p.toCharArray()) need[c - 'a']++;\n        int m = p.length();\n        for (int i = 0; i < s.length(); i++) {\n            win[s.charAt(i) - 'a']++;\n            if (i >= m) win[s.charAt(i - m) - 'a']--;\n            if (i >= m - 1 && Arrays.equals(need, win)) res.add(i - m + 1);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findAnagrams(\"cbaebabacd\", \"abc\"));\n        System.out.println(findAnagrams(\"abab\", \"ab\"));\n    }\n}"
        },
        {
          "from": "win",
          "to": "chk",
          "label": "\"bac\"",
          "note": "'c' entered: a1 b1 c1 again.",
          "kind": "ok",
          "vars": {
            "start": 6,
            "found": "[0, 6]"
          },
          "code": "public class Main {\n    static List<Integer> findAnagrams(String s, String p) {\n        List<Integer> res = new ArrayList<>();\n        if (p.length() > s.length()) return res;\n        int[] need = new int[26], win = new int[26];\n        for (char c : p.toCharArray()) need[c - 'a']++;\n        int m = p.length();\n        for (int i = 0; i < s.length(); i++) {\n            win[s.charAt(i) - 'a']++;\n            if (i >= m) win[s.charAt(i - m) - 'a']--;\n            if (i >= m - 1 && Arrays.equals(need, win)) res.add(i - m + 1);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findAnagrams(\"cbaebabacd\", \"abc\"));\n        System.out.println(findAnagrams(\"abab\", \"ab\"));\n    }\n}"
        },
        {
          "from": "chk",
          "to": "ans",
          "label": "[0, 6]",
          "note": "The last window \"acd\" does not match.",
          "kind": "ok",
          "code": "public class Main {\n    static List<Integer> findAnagrams(String s, String p) {\n        List<Integer> res = new ArrayList<>();\n        if (p.length() > s.length()) return res;\n        int[] need = new int[26], win = new int[26];\n        for (char c : p.toCharArray()) need[c - 'a']++;\n        int m = p.length();\n        for (int i = 0; i < s.length(); i++) {\n            win[s.charAt(i) - 'a']++;\n            if (i >= m) win[s.charAt(i - m) - 'a']--;\n            if (i >= m - 1 && Arrays.equals(need, win)) res.add(i - m + 1);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findAnagrams(\"cbaebabacd\", \"abc\"));\n        System.out.println(findAnagrams(\"abab\", \"ab\"));\n    }\n}"
        }
      ]
    }
  ]
};
