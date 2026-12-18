FLOWS["dsa-sorting/merge-sort"] = {
  "title": "Merge Sort",
  "nodes": [
    {
      "id": "split",
      "label": "split",
      "sub": "",
      "icon": "✂️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "l",
      "label": "sort left",
      "sub": "",
      "icon": "⬅️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "r",
      "label": "sort right",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "mg",
      "label": "merge",
      "sub": "",
      "icon": "🔗",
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
          "from": "split",
          "to": "l",
          "label": "[5,2] | [3,1]",
          "note": "[5,2,3,1].",
          "vars": {
            "level": 1
          },
          "code": "public class Main {\n    static void mergeSort(int[] a) { sort(a, new int[a.length], 0, a.length - 1); }\n\n    static void sort(int[] a, int[] tmp, int lo, int hi) {\n        if (lo >= hi) return;\n        int mid = lo + (hi - lo) / 2;\n        sort(a, tmp, lo, mid);\n        sort(a, tmp, mid + 1, hi);\n        int i = lo, j = mid + 1, k = lo;\n        while (i <= mid && j <= hi) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n        while (i <= mid) tmp[k++] = a[i++];\n        while (j <= hi) tmp[k++] = a[j++];\n        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};\n        mergeSort(a); mergeSort(b);\n        System.out.println(Arrays.toString(a) + \" \" + Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "l",
          "to": "mg",
          "label": "[2,5]",
          "note": "Merge [5] and [2].",
          "kind": "ok",
          "vars": {
            "left": "[2,5]"
          },
          "code": "public class Main {\n    static void mergeSort(int[] a) { sort(a, new int[a.length], 0, a.length - 1); }\n\n    static void sort(int[] a, int[] tmp, int lo, int hi) {\n        if (lo >= hi) return;\n        int mid = lo + (hi - lo) / 2;\n        sort(a, tmp, lo, mid);\n        sort(a, tmp, mid + 1, hi);\n        int i = lo, j = mid + 1, k = lo;\n        while (i <= mid && j <= hi) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n        while (i <= mid) tmp[k++] = a[i++];\n        while (j <= hi) tmp[k++] = a[j++];\n        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};\n        mergeSort(a); mergeSort(b);\n        System.out.println(Arrays.toString(a) + \" \" + Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "r",
          "to": "mg",
          "label": "[1,3]",
          "note": "Merge [3] and [1].",
          "kind": "ok",
          "vars": {
            "right": "[1,3]"
          },
          "code": "public class Main {\n    static void mergeSort(int[] a) { sort(a, new int[a.length], 0, a.length - 1); }\n\n    static void sort(int[] a, int[] tmp, int lo, int hi) {\n        if (lo >= hi) return;\n        int mid = lo + (hi - lo) / 2;\n        sort(a, tmp, lo, mid);\n        sort(a, tmp, mid + 1, hi);\n        int i = lo, j = mid + 1, k = lo;\n        while (i <= mid && j <= hi) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n        while (i <= mid) tmp[k++] = a[i++];\n        while (j <= hi) tmp[k++] = a[j++];\n        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};\n        mergeSort(a); mergeSort(b);\n        System.out.println(Arrays.toString(a) + \" \" + Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "mg",
          "to": "mg",
          "label": "[1,2,3,5]",
          "note": "1 < 2, 2 < 3, 3 < 5, then 5.",
          "kind": "ok",
          "vars": {
            "out": "[1,2,3,5]"
          },
          "code": "public class Main {\n    static void mergeSort(int[] a) { sort(a, new int[a.length], 0, a.length - 1); }\n\n    static void sort(int[] a, int[] tmp, int lo, int hi) {\n        if (lo >= hi) return;\n        int mid = lo + (hi - lo) / 2;\n        sort(a, tmp, lo, mid);\n        sort(a, tmp, mid + 1, hi);\n        int i = lo, j = mid + 1, k = lo;\n        while (i <= mid && j <= hi) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n        while (i <= mid) tmp[k++] = a[i++];\n        while (j <= hi) tmp[k++] = a[j++];\n        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 3, 1}, b = {5, 1, 1, 2, 0, 0};\n        mergeSort(a); mergeSort(b);\n        System.out.println(Arrays.toString(a) + \" \" + Arrays.toString(b));\n    }\n}"
        }
      ]
    }
  ]
};
