FLOWS["dsa-stack/valid-parentheses"] = {
  "title": "Valid Parentheses",
  "nodes": [
    {
      "id": "c",
      "label": "next char",
      "sub": "",
      "icon": "🔤",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "st",
      "label": "stack of expected closers",
      "sub": "",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "chk",
      "label": "match top?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "result",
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
          "to": "st",
          "label": "'{' → push '}'",
          "note": "\"{[]}\": remember what must close it.",
          "vars": {
            "c": "{",
            "stack": "[}]"
          },
          "code": "public class Main {\n    static boolean isValid(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') st.push(')');\n            else if (c == '[') st.push(']');\n            else if (c == '{') st.push('}');\n            else if (st.isEmpty() || st.pop() != c) return false;\n        }\n        return st.isEmpty();\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()[]{}\", \"(]\", \"([)]\", \"{[]}\"})\n            System.out.println(s + \" \" + isValid(s));\n    }\n}"
        },
        {
          "from": "c",
          "to": "st",
          "label": "'[' → push ']'",
          "note": "Nested opener.",
          "vars": {
            "c": "[",
            "stack": "[}, ]]"
          },
          "code": "public class Main {\n    static boolean isValid(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') st.push(')');\n            else if (c == '[') st.push(']');\n            else if (c == '{') st.push('}');\n            else if (st.isEmpty() || st.pop() != c) return false;\n        }\n        return st.isEmpty();\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()[]{}\", \"(]\", \"([)]\", \"{[]}\"})\n            System.out.println(s + \" \" + isValid(s));\n    }\n}"
        },
        {
          "from": "c",
          "to": "chk",
          "label": "']' == top",
          "note": "Pop ']' and it matches.",
          "kind": "ok",
          "vars": {
            "c": "]",
            "stack": "[}]"
          },
          "code": "public class Main {\n    static boolean isValid(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') st.push(')');\n            else if (c == '[') st.push(']');\n            else if (c == '{') st.push('}');\n            else if (st.isEmpty() || st.pop() != c) return false;\n        }\n        return st.isEmpty();\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()[]{}\", \"(]\", \"([)]\", \"{[]}\"})\n            System.out.println(s + \" \" + isValid(s));\n    }\n}"
        },
        {
          "from": "c",
          "to": "chk",
          "label": "'}' == top",
          "note": "Pop '}' and it matches.",
          "kind": "ok",
          "vars": {
            "c": "}",
            "stack": "[]"
          },
          "code": "public class Main {\n    static boolean isValid(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') st.push(')');\n            else if (c == '[') st.push(']');\n            else if (c == '{') st.push('}');\n            else if (st.isEmpty() || st.pop() != c) return false;\n        }\n        return st.isEmpty();\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()[]{}\", \"(]\", \"([)]\", \"{[]}\"})\n            System.out.println(s + \" \" + isValid(s));\n    }\n}"
        },
        {
          "from": "chk",
          "to": "ans",
          "label": "true",
          "note": "Stack is empty at the end.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean isValid(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') st.push(')');\n            else if (c == '[') st.push(']');\n            else if (c == '{') st.push('}');\n            else if (st.isEmpty() || st.pop() != c) return false;\n        }\n        return st.isEmpty();\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"()[]{}\", \"(]\", \"([)]\", \"{[]}\"})\n            System.out.println(s + \" \" + isValid(s));\n    }\n}"
        }
      ]
    }
  ]
};
