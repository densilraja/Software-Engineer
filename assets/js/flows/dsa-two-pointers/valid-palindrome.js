FLOWS["dsa-two-pointers/valid-palindrome"] = {
  "title": "Valid Palindrome",
  "nodes": [
    {
      "id": "l",
      "label": "left",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "cmp",
      "label": "compare lowercase",
      "sub": "",
      "icon": "⚖️",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "r",
      "label": "right",
      "sub": "",
      "icon": "➡️",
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
          "from": "l",
          "to": "cmp",
          "label": "'r' vs 'r'",
          "note": "\"race a car\": first and last letters match.",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 9
          },
          "code": "public class Main {\n    static boolean isPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;\n            l++; r--;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(\"A man, a plan, a canal: Panama\"));\n        System.out.println(isPalindrome(\"race a car\"));\n        System.out.println(isPalindrome(\" \"));\n    }\n}"
        },
        {
          "from": "r",
          "to": "cmp",
          "label": "'a' vs 'a'",
          "note": "Next pair matches.",
          "kind": "ok",
          "vars": {
            "l": 1,
            "r": 8
          },
          "code": "public class Main {\n    static boolean isPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;\n            l++; r--;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(\"A man, a plan, a canal: Panama\"));\n        System.out.println(isPalindrome(\"race a car\"));\n        System.out.println(isPalindrome(\" \"));\n    }\n}"
        },
        {
          "from": "l",
          "to": "cmp",
          "label": "'c' vs 'c'",
          "note": "Still matching.",
          "kind": "ok",
          "vars": {
            "l": 2,
            "r": 7
          },
          "code": "public class Main {\n    static boolean isPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;\n            l++; r--;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(\"A man, a plan, a canal: Panama\"));\n        System.out.println(isPalindrome(\"race a car\"));\n        System.out.println(isPalindrome(\" \"));\n    }\n}"
        },
        {
          "at": "r",
          "label": "skip ' '",
          "note": "Spaces are skipped.",
          "vars": {
            "r": 5
          },
          "code": "public class Main {\n    static boolean isPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;\n            l++; r--;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(\"A man, a plan, a canal: Panama\"));\n        System.out.println(isPalindrome(\"race a car\"));\n        System.out.println(isPalindrome(\" \"));\n    }\n}"
        },
        {
          "from": "l",
          "to": "cmp",
          "label": "'e' vs 'a'",
          "note": "Mismatch.",
          "kind": "err",
          "vars": {
            "l": 3,
            "r": 5
          },
          "code": "public class Main {\n    static boolean isPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;\n            l++; r--;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(\"A man, a plan, a canal: Panama\"));\n        System.out.println(isPalindrome(\"race a car\"));\n        System.out.println(isPalindrome(\" \"));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "false",
          "note": "Not a palindrome.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean isPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;\n            l++; r--;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(\"A man, a plan, a canal: Panama\"));\n        System.out.println(isPalindrome(\"race a car\"));\n        System.out.println(isPalindrome(\" \"));\n    }\n}"
        }
      ]
    }
  ]
};
