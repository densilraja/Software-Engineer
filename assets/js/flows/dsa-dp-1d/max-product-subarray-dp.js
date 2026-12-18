FLOWS["dsa-dp-1d/max-product-subarray-dp"] = {
  "title": "Maximum Product Subarray (DP view)",
  "nodes": [
    {
      "id": "x",
      "label": "nums[i]",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "max",
      "label": "maxDp",
      "sub": "",
      "icon": "⬆️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "min",
      "label": "minDp",
      "sub": "",
      "icon": "⬇️",
      "x": 150,
      "y": 390,
      "w": 140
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
          "to": "max",
          "label": "2",
          "note": "[2,3,-2,4].",
          "vars": {
            "maxDp": 2,
            "minDp": 2,
            "best": 2
          },
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int maxDp = nums[0], minDp = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            int a = x * maxDp, b = x * minDp;\n            maxDp = Math.max(x, Math.max(a, b));\n            minDp = Math.min(x, Math.min(a, b));\n            best = Math.max(best, maxDp);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}) + \" \" + maxProduct(new int[]{-2, 3, -4}) + \" \" + maxProduct(new int[]{-2, 0, -1}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "max",
          "label": "3: 6",
          "note": "2 × 3 = 6, the best so far.",
          "kind": "ok",
          "vars": {
            "maxDp": 6,
            "minDp": 3,
            "best": 6
          },
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int maxDp = nums[0], minDp = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            int a = x * maxDp, b = x * minDp;\n            maxDp = Math.max(x, Math.max(a, b));\n            minDp = Math.min(x, Math.min(a, b));\n            best = Math.max(best, maxDp);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}) + \" \" + maxProduct(new int[]{-2, 3, -4}) + \" \" + maxProduct(new int[]{-2, 0, -1}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "min",
          "label": "-2: min -12",
          "note": "maxDp becomes -2.",
          "kind": "warn",
          "vars": {
            "maxDp": -2,
            "minDp": -12
          },
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int maxDp = nums[0], minDp = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            int a = x * maxDp, b = x * minDp;\n            maxDp = Math.max(x, Math.max(a, b));\n            minDp = Math.min(x, Math.min(a, b));\n            best = Math.max(best, maxDp);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}) + \" \" + maxProduct(new int[]{-2, 3, -4}) + \" \" + maxProduct(new int[]{-2, 0, -1}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "max",
          "label": "4: max(4, -8, -48)",
          "note": "maxDp 4, best stays 6.",
          "vars": {
            "maxDp": 4,
            "minDp": -48
          },
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int maxDp = nums[0], minDp = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            int a = x * maxDp, b = x * minDp;\n            maxDp = Math.max(x, Math.max(a, b));\n            minDp = Math.min(x, Math.min(a, b));\n            best = Math.max(best, maxDp);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}) + \" \" + maxProduct(new int[]{-2, 3, -4}) + \" \" + maxProduct(new int[]{-2, 0, -1}));\n    }\n}"
        },
        {
          "from": "max",
          "to": "ans",
          "label": "6",
          "note": "[2,3].",
          "kind": "ok",
          "code": "public class Main {\n    static int maxProduct(int[] nums) {\n        int maxDp = nums[0], minDp = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            int x = nums[i];\n            int a = x * maxDp, b = x * minDp;\n            maxDp = Math.max(x, Math.max(a, b));\n            minDp = Math.min(x, Math.min(a, b));\n            best = Math.max(best, maxDp);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProduct(new int[]{2, 3, -2, 4}) + \" \" + maxProduct(new int[]{-2, 3, -4}) + \" \" + maxProduct(new int[]{-2, 0, -1}));\n    }\n}"
        }
      ]
    }
  ]
};
