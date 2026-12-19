FLOWS["dsa-strings/reverse-string"] = {
  "title": "Reverse String",
  "nodes": [
    {
      "id": "l",
      "label": "left index",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "swap",
      "label": "swap s[l], s[r]",
      "sub": "",
      "icon": "🔄",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "r",
      "label": "right index",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "Result",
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
          "from": "l",
          "to": "swap",
          "label": "h ↔ o",
          "note": "Swap the ends of \"hello\".",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 4,
            "s": "oellh"
          },
          "code": "public class Main {\n    static void reverseString(char[] s) {\n        int l = 0, r = s.length - 1;\n        while (l < r) {\n            char t = s[l];\n            s[l++] = s[r];\n            s[r--] = t;\n        }\n    }\n\n    public static void main(String[] args) {\n        char[] a = {'h', 'e', 'l', 'l', 'o'};\n        reverseString(a);\n        System.out.println(new String(a));\n        char[] b = {'H', 'a', 'n', 'n', 'a', 'h'};\n        reverseString(b);\n        System.out.println(new String(b));\n    }\n}"
        },
        {
          "from": "r",
          "to": "swap",
          "label": "e ↔ l",
          "note": "Move both inwards and swap again.",
          "kind": "ok",
          "vars": {
            "l": 1,
            "r": 3,
            "s": "olleh"
          },
          "code": "public class Main {\n    static void reverseString(char[] s) {\n        int l = 0, r = s.length - 1;\n        while (l < r) {\n            char t = s[l];\n            s[l++] = s[r];\n            s[r--] = t;\n        }\n    }\n\n    public static void main(String[] args) {\n        char[] a = {'h', 'e', 'l', 'l', 'o'};\n        reverseString(a);\n        System.out.println(new String(a));\n        char[] b = {'H', 'a', 'n', 'n', 'a', 'h'};\n        reverseString(b);\n        System.out.println(new String(b));\n    }\n}"
        },
        {
          "at": "swap",
          "label": "l = r = 2",
          "note": "The pointers meet at the middle 'l', so stop.",
          "vars": {
            "l": 2,
            "r": 2
          },
          "code": "public class Main {\n    static void reverseString(char[] s) {\n        int l = 0, r = s.length - 1;\n        while (l < r) {\n            char t = s[l];\n            s[l++] = s[r];\n            s[r--] = t;\n        }\n    }\n\n    public static void main(String[] args) {\n        char[] a = {'h', 'e', 'l', 'l', 'o'};\n        reverseString(a);\n        System.out.println(new String(a));\n        char[] b = {'H', 'a', 'n', 'n', 'a', 'h'};\n        reverseString(b);\n        System.out.println(new String(b));\n    }\n}"
        },
        {
          "from": "swap",
          "to": "ans",
          "label": "\"olleh\"",
          "note": "Two swaps for five characters.",
          "kind": "ok",
          "code": "public class Main {\n    static void reverseString(char[] s) {\n        int l = 0, r = s.length - 1;\n        while (l < r) {\n            char t = s[l];\n            s[l++] = s[r];\n            s[r--] = t;\n        }\n    }\n\n    public static void main(String[] args) {\n        char[] a = {'h', 'e', 'l', 'l', 'o'};\n        reverseString(a);\n        System.out.println(new String(a));\n        char[] b = {'H', 'a', 'n', 'n', 'a', 'h'};\n        reverseString(b);\n        System.out.println(new String(b));\n    }\n}"
        }
      ]
    }
  ]
};
