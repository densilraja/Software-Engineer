FLOWS["dsa-math-matrix/multiply-strings"] = {
  "title": "Multiply Strings",
  "nodes": [
    {
      "id": "i",
      "label": "digit of a",
      "sub": "",
      "icon": "🅰️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "j",
      "label": "digit of b",
      "sub": "",
      "icon": "🅱️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "pos",
      "label": "positions i+j, i+j+1",
      "sub": "",
      "icon": "📍",
      "x": 150,
      "y": 390,
      "w": 220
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
          "from": "i",
          "to": "pos",
          "label": "3 × 6 = 18",
          "note": "\"123\" × \"456\": res[5] = 8, res[4] += 1.",
          "vars": {
            "res": "[0,0,0,0,1,8]"
          },
          "code": "public class Main {\n    static String multiply(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[] res = new int[m + n];\n        for (int i = m - 1; i >= 0; i--)\n            for (int j = n - 1; j >= 0; j--) {\n                int mul = (a.charAt(i) - '0') * (b.charAt(j) - '0') + res[i + j + 1];\n                res[i + j + 1] = mul % 10;\n                res[i + j] += mul / 10;\n            }\n        StringBuilder sb = new StringBuilder();\n        for (int d : res) if (!(sb.length() == 0 && d == 0)) sb.append(d);\n        return sb.length() == 0 ? \"0\" : sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(multiply(\"2\", \"3\") + \" \" + multiply(\"123\", \"456\") + \" \" + multiply(\"0\", \"9999\") + \" \" + multiply(\"99999999999\", \"99999999999\"));\n    }\n}"
        },
        {
          "from": "j",
          "to": "pos",
          "label": "3 × 5, 3 × 4",
          "note": "Row for digit 3 done: 1368.",
          "vars": {
            "res": "[0,0,1,3,6,8]"
          },
          "code": "public class Main {\n    static String multiply(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[] res = new int[m + n];\n        for (int i = m - 1; i >= 0; i--)\n            for (int j = n - 1; j >= 0; j--) {\n                int mul = (a.charAt(i) - '0') * (b.charAt(j) - '0') + res[i + j + 1];\n                res[i + j + 1] = mul % 10;\n                res[i + j] += mul / 10;\n            }\n        StringBuilder sb = new StringBuilder();\n        for (int d : res) if (!(sb.length() == 0 && d == 0)) sb.append(d);\n        return sb.length() == 0 ? \"0\" : sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(multiply(\"2\", \"3\") + \" \" + multiply(\"123\", \"456\") + \" \" + multiply(\"0\", \"9999\") + \" \" + multiply(\"99999999999\", \"99999999999\"));\n    }\n}"
        },
        {
          "from": "i",
          "to": "pos",
          "label": "digit 2 row",
          "note": "Adds 912 shifted one place.",
          "vars": {
            "res": "[0,1,0,4,8,8]"
          },
          "code": "public class Main {\n    static String multiply(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[] res = new int[m + n];\n        for (int i = m - 1; i >= 0; i--)\n            for (int j = n - 1; j >= 0; j--) {\n                int mul = (a.charAt(i) - '0') * (b.charAt(j) - '0') + res[i + j + 1];\n                res[i + j + 1] = mul % 10;\n                res[i + j] += mul / 10;\n            }\n        StringBuilder sb = new StringBuilder();\n        for (int d : res) if (!(sb.length() == 0 && d == 0)) sb.append(d);\n        return sb.length() == 0 ? \"0\" : sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(multiply(\"2\", \"3\") + \" \" + multiply(\"123\", \"456\") + \" \" + multiply(\"0\", \"9999\") + \" \" + multiply(\"99999999999\", \"99999999999\"));\n    }\n}"
        },
        {
          "from": "i",
          "to": "pos",
          "label": "digit 1 row",
          "note": "Adds 456 shifted two places.",
          "kind": "ok",
          "vars": {
            "res": "[0,5,6,0,8,8]"
          },
          "code": "public class Main {\n    static String multiply(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[] res = new int[m + n];\n        for (int i = m - 1; i >= 0; i--)\n            for (int j = n - 1; j >= 0; j--) {\n                int mul = (a.charAt(i) - '0') * (b.charAt(j) - '0') + res[i + j + 1];\n                res[i + j + 1] = mul % 10;\n                res[i + j] += mul / 10;\n            }\n        StringBuilder sb = new StringBuilder();\n        for (int d : res) if (!(sb.length() == 0 && d == 0)) sb.append(d);\n        return sb.length() == 0 ? \"0\" : sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(multiply(\"2\", \"3\") + \" \" + multiply(\"123\", \"456\") + \" \" + multiply(\"0\", \"9999\") + \" \" + multiply(\"99999999999\", \"99999999999\"));\n    }\n}"
        },
        {
          "from": "pos",
          "to": "ans",
          "label": "\"56088\"",
          "note": "Skip the leading zero.",
          "kind": "ok",
          "code": "public class Main {\n    static String multiply(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[] res = new int[m + n];\n        for (int i = m - 1; i >= 0; i--)\n            for (int j = n - 1; j >= 0; j--) {\n                int mul = (a.charAt(i) - '0') * (b.charAt(j) - '0') + res[i + j + 1];\n                res[i + j + 1] = mul % 10;\n                res[i + j] += mul / 10;\n            }\n        StringBuilder sb = new StringBuilder();\n        for (int d : res) if (!(sb.length() == 0 && d == 0)) sb.append(d);\n        return sb.length() == 0 ? \"0\" : sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(multiply(\"2\", \"3\") + \" \" + multiply(\"123\", \"456\") + \" \" + multiply(\"0\", \"9999\") + \" \" + multiply(\"99999999999\", \"99999999999\"));\n    }\n}"
        }
      ]
    }
  ]
};
