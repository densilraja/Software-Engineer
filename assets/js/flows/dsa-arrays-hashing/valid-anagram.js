FLOWS["dsa-arrays-hashing/valid-anagram"] = {
  "title": "Valid Anagram",
  "nodes": [
    {
      "id": "s",
      "label": "s = \"rat\"",
      "sub": "+1 per char",
      "icon": "➕",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "t",
      "label": "t = \"car\"",
      "sub": "-1 per char",
      "icon": "➖",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cnt",
      "label": "count[26]",
      "sub": "",
      "icon": "🧮",
      "x": 150,
      "y": 390,
      "w": 140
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
          "from": "s",
          "to": "cnt",
          "label": "r+1, a+1, t+1",
          "note": "Count the letters of s.",
          "vars": {
            "r": 1,
            "a": 1,
            "t": 1
          },
          "code": "public class Main {\n    static boolean isAnagram(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) {\n            count[s.charAt(i) - 'a']++;\n            count[t.charAt(i) - 'a']--;\n        }\n        for (int c : count) if (c != 0) return false;\n        return true;\n    }\n\n    static boolean bySorting(String s, String t) {\n        char[] a = s.toCharArray(), b = t.toCharArray();\n        Arrays.sort(a); Arrays.sort(b);\n        return Arrays.equals(a, b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isAnagram(\"anagram\", \"nagaram\"));\n        System.out.println(isAnagram(\"rat\", \"car\"));\n        System.out.println(bySorting(\"listen\", \"silent\"));\n    }\n}"
        },
        {
          "from": "t",
          "to": "cnt",
          "label": "c-1, a-1, r-1",
          "note": "Subtract the letters of t. a and r cancel out.",
          "vars": {
            "r": 0,
            "a": 0,
            "t": 1,
            "c": -1
          },
          "code": "public class Main {\n    static boolean isAnagram(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) {\n            count[s.charAt(i) - 'a']++;\n            count[t.charAt(i) - 'a']--;\n        }\n        for (int c : count) if (c != 0) return false;\n        return true;\n    }\n\n    static boolean bySorting(String s, String t) {\n        char[] a = s.toCharArray(), b = t.toCharArray();\n        Arrays.sort(a); Arrays.sort(b);\n        return Arrays.equals(a, b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isAnagram(\"anagram\", \"nagaram\"));\n        System.out.println(isAnagram(\"rat\", \"car\"));\n        System.out.println(bySorting(\"listen\", \"silent\"));\n    }\n}"
        },
        {
          "at": "cnt",
          "label": "t = 1, c = -1",
          "note": "Non-zero counts mean the letters differ.",
          "kind": "err",
          "code": "public class Main {\n    static boolean isAnagram(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) {\n            count[s.charAt(i) - 'a']++;\n            count[t.charAt(i) - 'a']--;\n        }\n        for (int c : count) if (c != 0) return false;\n        return true;\n    }\n\n    static boolean bySorting(String s, String t) {\n        char[] a = s.toCharArray(), b = t.toCharArray();\n        Arrays.sort(a); Arrays.sort(b);\n        return Arrays.equals(a, b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isAnagram(\"anagram\", \"nagaram\"));\n        System.out.println(isAnagram(\"rat\", \"car\"));\n        System.out.println(bySorting(\"listen\", \"silent\"));\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "ans",
          "label": "false",
          "note": "\"rat\" and \"car\" are not anagrams.",
          "kind": "ok",
          "vars": {
            "answer": "false"
          },
          "code": "public class Main {\n    static boolean isAnagram(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) {\n            count[s.charAt(i) - 'a']++;\n            count[t.charAt(i) - 'a']--;\n        }\n        for (int c : count) if (c != 0) return false;\n        return true;\n    }\n\n    static boolean bySorting(String s, String t) {\n        char[] a = s.toCharArray(), b = t.toCharArray();\n        Arrays.sort(a); Arrays.sort(b);\n        return Arrays.equals(a, b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isAnagram(\"anagram\", \"nagaram\"));\n        System.out.println(isAnagram(\"rat\", \"car\"));\n        System.out.println(bySorting(\"listen\", \"silent\"));\n    }\n}"
        }
      ]
    }
  ]
};
