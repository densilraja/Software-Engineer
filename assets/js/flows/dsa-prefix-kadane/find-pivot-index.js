FLOWS["dsa-prefix-kadane/find-pivot-index"] = {
  "title": "Find Pivot Index",
  "nodes": [
    {
      "id": "tot",
      "label": "total = 28",
      "sub": "",
      "icon": "🧮",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "i",
      "label": "index i",
      "sub": "",
      "icon": "👉",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cmp",
      "label": "left == total - left - nums[i] ?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 230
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
          "from": "i",
          "to": "cmp",
          "label": "i = 0: 0 vs 27",
          "note": "[1,7,3,6,5,6]: not balanced.",
          "kind": "warn",
          "vars": {
            "i": 0,
            "left": 0,
            "right": 27
          },
          "code": "public class Main {\n    static int pivotIndex(int[] nums) {\n        int total = 0;\n        for (int x : nums) total += x;\n        int left = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (left == total - left - nums[i]) return i;\n            left += nums[i];\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(pivotIndex(new int[]{1, 7, 3, 6, 5, 6}));\n        System.out.println(pivotIndex(new int[]{1, 2, 3}));\n        System.out.println(pivotIndex(new int[]{2, 1, -1}));\n    }\n}"
        },
        {
          "from": "i",
          "to": "cmp",
          "label": "i = 1: 1 vs 20",
          "note": "Still not.",
          "kind": "warn",
          "vars": {
            "i": 1,
            "left": 1,
            "right": 20
          },
          "code": "public class Main {\n    static int pivotIndex(int[] nums) {\n        int total = 0;\n        for (int x : nums) total += x;\n        int left = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (left == total - left - nums[i]) return i;\n            left += nums[i];\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(pivotIndex(new int[]{1, 7, 3, 6, 5, 6}));\n        System.out.println(pivotIndex(new int[]{1, 2, 3}));\n        System.out.println(pivotIndex(new int[]{2, 1, -1}));\n    }\n}"
        },
        {
          "from": "i",
          "to": "cmp",
          "label": "i = 2: 8 vs 17",
          "note": "Closer.",
          "kind": "warn",
          "vars": {
            "i": 2,
            "left": 8,
            "right": 17
          },
          "code": "public class Main {\n    static int pivotIndex(int[] nums) {\n        int total = 0;\n        for (int x : nums) total += x;\n        int left = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (left == total - left - nums[i]) return i;\n            left += nums[i];\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(pivotIndex(new int[]{1, 7, 3, 6, 5, 6}));\n        System.out.println(pivotIndex(new int[]{1, 2, 3}));\n        System.out.println(pivotIndex(new int[]{2, 1, -1}));\n    }\n}"
        },
        {
          "from": "i",
          "to": "cmp",
          "label": "i = 3: 11 vs 11",
          "note": "Balanced.",
          "kind": "ok",
          "vars": {
            "i": 3,
            "left": 11,
            "right": 11
          },
          "code": "public class Main {\n    static int pivotIndex(int[] nums) {\n        int total = 0;\n        for (int x : nums) total += x;\n        int left = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (left == total - left - nums[i]) return i;\n            left += nums[i];\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(pivotIndex(new int[]{1, 7, 3, 6, 5, 6}));\n        System.out.println(pivotIndex(new int[]{1, 2, 3}));\n        System.out.println(pivotIndex(new int[]{2, 1, -1}));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "3",
          "note": "Index 3 is the pivot.",
          "kind": "ok",
          "code": "public class Main {\n    static int pivotIndex(int[] nums) {\n        int total = 0;\n        for (int x : nums) total += x;\n        int left = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (left == total - left - nums[i]) return i;\n            left += nums[i];\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(pivotIndex(new int[]{1, 7, 3, 6, 5, 6}));\n        System.out.println(pivotIndex(new int[]{1, 2, 3}));\n        System.out.println(pivotIndex(new int[]{2, 1, -1}));\n    }\n}"
        }
      ]
    }
  ]
};
