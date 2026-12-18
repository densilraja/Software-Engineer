FLOWS["dsa-backtracking/palindrome-partitioning"] = {
  "title": "Palindrome Partitioning",
  "nodes": [
    {
      "id": "start",
      "label": "start index",
      "sub": "",
      "icon": "📍",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "cut",
      "label": "try piece s[start..end]",
      "sub": "",
      "icon": "✂️",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "pal",
      "label": "palindrome?",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "out",
      "label": "partitions",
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
          "from": "start",
          "to": "cut",
          "label": "\"a\"",
          "note": "\"aab\": first piece a.",
          "kind": "ok",
          "vars": {
            "path": "[a]"
          },
          "code": "public class Main {\n    static List<List<String>> partition(String s) {\n        List<List<String>> out = new ArrayList<>();\n        go(s, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static boolean isPal(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n    static void go(String s, int start, List<String> path, List<List<String>> out) {\n        if (start == s.length()) { out.add(new ArrayList<>(path)); return; }\n        for (int end = start; end < s.length(); end++) {\n            if (!isPal(s, start, end)) continue;\n            path.add(s.substring(start, end + 1));\n            go(s, end + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partition(\"aab\"));\n        System.out.println(partition(\"a\"));\n        System.out.println(partition(\"abba\"));\n    }\n}"
        },
        {
          "from": "cut",
          "to": "pal",
          "label": "\"a\", then \"b\"",
          "note": "[a, a, b] done.",
          "kind": "ok",
          "vars": {
            "path": "[a,a,b]",
            "count": 1
          },
          "code": "public class Main {\n    static List<List<String>> partition(String s) {\n        List<List<String>> out = new ArrayList<>();\n        go(s, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static boolean isPal(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n    static void go(String s, int start, List<String> path, List<List<String>> out) {\n        if (start == s.length()) { out.add(new ArrayList<>(path)); return; }\n        for (int end = start; end < s.length(); end++) {\n            if (!isPal(s, start, end)) continue;\n            path.add(s.substring(start, end + 1));\n            go(s, end + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partition(\"aab\"));\n        System.out.println(partition(\"a\"));\n        System.out.println(partition(\"abba\"));\n    }\n}"
        },
        {
          "from": "cut",
          "to": "pal",
          "label": "\"ab\"?",
          "note": "Not a palindrome: skip.",
          "kind": "err",
          "code": "public class Main {\n    static List<List<String>> partition(String s) {\n        List<List<String>> out = new ArrayList<>();\n        go(s, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static boolean isPal(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n    static void go(String s, int start, List<String> path, List<List<String>> out) {\n        if (start == s.length()) { out.add(new ArrayList<>(path)); return; }\n        for (int end = start; end < s.length(); end++) {\n            if (!isPal(s, start, end)) continue;\n            path.add(s.substring(start, end + 1));\n            go(s, end + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partition(\"aab\"));\n        System.out.println(partition(\"a\"));\n        System.out.println(partition(\"abba\"));\n    }\n}"
        },
        {
          "from": "start",
          "to": "cut",
          "label": "\"aa\", then \"b\"",
          "note": "[aa, b] done.",
          "kind": "ok",
          "vars": {
            "path": "[aa,b]",
            "count": 2
          },
          "code": "public class Main {\n    static List<List<String>> partition(String s) {\n        List<List<String>> out = new ArrayList<>();\n        go(s, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static boolean isPal(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n    static void go(String s, int start, List<String> path, List<List<String>> out) {\n        if (start == s.length()) { out.add(new ArrayList<>(path)); return; }\n        for (int end = start; end < s.length(); end++) {\n            if (!isPal(s, start, end)) continue;\n            path.add(s.substring(start, end + 1));\n            go(s, end + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partition(\"aab\"));\n        System.out.println(partition(\"a\"));\n        System.out.println(partition(\"abba\"));\n    }\n}"
        },
        {
          "from": "cut",
          "to": "out",
          "label": "\"aab\"?",
          "note": "Not a palindrome. Two partitions.",
          "kind": "ok",
          "code": "public class Main {\n    static List<List<String>> partition(String s) {\n        List<List<String>> out = new ArrayList<>();\n        go(s, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static boolean isPal(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n    static void go(String s, int start, List<String> path, List<List<String>> out) {\n        if (start == s.length()) { out.add(new ArrayList<>(path)); return; }\n        for (int end = start; end < s.length(); end++) {\n            if (!isPal(s, start, end)) continue;\n            path.add(s.substring(start, end + 1));\n            go(s, end + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partition(\"aab\"));\n        System.out.println(partition(\"a\"));\n        System.out.println(partition(\"abba\"));\n    }\n}"
        }
      ]
    }
  ]
};
