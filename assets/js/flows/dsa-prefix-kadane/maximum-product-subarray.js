FLOWS["dsa-prefix-kadane/maximum-product-subarray"] = {
  "title": "Maximum Product Subarray",
  "nodes": [
    {
      "id": "x",
      "label": "next number",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "hi",
      "label": "max product ending here",
      "sub": "",
      "icon": "⬆️",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "lo",
      "label": "min product ending here",
      "sub": "",
      "icon": "⬇️",
      "x": 150,
      "y": 390,
      "w": 230
    },
    {
      "id": "ans",
      "label": "best",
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
          "from": "x",
          "to": "hi",
          "label": "-2",
          "note": "[-2,3,-4]: start hi = lo = -2.",
          "vars": {
            "x": -2,
            "hi": -2,
            "lo": -2,
            "best": -2
          },
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int hi = nums[0], lo = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            if (x < 0) { int t = hi; hi = lo; lo = t; }\n            hi = Math.max(x, hi * x);\n            lo = Math.min(x, lo * x);\n            best = Math.max(best, hi);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}));\n        System.out.println(maxProduct(new int[]{-2, 0, -1}));\n        System.out.println(maxProduct(new int[]{-2, 3, -4}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "hi",
          "label": "3",
          "note": "hi = max(3, -6) = 3, lo = min(3, -6) = -6.",
          "kind": "ok",
          "vars": {
            "x": 3,
            "hi": 3,
            "lo": -6,
            "best": 3
          },
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int hi = nums[0], lo = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            if (x < 0) { int t = hi; hi = lo; lo = t; }\n            hi = Math.max(x, hi * x);\n            lo = Math.min(x, lo * x);\n            best = Math.max(best, hi);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}));\n        System.out.println(maxProduct(new int[]{-2, 0, -1}));\n        System.out.println(maxProduct(new int[]{-2, 3, -4}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "lo",
          "label": "-4: swap",
          "note": "Negative: swap so hi = -6, lo = 3.",
          "kind": "warn",
          "vars": {
            "x": -4,
            "hi": -6,
            "lo": 3
          },
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int hi = nums[0], lo = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            if (x < 0) { int t = hi; hi = lo; lo = t; }\n            hi = Math.max(x, hi * x);\n            lo = Math.min(x, lo * x);\n            best = Math.max(best, hi);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}));\n        System.out.println(maxProduct(new int[]{-2, 0, -1}));\n        System.out.println(maxProduct(new int[]{-2, 3, -4}));\n    }\n}"
        },
        {
          "from": "lo",
          "to": "hi",
          "label": "hi = 24",
          "note": "hi = max(-4, -6 × -4) = 24, lo = min(-4, 3 × -4) = -12.",
          "kind": "ok",
          "vars": {
            "hi": 24,
            "lo": -12,
            "best": 24
          },
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int hi = nums[0], lo = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            if (x < 0) { int t = hi; hi = lo; lo = t; }\n            hi = Math.max(x, hi * x);\n            lo = Math.min(x, lo * x);\n            best = Math.max(best, hi);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}));\n        System.out.println(maxProduct(new int[]{-2, 0, -1}));\n        System.out.println(maxProduct(new int[]{-2, 3, -4}));\n    }\n}"
        },
        {
          "from": "hi",
          "to": "ans",
          "label": "24",
          "note": "The whole array multiplies to 24.",
          "kind": "ok",
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int hi = nums[0], lo = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            if (x < 0) { int t = hi; hi = lo; lo = t; }\n            hi = Math.max(x, hi * x);\n            lo = Math.min(x, lo * x);\n            best = Math.max(best, hi);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}));\n        System.out.println(maxProduct(new int[]{-2, 0, -1}));\n        System.out.println(maxProduct(new int[]{-2, 3, -4}));\n    }\n}"
        }
      ]
    }
  ]
};
