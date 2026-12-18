FLOWS["dsa-sorting/quick-sort"] = {
  "title": "Quick Sort",
  "nodes": [
    {
      "id": "piv",
      "label": "pivot",
      "sub": "",
      "icon": "📌",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "part",
      "label": "partition",
      "sub": "< pivot to the left",
      "icon": "↔️",
      "x": 850,
      "y": 130,
      "w": 176.8
    },
    {
      "id": "rec",
      "label": "recurse both sides",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 202
    },
    {
      "id": "ans",
      "label": "sorted",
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
          "from": "piv",
          "to": "part",
          "label": "pivot 3",
          "note": "Suppose 3 is picked: [1,2,1] go left.",
          "vars": {
            "left": "[1,2,1]",
            "right": "[6,8,10]"
          },
          "code": "public class Main {\n    static final Random RND = new Random(42);\n\n    static void quickSort(int[] a, int lo, int hi) {\n        if (lo >= hi) return;\n        int p = partition(a, lo, hi);\n        quickSort(a, lo, p - 1);\n        quickSort(a, p + 1, hi);\n    }\n\n    static int partition(int[] a, int lo, int hi) {\n        swap(a, lo + RND.nextInt(hi - lo + 1), hi);      // random pivot to the end\n        int pivot = a[hi], i = lo;\n        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);\n        swap(a, i, hi);\n        return i;\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {3, 6, 8, 10, 1, 2, 1};\n        quickSort(a, 0, a.length - 1);\n        System.out.println(Arrays.toString(a));\n    }\n}"
        },
        {
          "from": "part",
          "to": "rec",
          "label": "3 in final place",
          "note": "Index 3.",
          "kind": "ok",
          "code": "public class Main {\n    static final Random RND = new Random(42);\n\n    static void quickSort(int[] a, int lo, int hi) {\n        if (lo >= hi) return;\n        int p = partition(a, lo, hi);\n        quickSort(a, lo, p - 1);\n        quickSort(a, p + 1, hi);\n    }\n\n    static int partition(int[] a, int lo, int hi) {\n        swap(a, lo + RND.nextInt(hi - lo + 1), hi);      // random pivot to the end\n        int pivot = a[hi], i = lo;\n        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);\n        swap(a, i, hi);\n        return i;\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {3, 6, 8, 10, 1, 2, 1};\n        quickSort(a, 0, a.length - 1);\n        System.out.println(Arrays.toString(a));\n    }\n}"
        },
        {
          "from": "rec",
          "to": "part",
          "label": "left [1,2,1]",
          "note": "Sorted to [1,1,2].",
          "kind": "ok",
          "code": "public class Main {\n    static final Random RND = new Random(42);\n\n    static void quickSort(int[] a, int lo, int hi) {\n        if (lo >= hi) return;\n        int p = partition(a, lo, hi);\n        quickSort(a, lo, p - 1);\n        quickSort(a, p + 1, hi);\n    }\n\n    static int partition(int[] a, int lo, int hi) {\n        swap(a, lo + RND.nextInt(hi - lo + 1), hi);      // random pivot to the end\n        int pivot = a[hi], i = lo;\n        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);\n        swap(a, i, hi);\n        return i;\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {3, 6, 8, 10, 1, 2, 1};\n        quickSort(a, 0, a.length - 1);\n        System.out.println(Arrays.toString(a));\n    }\n}"
        },
        {
          "from": "rec",
          "to": "part",
          "label": "right [6,8,10]",
          "note": "Already ordered.",
          "kind": "ok",
          "code": "public class Main {\n    static final Random RND = new Random(42);\n\n    static void quickSort(int[] a, int lo, int hi) {\n        if (lo >= hi) return;\n        int p = partition(a, lo, hi);\n        quickSort(a, lo, p - 1);\n        quickSort(a, p + 1, hi);\n    }\n\n    static int partition(int[] a, int lo, int hi) {\n        swap(a, lo + RND.nextInt(hi - lo + 1), hi);      // random pivot to the end\n        int pivot = a[hi], i = lo;\n        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);\n        swap(a, i, hi);\n        return i;\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {3, 6, 8, 10, 1, 2, 1};\n        quickSort(a, 0, a.length - 1);\n        System.out.println(Arrays.toString(a));\n    }\n}"
        },
        {
          "from": "part",
          "to": "ans",
          "label": "[1,1,2,3,6,8,10]",
          "note": "In place.",
          "kind": "ok",
          "code": "public class Main {\n    static final Random RND = new Random(42);\n\n    static void quickSort(int[] a, int lo, int hi) {\n        if (lo >= hi) return;\n        int p = partition(a, lo, hi);\n        quickSort(a, lo, p - 1);\n        quickSort(a, p + 1, hi);\n    }\n\n    static int partition(int[] a, int lo, int hi) {\n        swap(a, lo + RND.nextInt(hi - lo + 1), hi);      // random pivot to the end\n        int pivot = a[hi], i = lo;\n        for (int j = lo; j < hi; j++) if (a[j] < pivot) swap(a, i++, j);\n        swap(a, i, hi);\n        return i;\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {3, 6, 8, 10, 1, 2, 1};\n        quickSort(a, 0, a.length - 1);\n        System.out.println(Arrays.toString(a));\n    }\n}"
        }
      ]
    }
  ]
};
