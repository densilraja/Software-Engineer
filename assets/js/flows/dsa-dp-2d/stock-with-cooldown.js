FLOWS["dsa-dp-2d/stock-with-cooldown"] = {
  "title": "Best Time to Buy and Sell Stock with Cooldown",
  "nodes": [
    {
      "id": "rest",
      "label": "rest",
      "sub": "free to buy",
      "icon": "😴",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "hold",
      "label": "hold",
      "sub": "own a share",
      "icon": "📦",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "sold",
      "label": "sold",
      "sub": "sold today",
      "icon": "💰",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "max(sold, rest)",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 175
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "rest",
          "to": "hold",
          "label": "day 0: buy at 1",
          "note": "[1,2,3,0,2]: hold = -1.",
          "vars": {
            "hold": -1,
            "sold": "-inf",
            "rest": 0
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;\n        for (int p : prices) {\n            int prevHold = hold, prevSold = sold;\n            hold = Math.max(hold, rest - p);   // keep holding, or buy after resting\n            sold = prevHold + p;               // sell today\n            rest = Math.max(rest, prevSold);   // cooldown or keep resting\n        }\n        return Math.max(sold, rest);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{1, 2, 3, 0, 2}) + \" \" + maxProfit(new int[]{1}) + \" \" + maxProfit(new int[]{6, 1, 3, 2, 4, 7}));\n    }\n}"
        },
        {
          "from": "hold",
          "to": "sold",
          "label": "day 1: sell at 2",
          "note": "sold = 1.",
          "vars": {
            "hold": -1,
            "sold": 1,
            "rest": 0
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;\n        for (int p : prices) {\n            int prevHold = hold, prevSold = sold;\n            hold = Math.max(hold, rest - p);   // keep holding, or buy after resting\n            sold = prevHold + p;               // sell today\n            rest = Math.max(rest, prevSold);   // cooldown or keep resting\n        }\n        return Math.max(sold, rest);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{1, 2, 3, 0, 2}) + \" \" + maxProfit(new int[]{1}) + \" \" + maxProfit(new int[]{6, 1, 3, 2, 4, 7}));\n    }\n}"
        },
        {
          "from": "hold",
          "to": "sold",
          "label": "day 2: sell at 3",
          "note": "sold = 2 (holding from day 0).",
          "kind": "ok",
          "vars": {
            "sold": 2,
            "rest": 1
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;\n        for (int p : prices) {\n            int prevHold = hold, prevSold = sold;\n            hold = Math.max(hold, rest - p);   // keep holding, or buy after resting\n            sold = prevHold + p;               // sell today\n            rest = Math.max(rest, prevSold);   // cooldown or keep resting\n        }\n        return Math.max(sold, rest);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{1, 2, 3, 0, 2}) + \" \" + maxProfit(new int[]{1}) + \" \" + maxProfit(new int[]{6, 1, 3, 2, 4, 7}));\n    }\n}"
        },
        {
          "from": "sold",
          "to": "rest",
          "label": "day 3: cooldown, buy at 0",
          "note": "rest = 2; hold = max(-1, 1 - 0) = 1.",
          "kind": "warn",
          "vars": {
            "hold": 1,
            "sold": -1,
            "rest": 2
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;\n        for (int p : prices) {\n            int prevHold = hold, prevSold = sold;\n            hold = Math.max(hold, rest - p);   // keep holding, or buy after resting\n            sold = prevHold + p;               // sell today\n            rest = Math.max(rest, prevSold);   // cooldown or keep resting\n        }\n        return Math.max(sold, rest);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{1, 2, 3, 0, 2}) + \" \" + maxProfit(new int[]{1}) + \" \" + maxProfit(new int[]{6, 1, 3, 2, 4, 7}));\n    }\n}"
        },
        {
          "from": "hold",
          "to": "sold",
          "label": "day 4: sell at 2",
          "note": "sold = 1 + 2 = 3.",
          "kind": "ok",
          "vars": {
            "sold": 3,
            "rest": 2
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;\n        for (int p : prices) {\n            int prevHold = hold, prevSold = sold;\n            hold = Math.max(hold, rest - p);   // keep holding, or buy after resting\n            sold = prevHold + p;               // sell today\n            rest = Math.max(rest, prevSold);   // cooldown or keep resting\n        }\n        return Math.max(sold, rest);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{1, 2, 3, 0, 2}) + \" \" + maxProfit(new int[]{1}) + \" \" + maxProfit(new int[]{6, 1, 3, 2, 4, 7}));\n    }\n}"
        },
        {
          "from": "sold",
          "to": "ans",
          "label": "3",
          "note": "Buy 1, sell 2, rest, buy 0, sell 2.",
          "kind": "ok",
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int hold = Integer.MIN_VALUE / 2, sold = 0, rest = 0;\n        for (int p : prices) {\n            int prevHold = hold, prevSold = sold;\n            hold = Math.max(hold, rest - p);   // keep holding, or buy after resting\n            sold = prevHold + p;               // sell today\n            rest = Math.max(rest, prevSold);   // cooldown or keep resting\n        }\n        return Math.max(sold, rest);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{1, 2, 3, 0, 2}) + \" \" + maxProfit(new int[]{1}) + \" \" + maxProfit(new int[]{6, 1, 3, 2, 4, 7}));\n    }\n}"
        }
      ]
    }
  ]
};
