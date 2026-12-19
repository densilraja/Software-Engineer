FLOWS["dsa-sliding-window/min-size-subarray-sum"] = {
  "title": "Minimum Size Subarray Sum",
  "nodes": [
    {
      "id": "r",
      "label": "right edge (grow)",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 193
    },
    {
      "id": "win",
      "label": "window sum",
      "sub": "target = 7",
      "icon": "🪟",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "l",
      "label": "left edge (shrink)",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 202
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
          "from": "r",
          "to": "win",
          "label": "2+3+1+2 = 8",
          "note": "[2,3,1,2,4,3]: grow until the sum reaches 7.",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 3,
            "sum": 8,
            "best": 4
          },
          "code": "public class Main {\n    static int minSubArrayLen(int target, int[] nums) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < nums.length; r++) {\n            sum += nums[r];\n            while (sum >= target) {\n                best = Math.min(best, r - l + 1);\n                sum -= nums[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minSubArrayLen(7, new int[]{2, 3, 1, 2, 4, 3}));\n        System.out.println(minSubArrayLen(4, new int[]{1, 4, 4}));\n        System.out.println(minSubArrayLen(11, new int[]{1, 1, 1, 1, 1, 1, 1, 1}));\n    }\n}"
        },
        {
          "from": "l",
          "to": "win",
          "label": "drop 2",
          "note": "Shrink: the sum is 6, too small now.",
          "kind": "warn",
          "vars": {
            "l": 1,
            "sum": 6
          },
          "code": "public class Main {\n    static int minSubArrayLen(int target, int[] nums) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < nums.length; r++) {\n            sum += nums[r];\n            while (sum >= target) {\n                best = Math.min(best, r - l + 1);\n                sum -= nums[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minSubArrayLen(7, new int[]{2, 3, 1, 2, 4, 3}));\n        System.out.println(minSubArrayLen(4, new int[]{1, 4, 4}));\n        System.out.println(minSubArrayLen(11, new int[]{1, 1, 1, 1, 1, 1, 1, 1}));\n    }\n}"
        },
        {
          "from": "r",
          "to": "win",
          "label": "+4 = 10",
          "note": "Grow again.",
          "kind": "ok",
          "vars": {
            "r": 4,
            "sum": 10,
            "best": 4
          },
          "code": "public class Main {\n    static int minSubArrayLen(int target, int[] nums) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < nums.length; r++) {\n            sum += nums[r];\n            while (sum >= target) {\n                best = Math.min(best, r - l + 1);\n                sum -= nums[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minSubArrayLen(7, new int[]{2, 3, 1, 2, 4, 3}));\n        System.out.println(minSubArrayLen(4, new int[]{1, 4, 4}));\n        System.out.println(minSubArrayLen(11, new int[]{1, 1, 1, 1, 1, 1, 1, 1}));\n    }\n}"
        },
        {
          "from": "l",
          "to": "win",
          "label": "drop 3, drop 1",
          "note": "Sums 7 then 6: window [1,2,4] has length 3, then [2,4] is too small.",
          "kind": "ok",
          "vars": {
            "l": 3,
            "sum": 6,
            "best": 3
          },
          "code": "public class Main {\n    static int minSubArrayLen(int target, int[] nums) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < nums.length; r++) {\n            sum += nums[r];\n            while (sum >= target) {\n                best = Math.min(best, r - l + 1);\n                sum -= nums[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minSubArrayLen(7, new int[]{2, 3, 1, 2, 4, 3}));\n        System.out.println(minSubArrayLen(4, new int[]{1, 4, 4}));\n        System.out.println(minSubArrayLen(11, new int[]{1, 1, 1, 1, 1, 1, 1, 1}));\n    }\n}"
        },
        {
          "from": "r",
          "to": "win",
          "label": "+3 = 9",
          "note": "Grow; [2,4,3] then drop 2 gives [4,3] = 7.",
          "kind": "ok",
          "vars": {
            "l": 4,
            "r": 5,
            "sum": 7,
            "best": 2
          },
          "code": "public class Main {\n    static int minSubArrayLen(int target, int[] nums) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < nums.length; r++) {\n            sum += nums[r];\n            while (sum >= target) {\n                best = Math.min(best, r - l + 1);\n                sum -= nums[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minSubArrayLen(7, new int[]{2, 3, 1, 2, 4, 3}));\n        System.out.println(minSubArrayLen(4, new int[]{1, 4, 4}));\n        System.out.println(minSubArrayLen(11, new int[]{1, 1, 1, 1, 1, 1, 1, 1}));\n    }\n}"
        },
        {
          "from": "win",
          "to": "ans",
          "label": "2",
          "note": "[4,3] is the shortest.",
          "kind": "ok",
          "code": "public class Main {\n    static int minSubArrayLen(int target, int[] nums) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < nums.length; r++) {\n            sum += nums[r];\n            while (sum >= target) {\n                best = Math.min(best, r - l + 1);\n                sum -= nums[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minSubArrayLen(7, new int[]{2, 3, 1, 2, 4, 3}));\n        System.out.println(minSubArrayLen(4, new int[]{1, 4, 4}));\n        System.out.println(minSubArrayLen(11, new int[]{1, 1, 1, 1, 1, 1, 1, 1}));\n    }\n}"
        }
      ]
    }
  ]
};
