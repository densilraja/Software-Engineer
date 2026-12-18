FLOWS["dsa-prefix-kadane/maximum-subarray"] = {
  "title": "Maximum Subarray",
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
      "id": "cur",
      "label": "best ending here",
      "sub": "extend or restart",
      "icon": "🔁",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "best",
      "label": "best overall",
      "sub": "",
      "icon": "🏆",
      "x": 150,
      "y": 390,
      "w": 148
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
          "from": "x",
          "to": "cur",
          "label": "-2",
          "note": "Start with the first element.",
          "vars": {
            "x": -2,
            "cur": -2,
            "best": -2
          },
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            cur = Math.max(nums[i], cur + nums[i]);\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));\n        System.out.println(maxSubArray(new int[]{-3, -1, -2}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "cur",
          "label": "1: restart",
          "note": "-2 + 1 < 1, so drop the negative past.",
          "kind": "warn",
          "vars": {
            "x": 1,
            "cur": 1,
            "best": 1
          },
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            cur = Math.max(nums[i], cur + nums[i]);\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));\n        System.out.println(maxSubArray(new int[]{-3, -1, -2}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "cur",
          "label": "-3",
          "note": "1 - 3 = -2 is bigger than -3, extend.",
          "vars": {
            "x": -3,
            "cur": -2
          },
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            cur = Math.max(nums[i], cur + nums[i]);\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));\n        System.out.println(maxSubArray(new int[]{-3, -1, -2}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "cur",
          "label": "4: restart",
          "note": "Restart at 4, best = 4.",
          "kind": "warn",
          "vars": {
            "x": 4,
            "cur": 4,
            "best": 4
          },
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            cur = Math.max(nums[i], cur + nums[i]);\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));\n        System.out.println(maxSubArray(new int[]{-3, -1, -2}));\n    }\n}"
        },
        {
          "from": "cur",
          "to": "best",
          "label": "-1, 2, 1",
          "note": "Running sum 3, 5, 6: best = 6.",
          "kind": "ok",
          "vars": {
            "x": 1,
            "cur": 6,
            "best": 6
          },
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            cur = Math.max(nums[i], cur + nums[i]);\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));\n        System.out.println(maxSubArray(new int[]{-3, -1, -2}));\n    }\n}"
        },
        {
          "from": "best",
          "to": "ans",
          "label": "6",
          "note": "-5 and 4 bring cur to 1 and 5, never above 6.",
          "kind": "ok",
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int cur = nums[0], best = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            cur = Math.max(nums[i], cur + nums[i]);\n            best = Math.max(best, cur);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));\n        System.out.println(maxSubArray(new int[]{-3, -1, -2}));\n    }\n}"
        }
      ]
    }
  ]
};
