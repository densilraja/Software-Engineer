FLOWS["dsa-binary-search/first-bad-version"] = {
  "title": "First Bad Version",
  "nodes": [
    {
      "id": "lo",
      "label": "lo",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "mid",
      "label": "isBadVersion(mid)",
      "sub": "",
      "icon": "🐞",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "hi",
      "label": "hi",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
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
          "at": "mid",
          "label": "mid = 3 → good",
          "note": "n = 5, first bad is 4. Version 3 is fine.",
          "kind": "warn",
          "vars": {
            "lo": 1,
            "hi": 5,
            "mid": 3
          },
          "code": "public class Main {\n    static int firstBad;                                   // stands in for the hidden API\n    static int calls = 0;\n    static boolean isBadVersion(int v) { calls++; return v >= firstBad; }\n\n    static int firstBadVersion(int n) {\n        int lo = 1, hi = n;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (isBadVersion(mid)) hi = mid;\n            else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        firstBad = 4;\n        System.out.println(firstBadVersion(5) + \" found in \" + calls + \" calls\");\n        firstBad = 1_700_000_000; calls = 0;\n        System.out.println(firstBadVersion(Integer.MAX_VALUE) + \" found in \" + calls + \" calls\");\n    }\n}"
        },
        {
          "from": "mid",
          "to": "lo",
          "label": "lo = 4",
          "note": "The first bad must be after 3.",
          "kind": "ok",
          "vars": {
            "lo": 4,
            "hi": 5
          },
          "code": "public class Main {\n    static int firstBad;                                   // stands in for the hidden API\n    static int calls = 0;\n    static boolean isBadVersion(int v) { calls++; return v >= firstBad; }\n\n    static int firstBadVersion(int n) {\n        int lo = 1, hi = n;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (isBadVersion(mid)) hi = mid;\n            else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        firstBad = 4;\n        System.out.println(firstBadVersion(5) + \" found in \" + calls + \" calls\");\n        firstBad = 1_700_000_000; calls = 0;\n        System.out.println(firstBadVersion(Integer.MAX_VALUE) + \" found in \" + calls + \" calls\");\n    }\n}"
        },
        {
          "at": "mid",
          "label": "mid = 4 → bad",
          "note": "Version 4 is bad.",
          "kind": "err",
          "vars": {
            "mid": 4
          },
          "code": "public class Main {\n    static int firstBad;                                   // stands in for the hidden API\n    static int calls = 0;\n    static boolean isBadVersion(int v) { calls++; return v >= firstBad; }\n\n    static int firstBadVersion(int n) {\n        int lo = 1, hi = n;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (isBadVersion(mid)) hi = mid;\n            else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        firstBad = 4;\n        System.out.println(firstBadVersion(5) + \" found in \" + calls + \" calls\");\n        firstBad = 1_700_000_000; calls = 0;\n        System.out.println(firstBadVersion(Integer.MAX_VALUE) + \" found in \" + calls + \" calls\");\n    }\n}"
        },
        {
          "from": "mid",
          "to": "hi",
          "label": "hi = 4",
          "note": "It could be 4 itself, so keep it.",
          "kind": "ok",
          "vars": {
            "lo": 4,
            "hi": 4
          },
          "code": "public class Main {\n    static int firstBad;                                   // stands in for the hidden API\n    static int calls = 0;\n    static boolean isBadVersion(int v) { calls++; return v >= firstBad; }\n\n    static int firstBadVersion(int n) {\n        int lo = 1, hi = n;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (isBadVersion(mid)) hi = mid;\n            else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        firstBad = 4;\n        System.out.println(firstBadVersion(5) + \" found in \" + calls + \" calls\");\n        firstBad = 1_700_000_000; calls = 0;\n        System.out.println(firstBadVersion(Integer.MAX_VALUE) + \" found in \" + calls + \" calls\");\n    }\n}"
        },
        {
          "from": "lo",
          "to": "ans",
          "label": "4",
          "note": "Two API calls instead of four.",
          "kind": "ok",
          "code": "public class Main {\n    static int firstBad;                                   // stands in for the hidden API\n    static int calls = 0;\n    static boolean isBadVersion(int v) { calls++; return v >= firstBad; }\n\n    static int firstBadVersion(int n) {\n        int lo = 1, hi = n;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (isBadVersion(mid)) hi = mid;\n            else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        firstBad = 4;\n        System.out.println(firstBadVersion(5) + \" found in \" + calls + \" calls\");\n        firstBad = 1_700_000_000; calls = 0;\n        System.out.println(firstBadVersion(Integer.MAX_VALUE) + \" found in \" + calls + \" calls\");\n    }\n}"
        }
      ]
    }
  ]
};
