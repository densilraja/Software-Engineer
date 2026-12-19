FLOWS["dsa-strings/string-compression"] = {
  "title": "String Compression",
  "nodes": [
    {
      "id": "read",
      "label": "read pointer",
      "sub": "measures a run",
      "icon": "📖",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "run",
      "label": "current run",
      "sub": "",
      "icon": "📦",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "write",
      "label": "write pointer",
      "sub": "",
      "icon": "✏️",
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
          "from": "read",
          "to": "run",
          "label": "'a' x 2",
          "note": "\"aabbccc\": the first run is two a's.",
          "vars": {
            "read": 2,
            "run": "a x2"
          },
          "code": "public class Main {\n    static int compress(char[] chars) {\n        int write = 0, read = 0;\n        while (read < chars.length) {\n            char c = chars[read];\n            int start = read;\n            while (read < chars.length && chars[read] == c) read++;\n            chars[write++] = c;\n            int len = read - start;\n            if (len > 1)\n                for (char d : String.valueOf(len).toCharArray()) chars[write++] = d;\n        }\n        return write;\n    }\n\n    public static void main(String[] args) {\n        char[] a = \"aabbccc\".toCharArray();\n        int n = compress(a);\n        System.out.println(n + \" \" + new String(a, 0, n));\n        char[] b = \"abbbbbbbbbbbb\".toCharArray();\n        n = compress(b);\n        System.out.println(n + \" \" + new String(b, 0, n));\n    }\n}"
        },
        {
          "from": "run",
          "to": "write",
          "label": "write 'a','2'",
          "note": "Write the char and its count.",
          "kind": "ok",
          "vars": {
            "write": 2,
            "out": "a2"
          },
          "code": "public class Main {\n    static int compress(char[] chars) {\n        int write = 0, read = 0;\n        while (read < chars.length) {\n            char c = chars[read];\n            int start = read;\n            while (read < chars.length && chars[read] == c) read++;\n            chars[write++] = c;\n            int len = read - start;\n            if (len > 1)\n                for (char d : String.valueOf(len).toCharArray()) chars[write++] = d;\n        }\n        return write;\n    }\n\n    public static void main(String[] args) {\n        char[] a = \"aabbccc\".toCharArray();\n        int n = compress(a);\n        System.out.println(n + \" \" + new String(a, 0, n));\n        char[] b = \"abbbbbbbbbbbb\".toCharArray();\n        n = compress(b);\n        System.out.println(n + \" \" + new String(b, 0, n));\n    }\n}"
        },
        {
          "from": "read",
          "to": "run",
          "label": "'b' x 2",
          "note": "Next run.",
          "vars": {
            "read": 4,
            "run": "b x2"
          },
          "code": "public class Main {\n    static int compress(char[] chars) {\n        int write = 0, read = 0;\n        while (read < chars.length) {\n            char c = chars[read];\n            int start = read;\n            while (read < chars.length && chars[read] == c) read++;\n            chars[write++] = c;\n            int len = read - start;\n            if (len > 1)\n                for (char d : String.valueOf(len).toCharArray()) chars[write++] = d;\n        }\n        return write;\n    }\n\n    public static void main(String[] args) {\n        char[] a = \"aabbccc\".toCharArray();\n        int n = compress(a);\n        System.out.println(n + \" \" + new String(a, 0, n));\n        char[] b = \"abbbbbbbbbbbb\".toCharArray();\n        n = compress(b);\n        System.out.println(n + \" \" + new String(b, 0, n));\n    }\n}"
        },
        {
          "from": "run",
          "to": "write",
          "label": "write 'b','2'",
          "note": "Write pointer still behind read pointer.",
          "kind": "ok",
          "vars": {
            "write": 4,
            "out": "a2b2"
          },
          "code": "public class Main {\n    static int compress(char[] chars) {\n        int write = 0, read = 0;\n        while (read < chars.length) {\n            char c = chars[read];\n            int start = read;\n            while (read < chars.length && chars[read] == c) read++;\n            chars[write++] = c;\n            int len = read - start;\n            if (len > 1)\n                for (char d : String.valueOf(len).toCharArray()) chars[write++] = d;\n        }\n        return write;\n    }\n\n    public static void main(String[] args) {\n        char[] a = \"aabbccc\".toCharArray();\n        int n = compress(a);\n        System.out.println(n + \" \" + new String(a, 0, n));\n        char[] b = \"abbbbbbbbbbbb\".toCharArray();\n        n = compress(b);\n        System.out.println(n + \" \" + new String(b, 0, n));\n    }\n}"
        },
        {
          "from": "read",
          "to": "run",
          "label": "'c' x 3",
          "note": "Last run.",
          "vars": {
            "read": 7,
            "run": "c x3"
          },
          "code": "public class Main {\n    static int compress(char[] chars) {\n        int write = 0, read = 0;\n        while (read < chars.length) {\n            char c = chars[read];\n            int start = read;\n            while (read < chars.length && chars[read] == c) read++;\n            chars[write++] = c;\n            int len = read - start;\n            if (len > 1)\n                for (char d : String.valueOf(len).toCharArray()) chars[write++] = d;\n        }\n        return write;\n    }\n\n    public static void main(String[] args) {\n        char[] a = \"aabbccc\".toCharArray();\n        int n = compress(a);\n        System.out.println(n + \" \" + new String(a, 0, n));\n        char[] b = \"abbbbbbbbbbbb\".toCharArray();\n        n = compress(b);\n        System.out.println(n + \" \" + new String(b, 0, n));\n    }\n}"
        },
        {
          "from": "run",
          "to": "write",
          "label": "write 'c','3'",
          "note": "Done reading.",
          "kind": "ok",
          "vars": {
            "write": 6,
            "out": "a2b2c3"
          },
          "code": "public class Main {\n    static int compress(char[] chars) {\n        int write = 0, read = 0;\n        while (read < chars.length) {\n            char c = chars[read];\n            int start = read;\n            while (read < chars.length && chars[read] == c) read++;\n            chars[write++] = c;\n            int len = read - start;\n            if (len > 1)\n                for (char d : String.valueOf(len).toCharArray()) chars[write++] = d;\n        }\n        return write;\n    }\n\n    public static void main(String[] args) {\n        char[] a = \"aabbccc\".toCharArray();\n        int n = compress(a);\n        System.out.println(n + \" \" + new String(a, 0, n));\n        char[] b = \"abbbbbbbbbbbb\".toCharArray();\n        n = compress(b);\n        System.out.println(n + \" \" + new String(b, 0, n));\n    }\n}"
        },
        {
          "from": "write",
          "to": "ans",
          "label": "return 6",
          "note": "The first 6 slots hold the answer.",
          "kind": "ok",
          "code": "public class Main {\n    static int compress(char[] chars) {\n        int write = 0, read = 0;\n        while (read < chars.length) {\n            char c = chars[read];\n            int start = read;\n            while (read < chars.length && chars[read] == c) read++;\n            chars[write++] = c;\n            int len = read - start;\n            if (len > 1)\n                for (char d : String.valueOf(len).toCharArray()) chars[write++] = d;\n        }\n        return write;\n    }\n\n    public static void main(String[] args) {\n        char[] a = \"aabbccc\".toCharArray();\n        int n = compress(a);\n        System.out.println(n + \" \" + new String(a, 0, n));\n        char[] b = \"abbbbbbbbbbbb\".toCharArray();\n        n = compress(b);\n        System.out.println(n + \" \" + new String(b, 0, n));\n    }\n}"
        }
      ]
    }
  ]
};
