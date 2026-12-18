FLOWS["dsa-prefix-kadane/range-sum-query"] = {
  "title": "Range Sum Query - Immutable",
  "nodes": [
    {
      "id": "build",
      "label": "build prefix",
      "sub": "once",
      "icon": "🏗️",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "pre",
      "label": "pre array",
      "sub": "",
      "icon": "📊",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "q",
      "label": "query",
      "sub": "pre[r+1] - pre[l]",
      "icon": "❓",
      "x": 150,
      "y": 390,
      "w": 162.4
    },
    {
      "id": "ans",
      "label": "answers",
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
          "from": "build",
          "to": "pre",
          "label": "[0,-2,-2,1,-4,-2,-3]",
          "note": "One pass over [-2,0,3,-5,2,-1].",
          "kind": "ok",
          "vars": {
            "pre": "[0,-2,-2,1,-4,-2,-3]"
          },
          "code": "public class Main {\n    static class NumArray {\n        private final int[] pre;\n        NumArray(int[] nums) {\n            pre = new int[nums.length + 1];\n            for (int i = 0; i < nums.length; i++) pre[i + 1] = pre[i] + nums[i];\n        }\n        int sumRange(int left, int right) { return pre[right + 1] - pre[left]; }\n    }\n\n    public static void main(String[] args) {\n        NumArray na = new NumArray(new int[]{-2, 0, 3, -5, 2, -1});\n        System.out.println(na.sumRange(0, 2) + \" \" + na.sumRange(2, 5) + \" \" + na.sumRange(0, 5));\n    }\n}"
        },
        {
          "from": "pre",
          "to": "q",
          "label": "(0,2): pre[3] - pre[0]",
          "note": "1 - 0 = 1.",
          "kind": "ok",
          "vars": {
            "query": "(0,2)",
            "result": 1
          },
          "code": "public class Main {\n    static class NumArray {\n        private final int[] pre;\n        NumArray(int[] nums) {\n            pre = new int[nums.length + 1];\n            for (int i = 0; i < nums.length; i++) pre[i + 1] = pre[i] + nums[i];\n        }\n        int sumRange(int left, int right) { return pre[right + 1] - pre[left]; }\n    }\n\n    public static void main(String[] args) {\n        NumArray na = new NumArray(new int[]{-2, 0, 3, -5, 2, -1});\n        System.out.println(na.sumRange(0, 2) + \" \" + na.sumRange(2, 5) + \" \" + na.sumRange(0, 5));\n    }\n}"
        },
        {
          "from": "pre",
          "to": "q",
          "label": "(2,5): pre[6] - pre[2]",
          "note": "-3 - (-2) = -1.",
          "kind": "ok",
          "vars": {
            "query": "(2,5)",
            "result": -1
          },
          "code": "public class Main {\n    static class NumArray {\n        private final int[] pre;\n        NumArray(int[] nums) {\n            pre = new int[nums.length + 1];\n            for (int i = 0; i < nums.length; i++) pre[i + 1] = pre[i] + nums[i];\n        }\n        int sumRange(int left, int right) { return pre[right + 1] - pre[left]; }\n    }\n\n    public static void main(String[] args) {\n        NumArray na = new NumArray(new int[]{-2, 0, 3, -5, 2, -1});\n        System.out.println(na.sumRange(0, 2) + \" \" + na.sumRange(2, 5) + \" \" + na.sumRange(0, 5));\n    }\n}"
        },
        {
          "from": "pre",
          "to": "q",
          "label": "(0,5): pre[6] - pre[0]",
          "note": "-3 - 0 = -3.",
          "kind": "ok",
          "vars": {
            "query": "(0,5)",
            "result": -3
          },
          "code": "public class Main {\n    static class NumArray {\n        private final int[] pre;\n        NumArray(int[] nums) {\n            pre = new int[nums.length + 1];\n            for (int i = 0; i < nums.length; i++) pre[i + 1] = pre[i] + nums[i];\n        }\n        int sumRange(int left, int right) { return pre[right + 1] - pre[left]; }\n    }\n\n    public static void main(String[] args) {\n        NumArray na = new NumArray(new int[]{-2, 0, 3, -5, 2, -1});\n        System.out.println(na.sumRange(0, 2) + \" \" + na.sumRange(2, 5) + \" \" + na.sumRange(0, 5));\n    }\n}"
        },
        {
          "from": "q",
          "to": "ans",
          "label": "1 -1 -3",
          "note": "Every query is O(1).",
          "kind": "ok",
          "code": "public class Main {\n    static class NumArray {\n        private final int[] pre;\n        NumArray(int[] nums) {\n            pre = new int[nums.length + 1];\n            for (int i = 0; i < nums.length; i++) pre[i + 1] = pre[i] + nums[i];\n        }\n        int sumRange(int left, int right) { return pre[right + 1] - pre[left]; }\n    }\n\n    public static void main(String[] args) {\n        NumArray na = new NumArray(new int[]{-2, 0, 3, -5, 2, -1});\n        System.out.println(na.sumRange(0, 2) + \" \" + na.sumRange(2, 5) + \" \" + na.sumRange(0, 5));\n    }\n}"
        }
      ]
    }
  ]
};
