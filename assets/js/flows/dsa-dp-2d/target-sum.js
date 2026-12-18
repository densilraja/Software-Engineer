FLOWS["dsa-dp-2d/target-sum"] = {
  "title": "Target Sum",
  "nodes": [
    {
      "id": "alg",
      "label": "P = (total + target) / 2",
      "sub": "",
      "icon": "🧮",
      "x": 150,
      "y": 130,
      "w": 230
    },
    {
      "id": "x",
      "label": "next number",
      "sub": "",
      "icon": "🔢",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "dp",
      "label": "ways to make s",
      "sub": "",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "ans",
      "label": "dp[P]",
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
          "from": "alg",
          "to": "dp",
          "label": "P = (5 + 3) / 2 = 4",
          "note": "[1,1,1,1,1], target 3.",
          "vars": {
            "P": 4,
            "dp": "[1,0,0,0,0]"
          },
          "code": "public class Main {\n    static int findTargetSumWays(int[] nums, int target) {\n        int total = Arrays.stream(nums).sum();\n        if (Math.abs(target) > total || (total + target) % 2 != 0) return 0;\n        int p = (total + target) / 2;\n        int[] dp = new int[p + 1];\n        dp[0] = 1;\n        for (int x : nums)\n            for (int s = p; s >= x; s--) dp[s] += dp[s - x];\n        return dp[p];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findTargetSumWays(new int[]{1, 1, 1, 1, 1}, 3) + \" \" + findTargetSumWays(new int[]{1}, 1) + \" \" + findTargetSumWays(new int[]{0, 0, 1}, 1));\n    }\n}"
        },
        {
          "from": "x",
          "to": "dp",
          "label": "first 1",
          "note": "Sum 1 can now be made one way.",
          "vars": {
            "dp": "[1,1,0,0,0]"
          },
          "code": "public class Main {\n    static int findTargetSumWays(int[] nums, int target) {\n        int total = Arrays.stream(nums).sum();\n        if (Math.abs(target) > total || (total + target) % 2 != 0) return 0;\n        int p = (total + target) / 2;\n        int[] dp = new int[p + 1];\n        dp[0] = 1;\n        for (int x : nums)\n            for (int s = p; s >= x; s--) dp[s] += dp[s - x];\n        return dp[p];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findTargetSumWays(new int[]{1, 1, 1, 1, 1}, 3) + \" \" + findTargetSumWays(new int[]{1}, 1) + \" \" + findTargetSumWays(new int[]{0, 0, 1}, 1));\n    }\n}"
        },
        {
          "from": "x",
          "to": "dp",
          "label": "second, third 1",
          "note": "Pascal's triangle appears.",
          "vars": {
            "dp": "[1,3,3,1,0]"
          },
          "code": "public class Main {\n    static int findTargetSumWays(int[] nums, int target) {\n        int total = Arrays.stream(nums).sum();\n        if (Math.abs(target) > total || (total + target) % 2 != 0) return 0;\n        int p = (total + target) / 2;\n        int[] dp = new int[p + 1];\n        dp[0] = 1;\n        for (int x : nums)\n            for (int s = p; s >= x; s--) dp[s] += dp[s - x];\n        return dp[p];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findTargetSumWays(new int[]{1, 1, 1, 1, 1}, 3) + \" \" + findTargetSumWays(new int[]{1}, 1) + \" \" + findTargetSumWays(new int[]{0, 0, 1}, 1));\n    }\n}"
        },
        {
          "from": "x",
          "to": "dp",
          "label": "fourth, fifth 1",
          "note": "Each new 1 adds the row shifted by one.",
          "kind": "ok",
          "vars": {
            "dp": "[1,5,10,10,5]"
          },
          "code": "public class Main {\n    static int findTargetSumWays(int[] nums, int target) {\n        int total = Arrays.stream(nums).sum();\n        if (Math.abs(target) > total || (total + target) % 2 != 0) return 0;\n        int p = (total + target) / 2;\n        int[] dp = new int[p + 1];\n        dp[0] = 1;\n        for (int x : nums)\n            for (int s = p; s >= x; s--) dp[s] += dp[s - x];\n        return dp[p];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findTargetSumWays(new int[]{1, 1, 1, 1, 1}, 3) + \" \" + findTargetSumWays(new int[]{1}, 1) + \" \" + findTargetSumWays(new int[]{0, 0, 1}, 1));\n    }\n}"
        },
        {
          "from": "dp",
          "to": "ans",
          "label": "5",
          "note": "Choose which 4 of the 5 ones are positive.",
          "kind": "ok",
          "code": "public class Main {\n    static int findTargetSumWays(int[] nums, int target) {\n        int total = Arrays.stream(nums).sum();\n        if (Math.abs(target) > total || (total + target) % 2 != 0) return 0;\n        int p = (total + target) / 2;\n        int[] dp = new int[p + 1];\n        dp[0] = 1;\n        for (int x : nums)\n            for (int s = p; s >= x; s--) dp[s] += dp[s - x];\n        return dp[p];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findTargetSumWays(new int[]{1, 1, 1, 1, 1}, 3) + \" \" + findTargetSumWays(new int[]{1}, 1) + \" \" + findTargetSumWays(new int[]{0, 0, 1}, 1));\n    }\n}"
        }
      ]
    }
  ]
};
