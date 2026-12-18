FLOWS["dsa-prefix-kadane"] = {
  "title": "Prefix sums of [3, -2, 5, -1, 4] and the range [1..3]",
  "nodes": [
    {
      "id": "a",
      "label": "input a[i]",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "pre",
      "label": "running total",
      "sub": "pre[i+1] = pre[i] + a[i]",
      "icon": "➕",
      "x": 850,
      "y": 130,
      "w": 212.8
    },
    {
      "id": "q",
      "label": "range query",
      "sub": "pre[r+1] - pre[l]",
      "icon": "❓",
      "x": 150,
      "y": 390,
      "w": 162.4
    },
    {
      "id": "ans",
      "label": "answer",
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
          "from": "a",
          "to": "pre",
          "label": "pre[0] = 0",
          "note": "Start with an empty total.",
          "vars": {
            "i": 0,
            "pre": "[0]"
          },
          "code": "public class Main {\n    static int[] prefix(int[] a) {\n        int[] pre = new int[a.length + 1];\n        for (int i = 0; i < a.length; i++) pre[i + 1] = pre[i] + a[i];\n        return pre;\n    }\n\n    static int kadane(int[] a) {\n        int cur = a[0], best = a[0];\n        for (int i = 1; i < a.length; i++) {\n            cur = Math.max(a[i], cur + a[i]);   // extend or restart\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {3, -2, 5, -1, 4};\n        int[] pre = prefix(a);\n        System.out.println(Arrays.toString(pre));\n        System.out.println(\"sum[1..3] = \" + (pre[4] - pre[1]));\n        System.out.println(\"best = \" + kadane(a));\n    }\n}"
        },
        {
          "from": "a",
          "to": "pre",
          "label": "+3, -2, +5",
          "note": "Totals so far: 3, 1, 6.",
          "kind": "ok",
          "vars": {
            "i": 3,
            "pre": "[0,3,1,6]"
          },
          "code": "public class Main {\n    static int[] prefix(int[] a) {\n        int[] pre = new int[a.length + 1];\n        for (int i = 0; i < a.length; i++) pre[i + 1] = pre[i] + a[i];\n        return pre;\n    }\n\n    static int kadane(int[] a) {\n        int cur = a[0], best = a[0];\n        for (int i = 1; i < a.length; i++) {\n            cur = Math.max(a[i], cur + a[i]);   // extend or restart\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {3, -2, 5, -1, 4};\n        int[] pre = prefix(a);\n        System.out.println(Arrays.toString(pre));\n        System.out.println(\"sum[1..3] = \" + (pre[4] - pre[1]));\n        System.out.println(\"best = \" + kadane(a));\n    }\n}"
        },
        {
          "from": "a",
          "to": "pre",
          "label": "-1, +4",
          "note": "Totals 5 and 9: prefix array done.",
          "kind": "ok",
          "vars": {
            "i": 5,
            "pre": "[0,3,1,6,5,9]"
          },
          "code": "public class Main {\n    static int[] prefix(int[] a) {\n        int[] pre = new int[a.length + 1];\n        for (int i = 0; i < a.length; i++) pre[i + 1] = pre[i] + a[i];\n        return pre;\n    }\n\n    static int kadane(int[] a) {\n        int cur = a[0], best = a[0];\n        for (int i = 1; i < a.length; i++) {\n            cur = Math.max(a[i], cur + a[i]);   // extend or restart\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {3, -2, 5, -1, 4};\n        int[] pre = prefix(a);\n        System.out.println(Arrays.toString(pre));\n        System.out.println(\"sum[1..3] = \" + (pre[4] - pre[1]));\n        System.out.println(\"best = \" + kadane(a));\n    }\n}"
        },
        {
          "from": "pre",
          "to": "q",
          "label": "pre[4] - pre[1]",
          "note": "Sum of a[1..3] = 5 - 3.",
          "kind": "ok",
          "vars": {
            "l": 1,
            "r": 3
          },
          "code": "public class Main {\n    static int[] prefix(int[] a) {\n        int[] pre = new int[a.length + 1];\n        for (int i = 0; i < a.length; i++) pre[i + 1] = pre[i] + a[i];\n        return pre;\n    }\n\n    static int kadane(int[] a) {\n        int cur = a[0], best = a[0];\n        for (int i = 1; i < a.length; i++) {\n            cur = Math.max(a[i], cur + a[i]);   // extend or restart\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {3, -2, 5, -1, 4};\n        int[] pre = prefix(a);\n        System.out.println(Arrays.toString(pre));\n        System.out.println(\"sum[1..3] = \" + (pre[4] - pre[1]));\n        System.out.println(\"best = \" + kadane(a));\n    }\n}"
        },
        {
          "from": "q",
          "to": "ans",
          "label": "2",
          "note": "-2 + 5 - 1 = 2, found in O(1).",
          "kind": "ok",
          "vars": {
            "sum": 2
          },
          "code": "public class Main {\n    static int[] prefix(int[] a) {\n        int[] pre = new int[a.length + 1];\n        for (int i = 0; i < a.length; i++) pre[i + 1] = pre[i] + a[i];\n        return pre;\n    }\n\n    static int kadane(int[] a) {\n        int cur = a[0], best = a[0];\n        for (int i = 1; i < a.length; i++) {\n            cur = Math.max(a[i], cur + a[i]);   // extend or restart\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {3, -2, 5, -1, 4};\n        int[] pre = prefix(a);\n        System.out.println(Arrays.toString(pre));\n        System.out.println(\"sum[1..3] = \" + (pre[4] - pre[1]));\n        System.out.println(\"best = \" + kadane(a));\n    }\n}"
        }
      ]
    }
  ]
};
