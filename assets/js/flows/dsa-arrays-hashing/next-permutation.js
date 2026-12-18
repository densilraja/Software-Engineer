FLOWS["dsa-arrays-hashing/next-permutation"] = {
  "title": "Next Permutation",
  "nodes": [
    {
      "id": "arr",
      "label": "[1, 3, 5, 4, 2]",
      "sub": "",
      "icon": "📥",
      "x": 150,
      "y": 130,
      "w": 175
    },
    {
      "id": "pivot",
      "label": "pivot i",
      "sub": "first a[i] < a[i+1] from right",
      "icon": "📍",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "swap",
      "label": "swap with next larger",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 229
    },
    {
      "id": "rev",
      "label": "reverse suffix",
      "sub": "",
      "icon": "↩️",
      "x": 850,
      "y": 390,
      "w": 166
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "arr",
          "to": "pivot",
          "label": "i = 1 (3 < 5)",
          "note": "From the right, 2 < 4 < 5 is descending; 3 < 5 breaks it.",
          "vars": {
            "i": 1,
            "pivot": 3
          },
          "code": "public class Main {\n    static void nextPermutation(int[] a) {\n        int i = a.length - 2;\n        while (i >= 0 && a[i] >= a[i + 1]) i--;        // find pivot\n        if (i >= 0) {\n            int j = a.length - 1;\n            while (a[j] <= a[i]) j--;                    // rightmost element bigger than pivot\n            swap(a, i, j);\n        }\n        for (int l = i + 1, r = a.length - 1; l < r; l++, r--) swap(a, l, r);   // reverse suffix\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        for (int[] a : new int[][]{{1, 2, 3}, {3, 2, 1}, {1, 1, 5}, {1, 3, 5, 4, 2}}) {\n            String before = Arrays.toString(a);\n            nextPermutation(a);\n            System.out.println(before + \" -> \" + Arrays.toString(a));\n        }\n    }\n}"
        },
        {
          "from": "pivot",
          "to": "swap",
          "label": "rightmost > 3 is 4",
          "note": "Scan from the right for the first value bigger than 3.",
          "vars": {
            "j": 3
          },
          "code": "public class Main {\n    static void nextPermutation(int[] a) {\n        int i = a.length - 2;\n        while (i >= 0 && a[i] >= a[i + 1]) i--;        // find pivot\n        if (i >= 0) {\n            int j = a.length - 1;\n            while (a[j] <= a[i]) j--;                    // rightmost element bigger than pivot\n            swap(a, i, j);\n        }\n        for (int l = i + 1, r = a.length - 1; l < r; l++, r--) swap(a, l, r);   // reverse suffix\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        for (int[] a : new int[][]{{1, 2, 3}, {3, 2, 1}, {1, 1, 5}, {1, 3, 5, 4, 2}}) {\n            String before = Arrays.toString(a);\n            nextPermutation(a);\n            System.out.println(before + \" -> \" + Arrays.toString(a));\n        }\n    }\n}"
        },
        {
          "from": "swap",
          "to": "arr",
          "label": "[1, 4, 5, 3, 2]",
          "note": "Swap 3 and 4.",
          "kind": "ok",
          "code": "public class Main {\n    static void nextPermutation(int[] a) {\n        int i = a.length - 2;\n        while (i >= 0 && a[i] >= a[i + 1]) i--;        // find pivot\n        if (i >= 0) {\n            int j = a.length - 1;\n            while (a[j] <= a[i]) j--;                    // rightmost element bigger than pivot\n            swap(a, i, j);\n        }\n        for (int l = i + 1, r = a.length - 1; l < r; l++, r--) swap(a, l, r);   // reverse suffix\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        for (int[] a : new int[][]{{1, 2, 3}, {3, 2, 1}, {1, 1, 5}, {1, 3, 5, 4, 2}}) {\n            String before = Arrays.toString(a);\n            nextPermutation(a);\n            System.out.println(before + \" -> \" + Arrays.toString(a));\n        }\n    }\n}"
        },
        {
          "from": "arr",
          "to": "rev",
          "label": "reverse [5, 3, 2]",
          "note": "The suffix is descending; reverse it to make it smallest.",
          "kind": "ok",
          "vars": {
            "result": "[1,4,2,3,5]"
          },
          "code": "public class Main {\n    static void nextPermutation(int[] a) {\n        int i = a.length - 2;\n        while (i >= 0 && a[i] >= a[i + 1]) i--;        // find pivot\n        if (i >= 0) {\n            int j = a.length - 1;\n            while (a[j] <= a[i]) j--;                    // rightmost element bigger than pivot\n            swap(a, i, j);\n        }\n        for (int l = i + 1, r = a.length - 1; l < r; l++, r--) swap(a, l, r);   // reverse suffix\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        for (int[] a : new int[][]{{1, 2, 3}, {3, 2, 1}, {1, 1, 5}, {1, 3, 5, 4, 2}}) {\n            String before = Arrays.toString(a);\n            nextPermutation(a);\n            System.out.println(before + \" -> \" + Arrays.toString(a));\n        }\n    }\n}"
        }
      ]
    }
  ]
};
