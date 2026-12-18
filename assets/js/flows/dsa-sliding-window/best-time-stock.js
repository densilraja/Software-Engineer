FLOWS["dsa-sliding-window/best-time-stock"] = {
  "title": "Best Time to Buy and Sell Stock",
  "nodes": [
    {
      "id": "day",
      "label": "today's price",
      "sub": "",
      "icon": "📅",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "min",
      "label": "min so far",
      "sub": "best buy day",
      "icon": "⬇️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "profit",
      "label": "price - min",
      "sub": "",
      "icon": "💰",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "best profit",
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
          "from": "day",
          "to": "min",
          "label": "7: min = 7",
          "note": "First day only sets the minimum.",
          "vars": {
            "price": 7,
            "min": 7,
            "best": 0
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int min = Integer.MAX_VALUE, best = 0;\n        for (int p : prices) {\n            min = Math.min(min, p);\n            best = Math.max(best, p - min);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4}));\n        System.out.println(maxProfit(new int[]{7, 6, 4, 3, 1}));\n    }\n}"
        },
        {
          "from": "day",
          "to": "min",
          "label": "1: min = 1",
          "note": "New lowest price: the window restarts here.",
          "kind": "warn",
          "vars": {
            "price": 1,
            "min": 1
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int min = Integer.MAX_VALUE, best = 0;\n        for (int p : prices) {\n            min = Math.min(min, p);\n            best = Math.max(best, p - min);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4}));\n        System.out.println(maxProfit(new int[]{7, 6, 4, 3, 1}));\n    }\n}"
        },
        {
          "from": "day",
          "to": "profit",
          "label": "5 - 1 = 4",
          "note": "Selling at 5 gives 4.",
          "kind": "ok",
          "vars": {
            "price": 5,
            "best": 4
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int min = Integer.MAX_VALUE, best = 0;\n        for (int p : prices) {\n            min = Math.min(min, p);\n            best = Math.max(best, p - min);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4}));\n        System.out.println(maxProfit(new int[]{7, 6, 4, 3, 1}));\n    }\n}"
        },
        {
          "from": "day",
          "to": "profit",
          "label": "3 - 1 = 2",
          "note": "Worse than 4, keep 4.",
          "vars": {
            "price": 3
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int min = Integer.MAX_VALUE, best = 0;\n        for (int p : prices) {\n            min = Math.min(min, p);\n            best = Math.max(best, p - min);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4}));\n        System.out.println(maxProfit(new int[]{7, 6, 4, 3, 1}));\n    }\n}"
        },
        {
          "from": "day",
          "to": "profit",
          "label": "6 - 1 = 5",
          "note": "New best.",
          "kind": "ok",
          "vars": {
            "price": 6,
            "best": 5
          },
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int min = Integer.MAX_VALUE, best = 0;\n        for (int p : prices) {\n            min = Math.min(min, p);\n            best = Math.max(best, p - min);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4}));\n        System.out.println(maxProfit(new int[]{7, 6, 4, 3, 1}));\n    }\n}"
        },
        {
          "from": "profit",
          "to": "ans",
          "label": "5",
          "note": "Day 4 (price 4) gives 3, so the answer stays 5.",
          "kind": "ok",
          "code": "public class Main {\n    static int maxProfit(int[] prices) {\n        int min = Integer.MAX_VALUE, best = 0;\n        for (int p : prices) {\n            min = Math.min(min, p);\n            best = Math.max(best, p - min);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4}));\n        System.out.println(maxProfit(new int[]{7, 6, 4, 3, 1}));\n    }\n}"
        }
      ]
    }
  ]
};
