FLOWS["dsa-dp-1d/min-cost-climbing-stairs"] = {
  "title": "Min Cost Climbing Stairs",
  "nodes": [
    {
      "id": "a",
      "label": "dp[i-2]",
      "sub": "",
      "icon": "🪜",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "b",
      "label": "dp[i-1]",
      "sub": "",
      "icon": "🪜",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "c",
      "label": "dp[i] = cost + min",
      "sub": "",
      "icon": "💰",
      "x": 150,
      "y": 390,
      "w": 202
    },
    {
      "id": "ans",
      "label": "min of last two",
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
          "from": "a",
          "to": "c",
          "label": "dp[0] 10, dp[1] 15",
          "note": "[10,15,20].",
          "vars": {
            "a": 10,
            "b": 15
          },
          "code": "public class Main {\n    static int minCostClimbingStairs(int[] cost) {\n        int a = cost[0], b = cost[1];\n        for (int i = 2; i < cost.length; i++) { int c = cost[i] + Math.min(a, b); a = b; b = c; }\n        return Math.min(a, b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minCostClimbingStairs(new int[]{10, 15, 20}));\n        System.out.println(minCostClimbingStairs(new int[]{1, 100, 1, 1, 1, 100, 1, 1, 100, 1}));\n    }\n}"
        },
        {
          "from": "b",
          "to": "c",
          "label": "dp[2] = 20 + 10 = 30",
          "note": "Come from step 0.",
          "vars": {
            "a": 15,
            "b": 30
          },
          "code": "public class Main {\n    static int minCostClimbingStairs(int[] cost) {\n        int a = cost[0], b = cost[1];\n        for (int i = 2; i < cost.length; i++) { int c = cost[i] + Math.min(a, b); a = b; b = c; }\n        return Math.min(a, b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minCostClimbingStairs(new int[]{10, 15, 20}));\n        System.out.println(minCostClimbingStairs(new int[]{1, 100, 1, 1, 1, 100, 1, 1, 100, 1}));\n    }\n}"
        },
        {
          "from": "c",
          "to": "ans",
          "label": "min(15, 30) = 15",
          "note": "Start at step 1 and jump two to the top.",
          "kind": "ok",
          "code": "public class Main {\n    static int minCostClimbingStairs(int[] cost) {\n        int a = cost[0], b = cost[1];\n        for (int i = 2; i < cost.length; i++) { int c = cost[i] + Math.min(a, b); a = b; b = c; }\n        return Math.min(a, b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minCostClimbingStairs(new int[]{10, 15, 20}));\n        System.out.println(minCostClimbingStairs(new int[]{1, 100, 1, 1, 1, 100, 1, 1, 100, 1}));\n    }\n}"
        }
      ]
    }
  ]
};
