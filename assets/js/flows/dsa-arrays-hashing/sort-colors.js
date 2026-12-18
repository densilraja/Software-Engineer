FLOWS["dsa-arrays-hashing/sort-colors"] = {
  "title": "Sort Colors (Dutch National Flag)",
  "nodes": [
    {
      "id": "low",
      "label": "low",
      "sub": "next 0 goes here",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 155.2
    },
    {
      "id": "mid",
      "label": "mid",
      "sub": "current",
      "icon": "🔎",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "high",
      "label": "high",
      "sub": "next 2 goes here",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 155.2
    },
    {
      "id": "arr",
      "label": "array",
      "sub": "",
      "icon": "🎨",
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
          "from": "mid",
          "to": "high",
          "label": "a[0]=2 → swap with high",
          "note": "2 goes to the end; high moves left. mid stays.",
          "vars": {
            "arr": "[0,0,2,1,1,2]",
            "low": 0,
            "mid": 0,
            "high": 4
          },
          "code": "public class Main {\n    static void sortColors(int[] a) {\n        int low = 0, mid = 0, high = a.length - 1;\n        while (mid <= high) {\n            if (a[mid] == 0) swap(a, low++, mid++);\n            else if (a[mid] == 2) swap(a, mid, high--);   // don't move mid: new a[mid] is unchecked\n            else mid++;\n        }\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {2, 0, 2, 1, 1, 0};\n        sortColors(a);\n        System.out.println(Arrays.toString(a));\n        int[] b = {2, 0, 1};\n        sortColors(b);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "low",
          "label": "a[0]=0 → swap with low",
          "note": "0 goes to the front; low and mid both move.",
          "kind": "ok",
          "vars": {
            "low": 1,
            "mid": 1
          },
          "code": "public class Main {\n    static void sortColors(int[] a) {\n        int low = 0, mid = 0, high = a.length - 1;\n        while (mid <= high) {\n            if (a[mid] == 0) swap(a, low++, mid++);\n            else if (a[mid] == 2) swap(a, mid, high--);   // don't move mid: new a[mid] is unchecked\n            else mid++;\n        }\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {2, 0, 2, 1, 1, 0};\n        sortColors(a);\n        System.out.println(Arrays.toString(a));\n        int[] b = {2, 0, 1};\n        sortColors(b);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "low",
          "label": "a[1]=0 → swap",
          "note": "Another 0.",
          "kind": "ok",
          "vars": {
            "low": 2,
            "mid": 2
          },
          "code": "public class Main {\n    static void sortColors(int[] a) {\n        int low = 0, mid = 0, high = a.length - 1;\n        while (mid <= high) {\n            if (a[mid] == 0) swap(a, low++, mid++);\n            else if (a[mid] == 2) swap(a, mid, high--);   // don't move mid: new a[mid] is unchecked\n            else mid++;\n        }\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {2, 0, 2, 1, 1, 0};\n        sortColors(a);\n        System.out.println(Arrays.toString(a));\n        int[] b = {2, 0, 1};\n        sortColors(b);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "high",
          "label": "a[2]=2 → swap with high",
          "note": "Swap with index 4.",
          "vars": {
            "arr": "[0,0,1,1,2,2]",
            "high": 3
          },
          "code": "public class Main {\n    static void sortColors(int[] a) {\n        int low = 0, mid = 0, high = a.length - 1;\n        while (mid <= high) {\n            if (a[mid] == 0) swap(a, low++, mid++);\n            else if (a[mid] == 2) swap(a, mid, high--);   // don't move mid: new a[mid] is unchecked\n            else mid++;\n        }\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {2, 0, 2, 1, 1, 0};\n        sortColors(a);\n        System.out.println(Arrays.toString(a));\n        int[] b = {2, 0, 1};\n        sortColors(b);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        },
        {
          "at": "mid",
          "label": "1s: mid moves",
          "note": "1s stay in the middle; mid passes high and we stop.",
          "kind": "ok",
          "vars": {
            "mid": 4
          },
          "code": "public class Main {\n    static void sortColors(int[] a) {\n        int low = 0, mid = 0, high = a.length - 1;\n        while (mid <= high) {\n            if (a[mid] == 0) swap(a, low++, mid++);\n            else if (a[mid] == 2) swap(a, mid, high--);   // don't move mid: new a[mid] is unchecked\n            else mid++;\n        }\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {2, 0, 2, 1, 1, 0};\n        sortColors(a);\n        System.out.println(Arrays.toString(a));\n        int[] b = {2, 0, 1};\n        sortColors(b);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "arr",
          "label": "[0,0,1,1,2,2]",
          "note": "Sorted in one pass, O(1) space.",
          "kind": "ok",
          "code": "public class Main {\n    static void sortColors(int[] a) {\n        int low = 0, mid = 0, high = a.length - 1;\n        while (mid <= high) {\n            if (a[mid] == 0) swap(a, low++, mid++);\n            else if (a[mid] == 2) swap(a, mid, high--);   // don't move mid: new a[mid] is unchecked\n            else mid++;\n        }\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {2, 0, 2, 1, 1, 0};\n        sortColors(a);\n        System.out.println(Arrays.toString(a));\n        int[] b = {2, 0, 1};\n        sortColors(b);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        }
      ]
    }
  ]
};
