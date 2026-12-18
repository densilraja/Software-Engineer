FLOWS["dsa-greedy/valid-parenthesis-string"] = {
  "title": "Valid Parenthesis String",
  "nodes": [
    {
      "id": "c",
      "label": "char",
      "sub": "",
      "icon": "🔤",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "lo",
      "label": "lo: fewest open",
      "sub": "",
      "icon": "⬇️",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "hi",
      "label": "hi: most open",
      "sub": "",
      "icon": "⬆️",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "ans",
      "label": "lo == 0?",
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
          "from": "c",
          "to": "hi",
          "label": "'('",
          "note": "\"(*))\".",
          "vars": {
            "lo": 1,
            "hi": 1
          },
          "code": "public class Main {\n    static boolean checkValidString(String s) {\n        int lo = 0, hi = 0;\n        for (char c : s.toCharArray()) {\n            if (c == '(') { lo++; hi++; }\n            else if (c == ')') { lo--; hi--; }\n            else { lo--; hi++; }\n            if (hi < 0) return false;\n            lo = Math.max(lo, 0);\n        }\n        return lo == 0;\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()\", \"(*)\", \"(*))\", \")*(\", \"((*\"}) System.out.print(checkValidString(s) + \" \");\n        System.out.println();\n    }\n}"
        },
        {
          "from": "c",
          "to": "lo",
          "label": "'*'",
          "note": "Could close, open or vanish.",
          "vars": {
            "lo": 0,
            "hi": 2
          },
          "code": "public class Main {\n    static boolean checkValidString(String s) {\n        int lo = 0, hi = 0;\n        for (char c : s.toCharArray()) {\n            if (c == '(') { lo++; hi++; }\n            else if (c == ')') { lo--; hi--; }\n            else { lo--; hi++; }\n            if (hi < 0) return false;\n            lo = Math.max(lo, 0);\n        }\n        return lo == 0;\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()\", \"(*)\", \"(*))\", \")*(\", \"((*\"}) System.out.print(checkValidString(s) + \" \");\n        System.out.println();\n    }\n}"
        },
        {
          "from": "c",
          "to": "lo",
          "label": "')'",
          "note": "lo clamps at 0.",
          "kind": "warn",
          "vars": {
            "lo": 0,
            "hi": 1
          },
          "code": "public class Main {\n    static boolean checkValidString(String s) {\n        int lo = 0, hi = 0;\n        for (char c : s.toCharArray()) {\n            if (c == '(') { lo++; hi++; }\n            else if (c == ')') { lo--; hi--; }\n            else { lo--; hi++; }\n            if (hi < 0) return false;\n            lo = Math.max(lo, 0);\n        }\n        return lo == 0;\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()\", \"(*)\", \"(*))\", \")*(\", \"((*\"}) System.out.print(checkValidString(s) + \" \");\n        System.out.println();\n    }\n}"
        },
        {
          "from": "c",
          "to": "hi",
          "label": "')'",
          "note": "hi 0, still >= 0.",
          "kind": "ok",
          "vars": {
            "lo": 0,
            "hi": 0
          },
          "code": "public class Main {\n    static boolean checkValidString(String s) {\n        int lo = 0, hi = 0;\n        for (char c : s.toCharArray()) {\n            if (c == '(') { lo++; hi++; }\n            else if (c == ')') { lo--; hi--; }\n            else { lo--; hi++; }\n            if (hi < 0) return false;\n            lo = Math.max(lo, 0);\n        }\n        return lo == 0;\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()\", \"(*)\", \"(*))\", \")*(\", \"((*\"}) System.out.print(checkValidString(s) + \" \");\n        System.out.println();\n    }\n}"
        },
        {
          "from": "lo",
          "to": "ans",
          "label": "true",
          "note": "Treat '*' as '('.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean checkValidString(String s) {\n        int lo = 0, hi = 0;\n        for (char c : s.toCharArray()) {\n            if (c == '(') { lo++; hi++; }\n            else if (c == ')') { lo--; hi--; }\n            else { lo--; hi++; }\n            if (hi < 0) return false;\n            lo = Math.max(lo, 0);\n        }\n        return lo == 0;\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()\", \"(*)\", \"(*))\", \")*(\", \"((*\"}) System.out.print(checkValidString(s) + \" \");\n        System.out.println();\n    }\n}"
        }
      ]
    }
  ]
};
