FLOWS["dsa-stack/generate-parentheses"] = {
  "title": "Generate Parentheses",
  "nodes": [
    {
      "id": "s",
      "label": "current string",
      "sub": "",
      "icon": "🧱",
      "x": 150,
      "y": 130,
      "w": 166
    },
    {
      "id": "open",
      "label": "add '('",
      "sub": "if open < n",
      "icon": "⤴️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "close",
      "label": "add ')'",
      "sub": "if close < open",
      "icon": "⤵️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "out",
      "label": "results",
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
          "to": "open",
          "label": "\"(((\"",
          "note": "n = 3: add '(' while allowed.",
          "vars": {
            "s": "(((",
            "open": 3,
            "close": 0,
            "found": 0
          },
          "code": "public class Main {\n    static List<String> generate(int n) {\n        List<String> out = new ArrayList<>();\n        build(new StringBuilder(), 0, 0, n, out);\n        return out;\n    }\n\n    static void build(StringBuilder sb, int open, int close, int n, List<String> out) {\n        if (sb.length() == 2 * n) { out.add(sb.toString()); return; }\n        if (open < n)     { sb.append('('); build(sb, open + 1, close, n, out); sb.setLength(sb.length() - 1); }\n        if (close < open) { sb.append(')'); build(sb, open, close + 1, n, out); sb.setLength(sb.length() - 1); }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(generate(3));\n        System.out.println(generate(1));\n    }\n}"
        },
        {
          "from": "s",
          "to": "close",
          "label": "\"((()))\"",
          "note": "Now only ')' is allowed.",
          "kind": "ok",
          "vars": {
            "s": "((()))",
            "close": 3,
            "found": 1
          },
          "code": "public class Main {\n    static List<String> generate(int n) {\n        List<String> out = new ArrayList<>();\n        build(new StringBuilder(), 0, 0, n, out);\n        return out;\n    }\n\n    static void build(StringBuilder sb, int open, int close, int n, List<String> out) {\n        if (sb.length() == 2 * n) { out.add(sb.toString()); return; }\n        if (open < n)     { sb.append('('); build(sb, open + 1, close, n, out); sb.setLength(sb.length() - 1); }\n        if (close < open) { sb.append(')'); build(sb, open, close + 1, n, out); sb.setLength(sb.length() - 1); }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(generate(3));\n        System.out.println(generate(1));\n    }\n}"
        },
        {
          "from": "s",
          "to": "close",
          "label": "back to \"((\"",
          "note": "Undo and try ')' at position 3: \"(()\".",
          "kind": "warn",
          "vars": {
            "s": "(()",
            "open": 2,
            "close": 1
          },
          "code": "public class Main {\n    static List<String> generate(int n) {\n        List<String> out = new ArrayList<>();\n        build(new StringBuilder(), 0, 0, n, out);\n        return out;\n    }\n\n    static void build(StringBuilder sb, int open, int close, int n, List<String> out) {\n        if (sb.length() == 2 * n) { out.add(sb.toString()); return; }\n        if (open < n)     { sb.append('('); build(sb, open + 1, close, n, out); sb.setLength(sb.length() - 1); }\n        if (close < open) { sb.append(')'); build(sb, open, close + 1, n, out); sb.setLength(sb.length() - 1); }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(generate(3));\n        System.out.println(generate(1));\n    }\n}"
        },
        {
          "from": "s",
          "to": "out",
          "label": "\"(()())\", \"(())()\"",
          "note": "Two more from this branch.",
          "kind": "ok",
          "vars": {
            "found": 3
          },
          "code": "public class Main {\n    static List<String> generate(int n) {\n        List<String> out = new ArrayList<>();\n        build(new StringBuilder(), 0, 0, n, out);\n        return out;\n    }\n\n    static void build(StringBuilder sb, int open, int close, int n, List<String> out) {\n        if (sb.length() == 2 * n) { out.add(sb.toString()); return; }\n        if (open < n)     { sb.append('('); build(sb, open + 1, close, n, out); sb.setLength(sb.length() - 1); }\n        if (close < open) { sb.append(')'); build(sb, open, close + 1, n, out); sb.setLength(sb.length() - 1); }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(generate(3));\n        System.out.println(generate(1));\n    }\n}"
        },
        {
          "from": "s",
          "to": "out",
          "label": "\"()(())\", \"()()()\"",
          "note": "Starting \"()\" gives the last two.",
          "kind": "ok",
          "vars": {
            "found": 5
          },
          "code": "public class Main {\n    static List<String> generate(int n) {\n        List<String> out = new ArrayList<>();\n        build(new StringBuilder(), 0, 0, n, out);\n        return out;\n    }\n\n    static void build(StringBuilder sb, int open, int close, int n, List<String> out) {\n        if (sb.length() == 2 * n) { out.add(sb.toString()); return; }\n        if (open < n)     { sb.append('('); build(sb, open + 1, close, n, out); sb.setLength(sb.length() - 1); }\n        if (close < open) { sb.append(')'); build(sb, open, close + 1, n, out); sb.setLength(sb.length() - 1); }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(generate(3));\n        System.out.println(generate(1));\n    }\n}"
        },
        {
          "from": "out",
          "to": "out",
          "label": "5 strings",
          "note": "Catalan(3) = 5.",
          "kind": "ok",
          "code": "public class Main {\n    static List<String> generate(int n) {\n        List<String> out = new ArrayList<>();\n        build(new StringBuilder(), 0, 0, n, out);\n        return out;\n    }\n\n    static void build(StringBuilder sb, int open, int close, int n, List<String> out) {\n        if (sb.length() == 2 * n) { out.add(sb.toString()); return; }\n        if (open < n)     { sb.append('('); build(sb, open + 1, close, n, out); sb.setLength(sb.length() - 1); }\n        if (close < open) { sb.append(')'); build(sb, open, close + 1, n, out); sb.setLength(sb.length() - 1); }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(generate(3));\n        System.out.println(generate(1));\n    }\n}"
        }
      ]
    }
  ]
};
