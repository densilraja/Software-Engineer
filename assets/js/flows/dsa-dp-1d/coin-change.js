FLOWS["dsa-dp-1d/coin-change"] = {
  "title": "Coin Change",
  "nodes": [
    {
      "id": "a",
      "label": "amount a",
      "sub": "",
      "icon": "💰",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "try",
      "label": "try each coin",
      "sub": "dp[a - c] + 1",
      "icon": "🪙",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "dp",
      "label": "dp table",
      "sub": "",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "dp[amount]",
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
          "from": "a",
          "to": "try",
          "label": "dp[1..5]",
          "note": "[1,3,4], 6: dp = [0,1,2,1,1,2].",
          "vars": {
            "dp": "[0,1,2,1,1,2]"
          },
          "code": "public class Main {\n    static int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int a = 1; a <= amount; a++)\n            for (int c : coins)\n                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(coinChange(new int[]{1, 2, 5}, 11) + \" \" + coinChange(new int[]{2}, 3) + \" \" + coinChange(new int[]{1}, 0));\n        System.out.println(coinChange(new int[]{1, 3, 4}, 6));\n    }\n}"
        },
        {
          "from": "try",
          "to": "dp",
          "label": "a = 6, coin 1",
          "note": "dp[5] + 1 = 3.",
          "vars": {
            "a": 6,
            "best": 3
          },
          "code": "public class Main {\n    static int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int a = 1; a <= amount; a++)\n            for (int c : coins)\n                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(coinChange(new int[]{1, 2, 5}, 11) + \" \" + coinChange(new int[]{2}, 3) + \" \" + coinChange(new int[]{1}, 0));\n        System.out.println(coinChange(new int[]{1, 3, 4}, 6));\n    }\n}"
        },
        {
          "from": "try",
          "to": "dp",
          "label": "coin 3",
          "note": "dp[3] + 1 = 2.",
          "kind": "ok",
          "vars": {
            "best": 2
          },
          "code": "public class Main {\n    static int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int a = 1; a <= amount; a++)\n            for (int c : coins)\n                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(coinChange(new int[]{1, 2, 5}, 11) + \" \" + coinChange(new int[]{2}, 3) + \" \" + coinChange(new int[]{1}, 0));\n        System.out.println(coinChange(new int[]{1, 3, 4}, 6));\n    }\n}"
        },
        {
          "from": "try",
          "to": "dp",
          "label": "coin 4",
          "note": "dp[2] + 1 = 3, no better.",
          "vars": {
            "best": 2
          },
          "code": "public class Main {\n    static int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int a = 1; a <= amount; a++)\n            for (int c : coins)\n                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(coinChange(new int[]{1, 2, 5}, 11) + \" \" + coinChange(new int[]{2}, 3) + \" \" + coinChange(new int[]{1}, 0));\n        System.out.println(coinChange(new int[]{1, 3, 4}, 6));\n    }\n}"
        },
        {
          "from": "dp",
          "to": "ans",
          "label": "2",
          "note": "3 + 3. Greedy would give 3.",
          "kind": "ok",
          "code": "public class Main {\n    static int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int a = 1; a <= amount; a++)\n            for (int c : coins)\n                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(coinChange(new int[]{1, 2, 5}, 11) + \" \" + coinChange(new int[]{2}, 3) + \" \" + coinChange(new int[]{1}, 0));\n        System.out.println(coinChange(new int[]{1, 3, 4}, 6));\n    }\n}"
        }
      ]
    }
  ]
};
