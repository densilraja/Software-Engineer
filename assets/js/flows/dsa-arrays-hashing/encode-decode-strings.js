FLOWS["dsa-arrays-hashing/encode-decode-strings"] = {
  "title": "Encode and Decode Strings",
  "nodes": [
    {
      "id": "enc",
      "label": "\"4#lint0#3#a#b\"",
      "sub": "",
      "icon": "📦",
      "x": 150,
      "y": 130,
      "w": 175
    },
    {
      "id": "len",
      "label": "read digits to '#'",
      "sub": "",
      "icon": "🔢",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "take",
      "label": "take len chars",
      "sub": "",
      "icon": "✂️",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "out",
      "label": "result list",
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
          "from": "enc",
          "to": "len",
          "label": "\"4\"",
          "note": "Read the length before the first '#'.",
          "vars": {
            "i": 0,
            "len": 4
          },
          "code": "public class Main {\n    static String encode(List<String> strs) {\n        StringBuilder sb = new StringBuilder();\n        for (String s : strs) sb.append(s.length()).append('#').append(s);\n        return sb.toString();\n    }\n\n    static List<String> decode(String s) {\n        List<String> out = new ArrayList<>();\n        int i = 0;\n        while (i < s.length()) {\n            int hash = s.indexOf('#', i);\n            int len = Integer.parseInt(s.substring(i, hash));\n            out.add(s.substring(hash + 1, hash + 1 + len));\n            i = hash + 1 + len;\n        }\n        return out;\n    }\n\n    public static void main(String[] args) {\n        List<String> in = List.of(\"lint\", \"code\", \"\", \"a#b\");\n        String enc = encode(in);\n        System.out.println(enc);\n        System.out.println(decode(enc));\n        System.out.println(decode(enc).equals(in));\n    }\n}"
        },
        {
          "from": "len",
          "to": "take",
          "label": "lint",
          "note": "Take exactly 4 characters.",
          "kind": "ok",
          "vars": {
            "i": 6
          },
          "code": "public class Main {\n    static String encode(List<String> strs) {\n        StringBuilder sb = new StringBuilder();\n        for (String s : strs) sb.append(s.length()).append('#').append(s);\n        return sb.toString();\n    }\n\n    static List<String> decode(String s) {\n        List<String> out = new ArrayList<>();\n        int i = 0;\n        while (i < s.length()) {\n            int hash = s.indexOf('#', i);\n            int len = Integer.parseInt(s.substring(i, hash));\n            out.add(s.substring(hash + 1, hash + 1 + len));\n            i = hash + 1 + len;\n        }\n        return out;\n    }\n\n    public static void main(String[] args) {\n        List<String> in = List.of(\"lint\", \"code\", \"\", \"a#b\");\n        String enc = encode(in);\n        System.out.println(enc);\n        System.out.println(decode(enc));\n        System.out.println(decode(enc).equals(in));\n    }\n}"
        },
        {
          "from": "len",
          "to": "take",
          "label": "len 0 → \"\"",
          "note": "An empty string is preserved.",
          "kind": "ok",
          "vars": {
            "i": 8
          },
          "code": "public class Main {\n    static String encode(List<String> strs) {\n        StringBuilder sb = new StringBuilder();\n        for (String s : strs) sb.append(s.length()).append('#').append(s);\n        return sb.toString();\n    }\n\n    static List<String> decode(String s) {\n        List<String> out = new ArrayList<>();\n        int i = 0;\n        while (i < s.length()) {\n            int hash = s.indexOf('#', i);\n            int len = Integer.parseInt(s.substring(i, hash));\n            out.add(s.substring(hash + 1, hash + 1 + len));\n            i = hash + 1 + len;\n        }\n        return out;\n    }\n\n    public static void main(String[] args) {\n        List<String> in = List.of(\"lint\", \"code\", \"\", \"a#b\");\n        String enc = encode(in);\n        System.out.println(enc);\n        System.out.println(decode(enc));\n        System.out.println(decode(enc).equals(in));\n    }\n}"
        },
        {
          "from": "len",
          "to": "take",
          "label": "len 3 → \"a#b\"",
          "note": "The '#' inside the data is fine: we never search for it.",
          "kind": "ok",
          "vars": {
            "i": 13
          },
          "code": "public class Main {\n    static String encode(List<String> strs) {\n        StringBuilder sb = new StringBuilder();\n        for (String s : strs) sb.append(s.length()).append('#').append(s);\n        return sb.toString();\n    }\n\n    static List<String> decode(String s) {\n        List<String> out = new ArrayList<>();\n        int i = 0;\n        while (i < s.length()) {\n            int hash = s.indexOf('#', i);\n            int len = Integer.parseInt(s.substring(i, hash));\n            out.add(s.substring(hash + 1, hash + 1 + len));\n            i = hash + 1 + len;\n        }\n        return out;\n    }\n\n    public static void main(String[] args) {\n        List<String> in = List.of(\"lint\", \"code\", \"\", \"a#b\");\n        String enc = encode(in);\n        System.out.println(enc);\n        System.out.println(decode(enc));\n        System.out.println(decode(enc).equals(in));\n    }\n}"
        },
        {
          "from": "take",
          "to": "out",
          "label": "[lint, , a#b]",
          "note": "Decoded exactly.",
          "kind": "ok",
          "code": "public class Main {\n    static String encode(List<String> strs) {\n        StringBuilder sb = new StringBuilder();\n        for (String s : strs) sb.append(s.length()).append('#').append(s);\n        return sb.toString();\n    }\n\n    static List<String> decode(String s) {\n        List<String> out = new ArrayList<>();\n        int i = 0;\n        while (i < s.length()) {\n            int hash = s.indexOf('#', i);\n            int len = Integer.parseInt(s.substring(i, hash));\n            out.add(s.substring(hash + 1, hash + 1 + len));\n            i = hash + 1 + len;\n        }\n        return out;\n    }\n\n    public static void main(String[] args) {\n        List<String> in = List.of(\"lint\", \"code\", \"\", \"a#b\");\n        String enc = encode(in);\n        System.out.println(enc);\n        System.out.println(decode(enc));\n        System.out.println(decode(enc).equals(in));\n    }\n}"
        }
      ]
    }
  ]
};
