FLOWS["dsa-dp-1d/house-robber"] = {
  "title": "House Robber",
  "nodes": [
    {
      "id": "h",
      "label": "house value",
      "sub": "",
      "icon": "🏠",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "take",
      "label": "take: prev2 + x",
      "sub": "",
      "icon": "💰",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "skip",
      "label": "skip: prev1",
      "sub": "",
      "icon": "⏭️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "best",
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
          "from": "h",
          "to": "take",
          "label": "2",
          "note": "[2,7,9,3,1]: best 2.",
          "vars": {
            "x": 2,
            "best": 2
          },
          "code": "public class Main {\n    static int rob(int[] nums) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : nums) { int cur = Math.max(prev1, prev2 + x); prev2 = prev1; prev1 = cur; }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{1, 2, 3, 1}) + \" \" + rob(new int[]{2, 7, 9, 3, 1}) + \" \" + rob(new int[]{2, 1, 1, 2}));\n    }\n}"
        },
        {
          "from": "h",
          "to": "take",
          "label": "7 vs 2",
          "note": "Take 7 alone.",
          "vars": {
            "x": 7,
            "best": 7
          },
          "code": "public class Main {\n    static int rob(int[] nums) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : nums) { int cur = Math.max(prev1, prev2 + x); prev2 = prev1; prev1 = cur; }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{1, 2, 3, 1}) + \" \" + rob(new int[]{2, 7, 9, 3, 1}) + \" \" + rob(new int[]{2, 1, 1, 2}));\n    }\n}"
        },
        {
          "from": "h",
          "to": "take",
          "label": "9: 2 + 9 = 11",
          "note": "Better than 7.",
          "kind": "ok",
          "vars": {
            "x": 9,
            "best": 11
          },
          "code": "public class Main {\n    static int rob(int[] nums) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : nums) { int cur = Math.max(prev1, prev2 + x); prev2 = prev1; prev1 = cur; }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{1, 2, 3, 1}) + \" \" + rob(new int[]{2, 7, 9, 3, 1}) + \" \" + rob(new int[]{2, 1, 1, 2}));\n    }\n}"
        },
        {
          "from": "h",
          "to": "skip",
          "label": "3: 7 + 3 = 10 < 11",
          "note": "Skip.",
          "kind": "warn",
          "vars": {
            "x": 3,
            "best": 11
          },
          "code": "public class Main {\n    static int rob(int[] nums) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : nums) { int cur = Math.max(prev1, prev2 + x); prev2 = prev1; prev1 = cur; }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{1, 2, 3, 1}) + \" \" + rob(new int[]{2, 7, 9, 3, 1}) + \" \" + rob(new int[]{2, 1, 1, 2}));\n    }\n}"
        },
        {
          "from": "h",
          "to": "take",
          "label": "1: 11 + 1 = 12",
          "note": "2 + 9 + 1.",
          "kind": "ok",
          "vars": {
            "x": 1,
            "best": 12
          },
          "code": "public class Main {\n    static int rob(int[] nums) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : nums) { int cur = Math.max(prev1, prev2 + x); prev2 = prev1; prev1 = cur; }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{1, 2, 3, 1}) + \" \" + rob(new int[]{2, 7, 9, 3, 1}) + \" \" + rob(new int[]{2, 1, 1, 2}));\n    }\n}"
        },
        {
          "from": "take",
          "to": "ans",
          "label": "12",
          "note": "Houses 2, 9 and 1.",
          "kind": "ok",
          "code": "public class Main {\n    static int rob(int[] nums) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : nums) { int cur = Math.max(prev1, prev2 + x); prev2 = prev1; prev1 = cur; }\n        return prev1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{1, 2, 3, 1}) + \" \" + rob(new int[]{2, 7, 9, 3, 1}) + \" \" + rob(new int[]{2, 1, 1, 2}));\n    }\n}"
        }
      ]
    }
  ]
};
