FLOWS["dsa-sorting/sort-an-array"] = {
  "title": "Sort an Array",
  "nodes": [
    {
      "id": "build",
      "label": "build max-heap",
      "sub": "",
      "icon": "🏗️",
      "x": 150,
      "y": 130,
      "w": 166
    },
    {
      "id": "swap",
      "label": "root ↔ end",
      "sub": "",
      "icon": "🔁",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "sift",
      "label": "sift down",
      "sub": "",
      "icon": "⬇️",
      "x": 150,
      "y": 390,
      "w": 140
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
          "from": "build",
          "to": "swap",
          "label": "[5,2,3,1]",
          "note": "Already a max-heap: 5 on top.",
          "vars": {
            "heap": "[5,2,3,1]"
          },
          "code": "public class Main {\n    static void heapSort(int[] a) {\n        int n = a.length;\n        for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n);       // build max-heap\n        for (int end = n - 1; end > 0; end--) {\n            int t = a[0]; a[0] = a[end]; a[end] = t;                     // max to the end\n            siftDown(a, 0, end);\n        }\n    }\n\n    static void siftDown(int[] a, int i, int n) {\n        while (true) {\n            int big = i, l = 2 * i + 1, r = 2 * i + 2;\n            if (l < n && a[l] > a[big]) big = l;\n            if (r < n && a[r] > a[big]) big = r;\n            if (big == i) return;\n            int t = a[i]; a[i] = a[big]; a[big] = t;\n            i = big;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};\n        heapSort(a); heapSort(b);\n        System.out.println(Arrays.toString(a) + \" \" + Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "swap",
          "to": "sift",
          "label": "5 to the end",
          "note": "[1,2,3 | 5], sift 1 down: [3,2,1 | 5].",
          "kind": "ok",
          "vars": {
            "heap": "[3,2,1]",
            "done": "[5]"
          },
          "code": "public class Main {\n    static void heapSort(int[] a) {\n        int n = a.length;\n        for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n);       // build max-heap\n        for (int end = n - 1; end > 0; end--) {\n            int t = a[0]; a[0] = a[end]; a[end] = t;                     // max to the end\n            siftDown(a, 0, end);\n        }\n    }\n\n    static void siftDown(int[] a, int i, int n) {\n        while (true) {\n            int big = i, l = 2 * i + 1, r = 2 * i + 2;\n            if (l < n && a[l] > a[big]) big = l;\n            if (r < n && a[r] > a[big]) big = r;\n            if (big == i) return;\n            int t = a[i]; a[i] = a[big]; a[big] = t;\n            i = big;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};\n        heapSort(a); heapSort(b);\n        System.out.println(Arrays.toString(a) + \" \" + Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "swap",
          "to": "sift",
          "label": "3 to the end",
          "note": "[1,2 | 3,5] → [2,1 | 3,5].",
          "kind": "ok",
          "vars": {
            "heap": "[2,1]",
            "done": "[3,5]"
          },
          "code": "public class Main {\n    static void heapSort(int[] a) {\n        int n = a.length;\n        for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n);       // build max-heap\n        for (int end = n - 1; end > 0; end--) {\n            int t = a[0]; a[0] = a[end]; a[end] = t;                     // max to the end\n            siftDown(a, 0, end);\n        }\n    }\n\n    static void siftDown(int[] a, int i, int n) {\n        while (true) {\n            int big = i, l = 2 * i + 1, r = 2 * i + 2;\n            if (l < n && a[l] > a[big]) big = l;\n            if (r < n && a[r] > a[big]) big = r;\n            if (big == i) return;\n            int t = a[i]; a[i] = a[big]; a[big] = t;\n            i = big;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};\n        heapSort(a); heapSort(b);\n        System.out.println(Arrays.toString(a) + \" \" + Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "swap",
          "to": "ans",
          "label": "2 to the end",
          "note": "[1,2,3,5].",
          "kind": "ok",
          "vars": {
            "done": "[1,2,3,5]"
          },
          "code": "public class Main {\n    static void heapSort(int[] a) {\n        int n = a.length;\n        for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n);       // build max-heap\n        for (int end = n - 1; end > 0; end--) {\n            int t = a[0]; a[0] = a[end]; a[end] = t;                     // max to the end\n            siftDown(a, 0, end);\n        }\n    }\n\n    static void siftDown(int[] a, int i, int n) {\n        while (true) {\n            int big = i, l = 2 * i + 1, r = 2 * i + 2;\n            if (l < n && a[l] > a[big]) big = l;\n            if (r < n && a[r] > a[big]) big = r;\n            if (big == i) return;\n            int t = a[i]; a[i] = a[big]; a[big] = t;\n            i = big;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};\n        heapSort(a); heapSort(b);\n        System.out.println(Arrays.toString(a) + \" \" + Arrays.toString(b));\n    }\n}"
        }
      ]
    }
  ]
};
