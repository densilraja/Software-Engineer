FLOWS["dsa-two-pointers"] = {
  "title": "Opposite-end pointers: pair summing to 10 in [1, 3, 4, 6, 9]",
  "nodes": [
    {
      "id": "l",
      "label": "left pointer",
      "sub": "starts at index 0",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 162.4
    },
    {
      "id": "sum",
      "label": "sum = a[l] + a[r]",
      "sub": "compare with target",
      "icon": "➕",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "r",
      "label": "right pointer",
      "sub": "starts at the end",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 162.4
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
          "from": "l",
          "to": "sum",
          "label": "1 + 9 = 10",
          "note": "Smallest plus largest.",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 4,
            "sum": 10
          },
          "code": "public class Main {\n    // Shape 1: opposite ends (array must be sorted)\n    static int[] pairWithSum(int[] sorted, int target) {\n        int l = 0, r = sorted.length - 1;\n        while (l < r) {\n            int sum = sorted[l] + sorted[r];\n            if (sum == target) return new int[]{l, r};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    // Shape 2: slow writer, fast reader (in-place filtering)\n    static int removeValue(int[] a, int val) {\n        int write = 0;\n        for (int read = 0; read < a.length; read++)\n            if (a[read] != val) a[write++] = a[read];\n        return write;                      // new length\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(pairWithSum(new int[]{1, 3, 4, 6, 9}, 10)));\n        int[] a = {3, 2, 2, 3, 4};\n        int len = removeValue(a, 3);\n        System.out.println(len + \" \" + Arrays.toString(Arrays.copyOf(a, len)));\n    }\n}"
        },
        {
          "from": "sum",
          "to": "ans",
          "label": "found [0, 4]",
          "note": "Equal to the target: done in one comparison here.",
          "kind": "ok",
          "code": "public class Main {\n    // Shape 1: opposite ends (array must be sorted)\n    static int[] pairWithSum(int[] sorted, int target) {\n        int l = 0, r = sorted.length - 1;\n        while (l < r) {\n            int sum = sorted[l] + sorted[r];\n            if (sum == target) return new int[]{l, r};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    // Shape 2: slow writer, fast reader (in-place filtering)\n    static int removeValue(int[] a, int val) {\n        int write = 0;\n        for (int read = 0; read < a.length; read++)\n            if (a[read] != val) a[write++] = a[read];\n        return write;                      // new length\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(pairWithSum(new int[]{1, 3, 4, 6, 9}, 10)));\n        int[] a = {3, 2, 2, 3, 4};\n        int len = removeValue(a, 3);\n        System.out.println(len + \" \" + Arrays.toString(Arrays.copyOf(a, len)));\n    }\n}"
        },
        {
          "at": "sum",
          "label": "if sum < target: l++",
          "note": "Too small: only a bigger left value can help.",
          "kind": "warn",
          "code": "public class Main {\n    // Shape 1: opposite ends (array must be sorted)\n    static int[] pairWithSum(int[] sorted, int target) {\n        int l = 0, r = sorted.length - 1;\n        while (l < r) {\n            int sum = sorted[l] + sorted[r];\n            if (sum == target) return new int[]{l, r};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    // Shape 2: slow writer, fast reader (in-place filtering)\n    static int removeValue(int[] a, int val) {\n        int write = 0;\n        for (int read = 0; read < a.length; read++)\n            if (a[read] != val) a[write++] = a[read];\n        return write;                      // new length\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(pairWithSum(new int[]{1, 3, 4, 6, 9}, 10)));\n        int[] a = {3, 2, 2, 3, 4};\n        int len = removeValue(a, 3);\n        System.out.println(len + \" \" + Arrays.toString(Arrays.copyOf(a, len)));\n    }\n}"
        },
        {
          "at": "sum",
          "label": "if sum > target: r--",
          "note": "Too big: only a smaller right value can help.",
          "kind": "warn",
          "code": "public class Main {\n    // Shape 1: opposite ends (array must be sorted)\n    static int[] pairWithSum(int[] sorted, int target) {\n        int l = 0, r = sorted.length - 1;\n        while (l < r) {\n            int sum = sorted[l] + sorted[r];\n            if (sum == target) return new int[]{l, r};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    // Shape 2: slow writer, fast reader (in-place filtering)\n    static int removeValue(int[] a, int val) {\n        int write = 0;\n        for (int read = 0; read < a.length; read++)\n            if (a[read] != val) a[write++] = a[read];\n        return write;                      // new length\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(pairWithSum(new int[]{1, 3, 4, 6, 9}, 10)));\n        int[] a = {3, 2, 2, 3, 4};\n        int len = removeValue(a, 3);\n        System.out.println(len + \" \" + Arrays.toString(Arrays.copyOf(a, len)));\n    }\n}"
        }
      ]
    }
  ]
};
