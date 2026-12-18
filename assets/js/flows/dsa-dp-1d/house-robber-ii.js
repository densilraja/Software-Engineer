FLOWS["dsa-dp-1d/house-robber-ii"] = {
  "title": "House Robber II",
  "nodes": [
    {
      "id": "circle",
      "label": "houses in a circle",
      "sub": "",
      "icon": "⭕",
      "x": 150,
      "y": 130,
      "w": 202
    },
    {
      "id": "a",
      "label": "skip last",
      "sub": "0..n-2",
      "icon": "⬅️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "b",
      "label": "skip first",
      "sub": "1..n-1",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "max",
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
          "from": "circle",
          "to": "a",
          "label": "[1,2,3] without last",
          "note": "[1,2]: best 2.",
          "vars": {
            "caseA": 2
          },
          "code": "public class Main {\n    static int robLine(int[] a, int lo, int hi) {\n        int prev2 = 0, prev1 = 0;\n        for (int i = lo; i <= hi; i++) { int cur = Math.max(prev1, prev2 + a[i]); prev2 = prev1; prev1 = cur; }\n        return prev1;\n    }\n    static int rob(int[] nums) {\n        if (nums.length == 1) return nums[0];\n        return Math.max(robLine(nums, 0, nums.length - 2), robLine(nums, 1, nums.length - 1));\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{2, 3, 2}) + \" \" + rob(new int[]{1, 2, 3, 1}) + \" \" + rob(new int[]{1, 2, 3}) + \" \" + rob(new int[]{5}));\n    }\n}"
        },
        {
          "from": "circle",
          "to": "b",
          "label": "[1,2,3] without first",
          "note": "[2,3]: best 3.",
          "vars": {
            "caseB": 3
          },
          "code": "public class Main {\n    static int robLine(int[] a, int lo, int hi) {\n        int prev2 = 0, prev1 = 0;\n        for (int i = lo; i <= hi; i++) { int cur = Math.max(prev1, prev2 + a[i]); prev2 = prev1; prev1 = cur; }\n        return prev1;\n    }\n    static int rob(int[] nums) {\n        if (nums.length == 1) return nums[0];\n        return Math.max(robLine(nums, 0, nums.length - 2), robLine(nums, 1, nums.length - 1));\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{2, 3, 2}) + \" \" + rob(new int[]{1, 2, 3, 1}) + \" \" + rob(new int[]{1, 2, 3}) + \" \" + rob(new int[]{5}));\n    }\n}"
        },
        {
          "from": "a",
          "to": "ans",
          "label": "max(2, 3) = 3",
          "note": "1 and 3 are neighbours in the circle, so 4 is not allowed.",
          "kind": "ok",
          "code": "public class Main {\n    static int robLine(int[] a, int lo, int hi) {\n        int prev2 = 0, prev1 = 0;\n        for (int i = lo; i <= hi; i++) { int cur = Math.max(prev1, prev2 + a[i]); prev2 = prev1; prev1 = cur; }\n        return prev1;\n    }\n    static int rob(int[] nums) {\n        if (nums.length == 1) return nums[0];\n        return Math.max(robLine(nums, 0, nums.length - 2), robLine(nums, 1, nums.length - 1));\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{2, 3, 2}) + \" \" + rob(new int[]{1, 2, 3, 1}) + \" \" + rob(new int[]{1, 2, 3}) + \" \" + rob(new int[]{5}));\n    }\n}"
        }
      ]
    }
  ]
};
