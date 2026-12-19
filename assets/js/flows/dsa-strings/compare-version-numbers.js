FLOWS["dsa-strings/compare-version-numbers"] = {
  "title": "Compare Version Numbers",
  "nodes": [
    {
      "id": "v1",
      "label": "version1 = 2.4",
      "sub": "",
      "icon": "📱",
      "x": 150,
      "y": 130,
      "w": 166
    },
    {
      "id": "v2",
      "label": "version2 = 2.4.1",
      "sub": "",
      "icon": "📦",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "cmp",
      "label": "compare revision",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 184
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
          "from": "v1",
          "to": "cmp",
          "label": "2 vs 2",
          "note": "First revisions are equal.",
          "kind": "ok",
          "vars": {
            "a": 2,
            "b": 2
          },
          "code": "public class Main {\n    static int compareVersion(String v1, String v2) {\n        int i = 0, j = 0;\n        while (i < v1.length() || j < v2.length()) {\n            int a = 0, b = 0;\n            while (i < v1.length() && v1.charAt(i) != '.') a = a * 10 + (v1.charAt(i++) - '0');\n            while (j < v2.length() && v2.charAt(j) != '.') b = b * 10 + (v2.charAt(j++) - '0');\n            if (a != b) return a < b ? -1 : 1;\n            i++; j++;                          // skip the dots\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(compareVersion(\"1.01\", \"1.001\"));\n        System.out.println(compareVersion(\"1.0\", \"1.0.0.0\"));\n        System.out.println(compareVersion(\"0.1\", \"1.1\"));\n        System.out.println(compareVersion(\"2.4\", \"2.4.1\"));\n    }\n}"
        },
        {
          "from": "v2",
          "to": "cmp",
          "label": "4 vs 4",
          "note": "Second revisions are equal.",
          "kind": "ok",
          "vars": {
            "a": 4,
            "b": 4
          },
          "code": "public class Main {\n    static int compareVersion(String v1, String v2) {\n        int i = 0, j = 0;\n        while (i < v1.length() || j < v2.length()) {\n            int a = 0, b = 0;\n            while (i < v1.length() && v1.charAt(i) != '.') a = a * 10 + (v1.charAt(i++) - '0');\n            while (j < v2.length() && v2.charAt(j) != '.') b = b * 10 + (v2.charAt(j++) - '0');\n            if (a != b) return a < b ? -1 : 1;\n            i++; j++;                          // skip the dots\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(compareVersion(\"1.01\", \"1.001\"));\n        System.out.println(compareVersion(\"1.0\", \"1.0.0.0\"));\n        System.out.println(compareVersion(\"0.1\", \"1.1\"));\n        System.out.println(compareVersion(\"2.4\", \"2.4.1\"));\n    }\n}"
        },
        {
          "from": "v2",
          "to": "cmp",
          "label": "0 vs 1",
          "note": "version1 has no third part, so it counts as 0.",
          "kind": "warn",
          "vars": {
            "a": 0,
            "b": 1
          },
          "code": "public class Main {\n    static int compareVersion(String v1, String v2) {\n        int i = 0, j = 0;\n        while (i < v1.length() || j < v2.length()) {\n            int a = 0, b = 0;\n            while (i < v1.length() && v1.charAt(i) != '.') a = a * 10 + (v1.charAt(i++) - '0');\n            while (j < v2.length() && v2.charAt(j) != '.') b = b * 10 + (v2.charAt(j++) - '0');\n            if (a != b) return a < b ? -1 : 1;\n            i++; j++;                          // skip the dots\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(compareVersion(\"1.01\", \"1.001\"));\n        System.out.println(compareVersion(\"1.0\", \"1.0.0.0\"));\n        System.out.println(compareVersion(\"0.1\", \"1.1\"));\n        System.out.println(compareVersion(\"2.4\", \"2.4.1\"));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "return -1",
          "note": "2.4 is older: the app asks the user to update.",
          "kind": "ok",
          "code": "public class Main {\n    static int compareVersion(String v1, String v2) {\n        int i = 0, j = 0;\n        while (i < v1.length() || j < v2.length()) {\n            int a = 0, b = 0;\n            while (i < v1.length() && v1.charAt(i) != '.') a = a * 10 + (v1.charAt(i++) - '0');\n            while (j < v2.length() && v2.charAt(j) != '.') b = b * 10 + (v2.charAt(j++) - '0');\n            if (a != b) return a < b ? -1 : 1;\n            i++; j++;                          // skip the dots\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(compareVersion(\"1.01\", \"1.001\"));\n        System.out.println(compareVersion(\"1.0\", \"1.0.0.0\"));\n        System.out.println(compareVersion(\"0.1\", \"1.1\"));\n        System.out.println(compareVersion(\"2.4\", \"2.4.1\"));\n    }\n}"
        }
      ]
    }
  ]
};
