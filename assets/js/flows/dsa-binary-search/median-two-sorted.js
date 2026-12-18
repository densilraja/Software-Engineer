FLOWS["dsa-binary-search/median-two-sorted"] = {
  "title": "Median of Two Sorted Arrays",
  "nodes": [
    {
      "id": "i",
      "label": "cut i in A",
      "sub": "smaller array",
      "icon": "✂️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "j",
      "label": "cut j = half - i in B",
      "sub": "",
      "icon": "✂️",
      "x": 850,
      "y": 130,
      "w": 229
    },
    {
      "id": "chk",
      "label": "aL <= bR and bL <= aR?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 230
    },
    {
      "id": "ans",
      "label": "median",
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
          "to": "j",
          "label": "i = 1, j = 1",
          "note": "A = [1,2], B = [3,4], half = (4 + 1) / 2 = 2. Search i in [0, 2].",
          "vars": {
            "lo": 0,
            "hi": 2,
            "i": 1,
            "j": 1
          },
          "code": "public class Main {\n    static double findMedianSortedArrays(int[] a, int[] b) {\n        if (a.length > b.length) return findMedianSortedArrays(b, a);\n        int m = a.length, n = b.length, half = (m + n + 1) / 2, lo = 0, hi = m;\n        while (lo <= hi) {\n            int i = (lo + hi) / 2, j = half - i;\n            int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];\n            int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];\n            if (aL <= bR && bL <= aR) {\n                if ((m + n) % 2 == 1) return Math.max(aL, bL);\n                return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;\n            }\n            if (aL > bR) hi = i - 1; else lo = i + 1;\n        }\n        throw new IllegalArgumentException();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMedianSortedArrays(new int[]{1, 3}, new int[]{2}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 2}, new int[]{3, 4}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 3, 8, 9, 15}, new int[]{7, 11, 18, 19, 21, 25}));\n    }\n}"
        },
        {
          "from": "j",
          "to": "chk",
          "label": "aL 1, aR 2, bL 3, bR 4",
          "note": "bL = 3 > aR = 2: cut too far left in A, lo = 2.",
          "kind": "warn",
          "vars": {
            "lo": 2
          },
          "code": "public class Main {\n    static double findMedianSortedArrays(int[] a, int[] b) {\n        if (a.length > b.length) return findMedianSortedArrays(b, a);\n        int m = a.length, n = b.length, half = (m + n + 1) / 2, lo = 0, hi = m;\n        while (lo <= hi) {\n            int i = (lo + hi) / 2, j = half - i;\n            int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];\n            int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];\n            if (aL <= bR && bL <= aR) {\n                if ((m + n) % 2 == 1) return Math.max(aL, bL);\n                return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;\n            }\n            if (aL > bR) hi = i - 1; else lo = i + 1;\n        }\n        throw new IllegalArgumentException();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMedianSortedArrays(new int[]{1, 3}, new int[]{2}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 2}, new int[]{3, 4}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 3, 8, 9, 15}, new int[]{7, 11, 18, 19, 21, 25}));\n    }\n}"
        },
        {
          "from": "i",
          "to": "j",
          "label": "i = 2, j = 0",
          "note": "Left side is A = [1,2], B contributes nothing.",
          "vars": {
            "i": 2,
            "j": 0
          },
          "code": "public class Main {\n    static double findMedianSortedArrays(int[] a, int[] b) {\n        if (a.length > b.length) return findMedianSortedArrays(b, a);\n        int m = a.length, n = b.length, half = (m + n + 1) / 2, lo = 0, hi = m;\n        while (lo <= hi) {\n            int i = (lo + hi) / 2, j = half - i;\n            int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];\n            int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];\n            if (aL <= bR && bL <= aR) {\n                if ((m + n) % 2 == 1) return Math.max(aL, bL);\n                return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;\n            }\n            if (aL > bR) hi = i - 1; else lo = i + 1;\n        }\n        throw new IllegalArgumentException();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMedianSortedArrays(new int[]{1, 3}, new int[]{2}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 2}, new int[]{3, 4}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 3, 8, 9, 15}, new int[]{7, 11, 18, 19, 21, 25}));\n    }\n}"
        },
        {
          "from": "j",
          "to": "chk",
          "label": "aL 2 <= bR 3",
          "note": "bL = -inf <= aR = +inf. Valid cut.",
          "kind": "ok",
          "code": "public class Main {\n    static double findMedianSortedArrays(int[] a, int[] b) {\n        if (a.length > b.length) return findMedianSortedArrays(b, a);\n        int m = a.length, n = b.length, half = (m + n + 1) / 2, lo = 0, hi = m;\n        while (lo <= hi) {\n            int i = (lo + hi) / 2, j = half - i;\n            int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];\n            int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];\n            if (aL <= bR && bL <= aR) {\n                if ((m + n) % 2 == 1) return Math.max(aL, bL);\n                return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;\n            }\n            if (aL > bR) hi = i - 1; else lo = i + 1;\n        }\n        throw new IllegalArgumentException();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMedianSortedArrays(new int[]{1, 3}, new int[]{2}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 2}, new int[]{3, 4}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 3, 8, 9, 15}, new int[]{7, 11, 18, 19, 21, 25}));\n    }\n}"
        },
        {
          "from": "chk",
          "to": "ans",
          "label": "(2 + 3) / 2 = 2.5",
          "note": "Even total: average max of lefts and min of rights.",
          "kind": "ok",
          "vars": {
            "median": 2.5
          },
          "code": "public class Main {\n    static double findMedianSortedArrays(int[] a, int[] b) {\n        if (a.length > b.length) return findMedianSortedArrays(b, a);\n        int m = a.length, n = b.length, half = (m + n + 1) / 2, lo = 0, hi = m;\n        while (lo <= hi) {\n            int i = (lo + hi) / 2, j = half - i;\n            int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];\n            int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];\n            if (aL <= bR && bL <= aR) {\n                if ((m + n) % 2 == 1) return Math.max(aL, bL);\n                return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;\n            }\n            if (aL > bR) hi = i - 1; else lo = i + 1;\n        }\n        throw new IllegalArgumentException();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMedianSortedArrays(new int[]{1, 3}, new int[]{2}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 2}, new int[]{3, 4}));\n        System.out.println(findMedianSortedArrays(new int[]{1, 3, 8, 9, 15}, new int[]{7, 11, 18, 19, 21, 25}));\n    }\n}"
        }
      ]
    }
  ]
};
