FLOWS["dsa-dp-2d/coin-change-ii"] = {
  "title": "Coin Change II",
  "nodes": [
    {
      "id": "coin",
      "label": "coin",
      "sub": "outer loop",
      "icon": "🪙",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "amt",
      "label": "amount a",
      "sub": "inner loop",
      "icon": "💰",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "dp",
      "label": "dp[a] += dp[a - c]",
      "sub": "",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 202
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
          "from": "coin",
          "to": "dp",
          "label": "coin 1",
          "note": "One way for every amount.",
          "vars": {
            "dp": "[1,1,1,1,1,1]"
          },
          "code": "public class Main {\n    static int change(int amount, int[] coins) {\n        int[] dp = new int[amount + 1];\n        dp[0] = 1;\n        for (int c : coins)\n            for (int a = c; a <= amount; a++) dp[a] += dp[a - c];\n        return dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(change(5, new int[]{1, 2, 5}) + \" \" + change(3, new int[]{2}) + \" \" + change(10, new int[]{10}));\n    }\n}"
        },
        {
          "from": "coin",
          "to": "dp",
          "label": "coin 2",
          "note": "Add ways that use 2s.",
          "kind": "ok",
          "vars": {
            "dp": "[1,1,2,2,3,3]"
          },
          "code": "public class Main {\n    static int change(int amount, int[] coins) {\n        int[] dp = new int[amount + 1];\n        dp[0] = 1;\n        for (int c : coins)\n            for (int a = c; a <= amount; a++) dp[a] += dp[a - c];\n        return dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(change(5, new int[]{1, 2, 5}) + \" \" + change(3, new int[]{2}) + \" \" + change(10, new int[]{10}));\n    }\n}"
        },
        {
          "from": "coin",
          "to": "dp",
          "label": "coin 5",
          "note": "dp[5] += dp[0].",
          "kind": "ok",
          "vars": {
            "dp": "[1,1,2,2,3,4]"
          },
          "code": "public class Main {\n    static int change(int amount, int[] coins) {\n        int[] dp = new int[amount + 1];\n        dp[0] = 1;\n        for (int c : coins)\n            for (int a = c; a <= amount; a++) dp[a] += dp[a - c];\n        return dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(change(5, new int[]{1, 2, 5}) + \" \" + change(3, new int[]{2}) + \" \" + change(10, new int[]{10}));\n    }\n}"
        },
        {
          "from": "dp",
          "to": "ans",
          "label": "4",
          "note": "5, 2+2+1, 2+1+1+1, 1+1+1+1+1.",
          "kind": "ok",
          "code": "public class Main {\n    static int change(int amount, int[] coins) {\n        int[] dp = new int[amount + 1];\n        dp[0] = 1;\n        for (int c : coins)\n            for (int a = c; a <= amount; a++) dp[a] += dp[a - c];\n        return dp[amount];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(change(5, new int[]{1, 2, 5}) + \" \" + change(3, new int[]{2}) + \" \" + change(10, new int[]{10}));\n    }\n}"
        }
      ]
    }
  ]
};
