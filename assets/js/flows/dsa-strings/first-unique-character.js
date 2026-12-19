FLOWS["dsa-strings/first-unique-character"] = {
  "title": "First Unique Character in a String",
  "nodes": [
    {
      "id": "s",
      "label": "\"loveleetcode\"",
      "sub": "",
      "icon": "🔤",
      "x": 150,
      "y": 130,
      "w": 166
    },
    {
      "id": "cnt",
      "label": "int[26] counts",
      "sub": "pass 1",
      "icon": "🧮",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "scan",
      "label": "scan in order",
      "sub": "pass 2",
      "icon": "🔍",
      "x": 150,
      "y": 390,
      "w": 157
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
          "label": "count all letters",
          "note": "l=2, o=2, v=1, e=4, t=1, c=1, d=1.",
          "vars": {
            "count[l]": 2,
            "count[v]": 1
          },
          "code": "public class Main {\n    static int firstUniqChar(String s) {\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;\n        for (int i = 0; i < s.length(); i++)\n            if (count[s.charAt(i) - 'a'] == 1) return i;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(firstUniqChar(\"leetcode\"));\n        System.out.println(firstUniqChar(\"loveleetcode\"));\n        System.out.println(firstUniqChar(\"aabb\"));\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "scan",
          "label": "i = 0: 'l'",
          "note": "'l' appears twice, skip.",
          "kind": "warn",
          "vars": {
            "i": 0
          },
          "code": "public class Main {\n    static int firstUniqChar(String s) {\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;\n        for (int i = 0; i < s.length(); i++)\n            if (count[s.charAt(i) - 'a'] == 1) return i;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(firstUniqChar(\"leetcode\"));\n        System.out.println(firstUniqChar(\"loveleetcode\"));\n        System.out.println(firstUniqChar(\"aabb\"));\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "scan",
          "label": "i = 1: 'o'",
          "note": "'o' appears twice, skip.",
          "kind": "warn",
          "vars": {
            "i": 1
          },
          "code": "public class Main {\n    static int firstUniqChar(String s) {\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;\n        for (int i = 0; i < s.length(); i++)\n            if (count[s.charAt(i) - 'a'] == 1) return i;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(firstUniqChar(\"leetcode\"));\n        System.out.println(firstUniqChar(\"loveleetcode\"));\n        System.out.println(firstUniqChar(\"aabb\"));\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "scan",
          "label": "i = 2: 'v'",
          "note": "'v' appears once.",
          "kind": "ok",
          "vars": {
            "i": 2
          },
          "code": "public class Main {\n    static int firstUniqChar(String s) {\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;\n        for (int i = 0; i < s.length(); i++)\n            if (count[s.charAt(i) - 'a'] == 1) return i;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(firstUniqChar(\"leetcode\"));\n        System.out.println(firstUniqChar(\"loveleetcode\"));\n        System.out.println(firstUniqChar(\"aabb\"));\n    }\n}"
        },
        {
          "from": "scan",
          "to": "ans",
          "label": "return 2",
          "note": "The first unique character is at index 2.",
          "kind": "ok",
          "code": "public class Main {\n    static int firstUniqChar(String s) {\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;\n        for (int i = 0; i < s.length(); i++)\n            if (count[s.charAt(i) - 'a'] == 1) return i;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(firstUniqChar(\"leetcode\"));\n        System.out.println(firstUniqChar(\"loveleetcode\"));\n        System.out.println(firstUniqChar(\"aabb\"));\n    }\n}"
        }
      ]
    }
  ]
};
