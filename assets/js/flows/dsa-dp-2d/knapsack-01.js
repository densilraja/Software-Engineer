FLOWS["dsa-dp-2d/knapsack-01"] = {
  "title": "0/1 Knapsack",
  "nodes": [
    {
      "id": "item",
      "label": "item i",
      "sub": "weight, value",
      "icon": "🎒",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "skip",
      "label": "skip",
      "sub": "dp[w]",
      "icon": "⏭️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "take",
      "label": "take",
      "sub": "dp[w - wt] + val",
      "icon": "✅",
      "x": 150,
      "y": 390,
      "w": 155.2
    },
    {
      "id": "ans",
      "label": "dp[W]",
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
          "from": "item",
          "to": "take",
          "label": "1 kg, value 1",
          "note": "W = 7. Every capacity can hold it.",
          "vars": {
            "dp7": 1
          },
          "code": "public class Main {\n    static int knapsack(int[] wt, int[] val, int W) {\n        int[] dp = new int[W + 1];\n        for (int i = 0; i < wt.length; i++)\n            for (int w = W; w >= wt[i]; w--)\n                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);\n        return dp[W];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(knapsack(new int[]{1, 3, 4, 5}, new int[]{1, 4, 5, 7}, 7));\n        System.out.println(knapsack(new int[]{10}, new int[]{5}, 5));\n        System.out.println(knapsack(new int[]{2, 3, 4, 5}, new int[]{3, 4, 5, 6}, 5));\n    }\n}"
        },
        {
          "from": "item",
          "to": "take",
          "label": "3 kg, value 4",
          "note": "dp[7] = dp[4] + 4 = 5.",
          "kind": "ok",
          "vars": {
            "dp7": 5
          },
          "code": "public class Main {\n    static int knapsack(int[] wt, int[] val, int W) {\n        int[] dp = new int[W + 1];\n        for (int i = 0; i < wt.length; i++)\n            for (int w = W; w >= wt[i]; w--)\n                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);\n        return dp[W];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(knapsack(new int[]{1, 3, 4, 5}, new int[]{1, 4, 5, 7}, 7));\n        System.out.println(knapsack(new int[]{10}, new int[]{5}, 5));\n        System.out.println(knapsack(new int[]{2, 3, 4, 5}, new int[]{3, 4, 5, 6}, 5));\n    }\n}"
        },
        {
          "from": "item",
          "to": "take",
          "label": "4 kg, value 5",
          "note": "dp[7] = dp[3] + 5 = 9.",
          "kind": "ok",
          "vars": {
            "dp7": 9
          },
          "code": "public class Main {\n    static int knapsack(int[] wt, int[] val, int W) {\n        int[] dp = new int[W + 1];\n        for (int i = 0; i < wt.length; i++)\n            for (int w = W; w >= wt[i]; w--)\n                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);\n        return dp[W];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(knapsack(new int[]{1, 3, 4, 5}, new int[]{1, 4, 5, 7}, 7));\n        System.out.println(knapsack(new int[]{10}, new int[]{5}, 5));\n        System.out.println(knapsack(new int[]{2, 3, 4, 5}, new int[]{3, 4, 5, 6}, 5));\n    }\n}"
        },
        {
          "from": "item",
          "to": "skip",
          "label": "5 kg, value 7",
          "note": "dp[2] + 7 = 8 < 9: skip.",
          "kind": "warn",
          "vars": {
            "dp7": 9
          },
          "code": "public class Main {\n    static int knapsack(int[] wt, int[] val, int W) {\n        int[] dp = new int[W + 1];\n        for (int i = 0; i < wt.length; i++)\n            for (int w = W; w >= wt[i]; w--)\n                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);\n        return dp[W];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(knapsack(new int[]{1, 3, 4, 5}, new int[]{1, 4, 5, 7}, 7));\n        System.out.println(knapsack(new int[]{10}, new int[]{5}, 5));\n        System.out.println(knapsack(new int[]{2, 3, 4, 5}, new int[]{3, 4, 5, 6}, 5));\n    }\n}"
        },
        {
          "from": "skip",
          "to": "ans",
          "label": "9",
          "note": "3 kg + 4 kg items.",
          "kind": "ok",
          "code": "public class Main {\n    static int knapsack(int[] wt, int[] val, int W) {\n        int[] dp = new int[W + 1];\n        for (int i = 0; i < wt.length; i++)\n            for (int w = W; w >= wt[i]; w--)\n                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);\n        return dp[W];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(knapsack(new int[]{1, 3, 4, 5}, new int[]{1, 4, 5, 7}, 7));\n        System.out.println(knapsack(new int[]{10}, new int[]{5}, 5));\n        System.out.println(knapsack(new int[]{2, 3, 4, 5}, new int[]{3, 4, 5, 6}, 5));\n    }\n}"
        }
      ]
    }
  ]
};
