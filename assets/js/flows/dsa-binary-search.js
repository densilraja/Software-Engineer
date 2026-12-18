FLOWS["dsa-binary-search"] = {
  "title": "Binary search for 7 in [1, 3, 5, 7, 9, 11]",
  "nodes": [
    {
      "id": "lo",
      "label": "lo",
      "sub": "left edge",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "mid",
      "label": "mid",
      "sub": "compare a[mid]",
      "icon": "🎯",
      "x": 850,
      "y": 130,
      "w": 140.8
    },
    {
      "id": "hi",
      "label": "hi",
      "sub": "right edge",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "found index",
      "sub": "",
      "icon": "✅",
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
          "from": "lo",
          "to": "mid",
          "label": "mid = 2: a = 5",
          "note": "5 < 7, the answer is to the right.",
          "kind": "warn",
          "vars": {
            "lo": 0,
            "hi": 5,
            "mid": 2
          },
          "code": "public class Main {\n    // Exact match\n    static int search(int[] a, int target) {\n        int lo = 0, hi = a.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;      // avoids overflow\n            if (a[mid] == target) return mid;\n            if (a[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    // First index with a[i] >= target (lower bound)\n    static int lowerBound(int[] a, int target) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= target) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 7, 9, 11};\n        System.out.println(search(a, 7) + \" \" + search(a, 4));\n        System.out.println(lowerBound(a, 4) + \" \" + lowerBound(a, 12));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "lo",
          "label": "lo = 3",
          "note": "Throw away indices 0..2.",
          "vars": {
            "lo": 3
          },
          "code": "public class Main {\n    // Exact match\n    static int search(int[] a, int target) {\n        int lo = 0, hi = a.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;      // avoids overflow\n            if (a[mid] == target) return mid;\n            if (a[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    // First index with a[i] >= target (lower bound)\n    static int lowerBound(int[] a, int target) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= target) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 7, 9, 11};\n        System.out.println(search(a, 7) + \" \" + search(a, 4));\n        System.out.println(lowerBound(a, 4) + \" \" + lowerBound(a, 12));\n    }\n}"
        },
        {
          "from": "lo",
          "to": "mid",
          "label": "mid = 4: a = 9",
          "note": "9 > 7, go left.",
          "kind": "warn",
          "vars": {
            "mid": 4
          },
          "code": "public class Main {\n    // Exact match\n    static int search(int[] a, int target) {\n        int lo = 0, hi = a.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;      // avoids overflow\n            if (a[mid] == target) return mid;\n            if (a[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    // First index with a[i] >= target (lower bound)\n    static int lowerBound(int[] a, int target) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= target) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 7, 9, 11};\n        System.out.println(search(a, 7) + \" \" + search(a, 4));\n        System.out.println(lowerBound(a, 4) + \" \" + lowerBound(a, 12));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "hi",
          "label": "hi = 3",
          "note": "Throw away indices 4..5.",
          "vars": {
            "hi": 3
          },
          "code": "public class Main {\n    // Exact match\n    static int search(int[] a, int target) {\n        int lo = 0, hi = a.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;      // avoids overflow\n            if (a[mid] == target) return mid;\n            if (a[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    // First index with a[i] >= target (lower bound)\n    static int lowerBound(int[] a, int target) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= target) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 7, 9, 11};\n        System.out.println(search(a, 7) + \" \" + search(a, 4));\n        System.out.println(lowerBound(a, 4) + \" \" + lowerBound(a, 12));\n    }\n}"
        },
        {
          "from": "hi",
          "to": "mid",
          "label": "mid = 3: a = 7",
          "note": "Match.",
          "kind": "ok",
          "vars": {
            "mid": 3
          },
          "code": "public class Main {\n    // Exact match\n    static int search(int[] a, int target) {\n        int lo = 0, hi = a.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;      // avoids overflow\n            if (a[mid] == target) return mid;\n            if (a[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    // First index with a[i] >= target (lower bound)\n    static int lowerBound(int[] a, int target) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= target) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 7, 9, 11};\n        System.out.println(search(a, 7) + \" \" + search(a, 4));\n        System.out.println(lowerBound(a, 4) + \" \" + lowerBound(a, 12));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "ans",
          "label": "3",
          "note": "Three checks instead of four with a scan; the gap grows fast for big arrays.",
          "kind": "ok",
          "code": "public class Main {\n    // Exact match\n    static int search(int[] a, int target) {\n        int lo = 0, hi = a.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;      // avoids overflow\n            if (a[mid] == target) return mid;\n            if (a[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    // First index with a[i] >= target (lower bound)\n    static int lowerBound(int[] a, int target) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= target) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 7, 9, 11};\n        System.out.println(search(a, 7) + \" \" + search(a, 4));\n        System.out.println(lowerBound(a, 4) + \" \" + lowerBound(a, 12));\n    }\n}"
        }
      ]
    }
  ]
};
