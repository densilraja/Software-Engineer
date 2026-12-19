FLOWS["dsa-strings/reverse-words"] = {
  "title": "Reverse Words in a String",
  "nodes": [
    {
      "id": "i",
      "label": "index i (from the end)",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 230
    },
    {
      "id": "word",
      "label": "current word",
      "sub": "",
      "icon": "🔤",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "sb",
      "label": "StringBuilder",
      "sub": "",
      "icon": "🧱",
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
          "at": "i",
          "label": "skip 2 spaces",
          "note": "\"  hello world  \": trailing spaces are skipped.",
          "vars": {
            "i": 12
          },
          "code": "public class Main {\n    static String reverseWords(String s) {\n        StringBuilder sb = new StringBuilder();\n        int i = s.length() - 1;\n        while (i >= 0) {\n            while (i >= 0 && s.charAt(i) == ' ') i--;      // skip spaces\n            if (i < 0) break;\n            int end = i;\n            while (i >= 0 && s.charAt(i) != ' ') i--;      // find word start\n            if (sb.length() > 0) sb.append(' ');\n            sb.append(s, i + 1, end + 1);\n        }\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + reverseWords(\"the sky is blue\") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"  hello world  \") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"a good   example\") + \"\\\"\");\n    }\n}"
        },
        {
          "from": "i",
          "to": "word",
          "label": "\"world\"",
          "note": "Walk left until a space: the word is s[8..12].",
          "vars": {
            "word": "world"
          },
          "code": "public class Main {\n    static String reverseWords(String s) {\n        StringBuilder sb = new StringBuilder();\n        int i = s.length() - 1;\n        while (i >= 0) {\n            while (i >= 0 && s.charAt(i) == ' ') i--;      // skip spaces\n            if (i < 0) break;\n            int end = i;\n            while (i >= 0 && s.charAt(i) != ' ') i--;      // find word start\n            if (sb.length() > 0) sb.append(' ');\n            sb.append(s, i + 1, end + 1);\n        }\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + reverseWords(\"the sky is blue\") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"  hello world  \") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"a good   example\") + \"\\\"\");\n    }\n}"
        },
        {
          "from": "word",
          "to": "sb",
          "label": "append",
          "note": "First word, so no space before it.",
          "kind": "ok",
          "vars": {
            "sb": "world"
          },
          "code": "public class Main {\n    static String reverseWords(String s) {\n        StringBuilder sb = new StringBuilder();\n        int i = s.length() - 1;\n        while (i >= 0) {\n            while (i >= 0 && s.charAt(i) == ' ') i--;      // skip spaces\n            if (i < 0) break;\n            int end = i;\n            while (i >= 0 && s.charAt(i) != ' ') i--;      // find word start\n            if (sb.length() > 0) sb.append(' ');\n            sb.append(s, i + 1, end + 1);\n        }\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + reverseWords(\"the sky is blue\") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"  hello world  \") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"a good   example\") + \"\\\"\");\n    }\n}"
        },
        {
          "from": "i",
          "to": "word",
          "label": "\"hello\"",
          "note": "Skip the space, read the next word.",
          "vars": {
            "word": "hello"
          },
          "code": "public class Main {\n    static String reverseWords(String s) {\n        StringBuilder sb = new StringBuilder();\n        int i = s.length() - 1;\n        while (i >= 0) {\n            while (i >= 0 && s.charAt(i) == ' ') i--;      // skip spaces\n            if (i < 0) break;\n            int end = i;\n            while (i >= 0 && s.charAt(i) != ' ') i--;      // find word start\n            if (sb.length() > 0) sb.append(' ');\n            sb.append(s, i + 1, end + 1);\n        }\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + reverseWords(\"the sky is blue\") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"  hello world  \") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"a good   example\") + \"\\\"\");\n    }\n}"
        },
        {
          "from": "word",
          "to": "sb",
          "label": "append ' hello'",
          "note": "One space, then the word.",
          "kind": "ok",
          "vars": {
            "sb": "world hello"
          },
          "code": "public class Main {\n    static String reverseWords(String s) {\n        StringBuilder sb = new StringBuilder();\n        int i = s.length() - 1;\n        while (i >= 0) {\n            while (i >= 0 && s.charAt(i) == ' ') i--;      // skip spaces\n            if (i < 0) break;\n            int end = i;\n            while (i >= 0 && s.charAt(i) != ' ') i--;      // find word start\n            if (sb.length() > 0) sb.append(' ');\n            sb.append(s, i + 1, end + 1);\n        }\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + reverseWords(\"the sky is blue\") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"  hello world  \") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"a good   example\") + \"\\\"\");\n    }\n}"
        },
        {
          "from": "sb",
          "to": "ans",
          "label": "\"world hello\"",
          "note": "Leading spaces are skipped and the loop ends.",
          "kind": "ok",
          "code": "public class Main {\n    static String reverseWords(String s) {\n        StringBuilder sb = new StringBuilder();\n        int i = s.length() - 1;\n        while (i >= 0) {\n            while (i >= 0 && s.charAt(i) == ' ') i--;      // skip spaces\n            if (i < 0) break;\n            int end = i;\n            while (i >= 0 && s.charAt(i) != ' ') i--;      // find word start\n            if (sb.length() > 0) sb.append(' ');\n            sb.append(s, i + 1, end + 1);\n        }\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"\\\"\" + reverseWords(\"the sky is blue\") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"  hello world  \") + \"\\\"\");\n        System.out.println(\"\\\"\" + reverseWords(\"a good   example\") + \"\\\"\");\n    }\n}"
        }
      ]
    }
  ]
};
