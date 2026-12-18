FLOWS["dsa-greedy/max-subarray-greedy"] = {
  "title": "Maximum Subarray (greedy view)",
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
      "id": "sum",
      "label": "running sum",
      "sub": "",
      "icon": "➕",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "drop",
      "label": "sum < 0: reset",
      "sub": "",
      "icon": "🗑️",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "best",
      "label": "best",
      "sub": "",
      "icon": "🏆",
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
          "to": "sum",
          "label": "-2",
          "note": "best -2, then reset.",
          "kind": "warn",
          "vars": {
            "sum": 0,
            "best": -2
          },
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int sum = 0, best = Integer.MIN_VALUE;\n        for (int x : nums) {\n            sum += x;\n            best = Math.max(best, sum);\n            if (sum < 0) sum = 0;          // greedy: drop a harmful prefix\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}) + \" \" + maxSubArray(new int[]{5, 4, -1, 7, 8}) + \" \" + maxSubArray(new int[]{-1}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "sum",
          "label": "1, -3",
          "note": "sum 1 then -2: reset.",
          "kind": "warn",
          "vars": {
            "sum": 0,
            "best": 1
          },
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int sum = 0, best = Integer.MIN_VALUE;\n        for (int x : nums) {\n            sum += x;\n            best = Math.max(best, sum);\n            if (sum < 0) sum = 0;          // greedy: drop a harmful prefix\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}) + \" \" + maxSubArray(new int[]{5, 4, -1, 7, 8}) + \" \" + maxSubArray(new int[]{-1}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "sum",
          "label": "4, -1, 2, 1",
          "note": "4, 3, 5, 6.",
          "kind": "ok",
          "vars": {
            "sum": 6,
            "best": 6
          },
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int sum = 0, best = Integer.MIN_VALUE;\n        for (int x : nums) {\n            sum += x;\n            best = Math.max(best, sum);\n            if (sum < 0) sum = 0;          // greedy: drop a harmful prefix\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}) + \" \" + maxSubArray(new int[]{5, 4, -1, 7, 8}) + \" \" + maxSubArray(new int[]{-1}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "sum",
          "label": "-5, 4",
          "note": "1, then 5.",
          "vars": {
            "sum": 5,
            "best": 6
          },
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int sum = 0, best = Integer.MIN_VALUE;\n        for (int x : nums) {\n            sum += x;\n            best = Math.max(best, sum);\n            if (sum < 0) sum = 0;          // greedy: drop a harmful prefix\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}) + \" \" + maxSubArray(new int[]{5, 4, -1, 7, 8}) + \" \" + maxSubArray(new int[]{-1}));\n    }\n}"
        },
        {
          "from": "sum",
          "to": "best",
          "label": "6",
          "note": "[4,-1,2,1] is the best subarray.",
          "kind": "ok",
          "code": "public class Main {\n    static int maxSubArray(int[] nums) {\n        int sum = 0, best = Integer.MIN_VALUE;\n        for (int x : nums) {\n            sum += x;\n            best = Math.max(best, sum);\n            if (sum < 0) sum = 0;          // greedy: drop a harmful prefix\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}) + \" \" + maxSubArray(new int[]{5, 4, -1, 7, 8}) + \" \" + maxSubArray(new int[]{-1}));\n    }\n}"
        }
      ]
    }
  ]
};
