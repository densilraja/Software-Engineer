FLOWS["dsa-backtracking/letter-combinations-phone"] = {
  "title": "Letter Combinations of a Phone Number",
  "nodes": [
    {
      "id": "dig",
      "label": "digit i",
      "sub": "",
      "icon": "☎️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "let",
      "label": "letters of digit",
      "sub": "",
      "icon": "🔤",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "rec",
      "label": "recurse i + 1",
      "sub": "",
      "icon": "⬇️",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "out",
      "label": "combinations",
      "sub": "",
      "icon": "📋",
      "x": 850,
      "y": 390,
      "w": 148
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "dig",
          "to": "let",
          "label": "2 → a, b, c",
          "note": "\"23\": first digit.",
          "vars": {
            "sb": "a"
          },
          "code": "public class Main {\n    static final String[] KEYS = {\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\n\n    static List<String> letterCombinations(String digits) {\n        List<String> out = new ArrayList<>();\n        if (!digits.isEmpty()) go(digits, 0, new StringBuilder(), out);\n        return out;\n    }\n    static void go(String d, int i, StringBuilder sb, List<String> out) {\n        if (i == d.length()) { out.add(sb.toString()); return; }\n        for (char c : KEYS[d.charAt(i) - '0'].toCharArray()) {\n            sb.append(c);\n            go(d, i + 1, sb, out);\n            sb.setLength(sb.length() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(letterCombinations(\"23\"));\n        System.out.println(letterCombinations(\"\") + \" \" + letterCombinations(\"79\").size());\n    }\n}"
        },
        {
          "from": "let",
          "to": "rec",
          "label": "3 → d, e, f",
          "note": "ad, ae, af.",
          "kind": "ok",
          "vars": {
            "sb": "af",
            "count": 3
          },
          "code": "public class Main {\n    static final String[] KEYS = {\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\n\n    static List<String> letterCombinations(String digits) {\n        List<String> out = new ArrayList<>();\n        if (!digits.isEmpty()) go(digits, 0, new StringBuilder(), out);\n        return out;\n    }\n    static void go(String d, int i, StringBuilder sb, List<String> out) {\n        if (i == d.length()) { out.add(sb.toString()); return; }\n        for (char c : KEYS[d.charAt(i) - '0'].toCharArray()) {\n            sb.append(c);\n            go(d, i + 1, sb, out);\n            sb.setLength(sb.length() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(letterCombinations(\"23\"));\n        System.out.println(letterCombinations(\"\") + \" \" + letterCombinations(\"79\").size());\n    }\n}"
        },
        {
          "from": "rec",
          "to": "let",
          "label": "back to b",
          "note": "bd, be, bf.",
          "kind": "ok",
          "vars": {
            "sb": "bf",
            "count": 6
          },
          "code": "public class Main {\n    static final String[] KEYS = {\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\n\n    static List<String> letterCombinations(String digits) {\n        List<String> out = new ArrayList<>();\n        if (!digits.isEmpty()) go(digits, 0, new StringBuilder(), out);\n        return out;\n    }\n    static void go(String d, int i, StringBuilder sb, List<String> out) {\n        if (i == d.length()) { out.add(sb.toString()); return; }\n        for (char c : KEYS[d.charAt(i) - '0'].toCharArray()) {\n            sb.append(c);\n            go(d, i + 1, sb, out);\n            sb.setLength(sb.length() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(letterCombinations(\"23\"));\n        System.out.println(letterCombinations(\"\") + \" \" + letterCombinations(\"79\").size());\n    }\n}"
        },
        {
          "from": "rec",
          "to": "out",
          "label": "c → cd, ce, cf",
          "note": "3 × 3 = 9.",
          "kind": "ok",
          "vars": {
            "count": 9
          },
          "code": "public class Main {\n    static final String[] KEYS = {\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\n\n    static List<String> letterCombinations(String digits) {\n        List<String> out = new ArrayList<>();\n        if (!digits.isEmpty()) go(digits, 0, new StringBuilder(), out);\n        return out;\n    }\n    static void go(String d, int i, StringBuilder sb, List<String> out) {\n        if (i == d.length()) { out.add(sb.toString()); return; }\n        for (char c : KEYS[d.charAt(i) - '0'].toCharArray()) {\n            sb.append(c);\n            go(d, i + 1, sb, out);\n            sb.setLength(sb.length() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(letterCombinations(\"23\"));\n        System.out.println(letterCombinations(\"\") + \" \" + letterCombinations(\"79\").size());\n    }\n}"
        }
      ]
    }
  ]
};
