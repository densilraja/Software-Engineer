FLOWS["dsa-sorting/quickselect"] = {
  "title": "Quickselect (k-th smallest)",
  "nodes": [
    {
      "id": "t",
      "label": "target index n - k",
      "sub": "",
      "icon": "🎯",
      "x": 150,
      "y": 130,
      "w": 202
    },
    {
      "id": "part",
      "label": "partition",
      "sub": "",
      "icon": "↔️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "side",
      "label": "keep one side",
      "sub": "",
      "icon": "✂️",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "ans",
      "label": "a[t]",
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
          "from": "t",
          "to": "part",
          "label": "t = 4",
          "note": "[3,2,1,5,6,4], k = 2: the 5th smallest.",
          "vars": {
            "lo": 0,
            "hi": 5,
            "t": 4
          },
          "code": "public class Main {\n    static final Random RND = new Random(7);\n\n    static int findKthLargest(int[] a, int k) {\n        int lo = 0, hi = a.length - 1, t = a.length - k;\n        while (true) {\n            int p = partition(a, lo, hi);\n            if (p == t) return a[p];\n            if (p < t) lo = p + 1; else hi = p - 1;\n        }\n    }\n\n    static int partition(int[] a, int lo, int hi) {\n        swap(a, lo + RND.nextInt(hi - lo + 1), hi);\n        int pivot = a[hi], i = lo;\n        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);\n        swap(a, i, hi);\n        return i;\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2) + \" \" + findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));\n    }\n}"
        },
        {
          "from": "part",
          "to": "side",
          "label": "pivot lands at 3",
          "note": "Suppose pivot 4: [3,2,1,4,6,5]. 3 < 4: go right.",
          "kind": "warn",
          "vars": {
            "p": 3,
            "lo": 4
          },
          "code": "public class Main {\n    static final Random RND = new Random(7);\n\n    static int findKthLargest(int[] a, int k) {\n        int lo = 0, hi = a.length - 1, t = a.length - k;\n        while (true) {\n            int p = partition(a, lo, hi);\n            if (p == t) return a[p];\n            if (p < t) lo = p + 1; else hi = p - 1;\n        }\n    }\n\n    static int partition(int[] a, int lo, int hi) {\n        swap(a, lo + RND.nextInt(hi - lo + 1), hi);\n        int pivot = a[hi], i = lo;\n        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);\n        swap(a, i, hi);\n        return i;\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2) + \" \" + findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));\n    }\n}"
        },
        {
          "from": "part",
          "to": "side",
          "label": "pivot lands at 4",
          "note": "Partition [6,5]: 5 lands at index 4.",
          "kind": "ok",
          "vars": {
            "p": 4
          },
          "code": "public class Main {\n    static final Random RND = new Random(7);\n\n    static int findKthLargest(int[] a, int k) {\n        int lo = 0, hi = a.length - 1, t = a.length - k;\n        while (true) {\n            int p = partition(a, lo, hi);\n            if (p == t) return a[p];\n            if (p < t) lo = p + 1; else hi = p - 1;\n        }\n    }\n\n    static int partition(int[] a, int lo, int hi) {\n        swap(a, lo + RND.nextInt(hi - lo + 1), hi);\n        int pivot = a[hi], i = lo;\n        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);\n        swap(a, i, hi);\n        return i;\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2) + \" \" + findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));\n    }\n}"
        },
        {
          "from": "side",
          "to": "ans",
          "label": "5",
          "note": "The left side was never sorted.",
          "kind": "ok",
          "code": "public class Main {\n    static final Random RND = new Random(7);\n\n    static int findKthLargest(int[] a, int k) {\n        int lo = 0, hi = a.length - 1, t = a.length - k;\n        while (true) {\n            int p = partition(a, lo, hi);\n            if (p == t) return a[p];\n            if (p < t) lo = p + 1; else hi = p - 1;\n        }\n    }\n\n    static int partition(int[] a, int lo, int hi) {\n        swap(a, lo + RND.nextInt(hi - lo + 1), hi);\n        int pivot = a[hi], i = lo;\n        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);\n        swap(a, i, hi);\n        return i;\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2) + \" \" + findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));\n    }\n}"
        }
      ]
    }
  ]
};
