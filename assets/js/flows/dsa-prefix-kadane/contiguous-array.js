FLOWS["dsa-prefix-kadane/contiguous-array"] = {
  "title": "Contiguous Array",
  "nodes": [
    {
      "id": "x",
      "label": "bit",
      "sub": "1 → +1, 0 → -1",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140.8
    },
    {
      "id": "bal",
      "label": "balance",
      "sub": "",
      "icon": "⚖️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "map",
      "label": "first index of balance",
      "sub": "{0: -1}",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 230
    },
    {
      "id": "ans",
      "label": "best length",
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
          "from": "x",
          "to": "bal",
          "label": "0, 0",
          "note": "[0,0,1,0,0,0,1,1]: balance -1, -2 (new, stored).",
          "vars": {
            "i": 1,
            "bal": -2,
            "best": 0
          },
          "code": "public class Main {\n    static int findMaxLength(int[] nums) {\n        Map<Integer, Integer> first = new HashMap<>();\n        first.put(0, -1);\n        int bal = 0, best = 0;\n        for (int i = 0; i < nums.length; i++) {\n            bal += nums[i] == 1 ? 1 : -1;\n            if (first.containsKey(bal)) best = Math.max(best, i - first.get(bal));\n            else first.put(bal, i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxLength(new int[]{0, 1}));\n        System.out.println(findMaxLength(new int[]{0, 1, 0}));\n        System.out.println(findMaxLength(new int[]{0, 0, 1, 0, 0, 0, 1, 1}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "bal",
          "label": "1: bal -1",
          "note": "-1 first seen at 0: length 2 - 0 = 2.",
          "kind": "ok",
          "vars": {
            "i": 2,
            "bal": -1,
            "best": 2
          },
          "code": "public class Main {\n    static int findMaxLength(int[] nums) {\n        Map<Integer, Integer> first = new HashMap<>();\n        first.put(0, -1);\n        int bal = 0, best = 0;\n        for (int i = 0; i < nums.length; i++) {\n            bal += nums[i] == 1 ? 1 : -1;\n            if (first.containsKey(bal)) best = Math.max(best, i - first.get(bal));\n            else first.put(bal, i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxLength(new int[]{0, 1}));\n        System.out.println(findMaxLength(new int[]{0, 1, 0}));\n        System.out.println(findMaxLength(new int[]{0, 0, 1, 0, 0, 0, 1, 1}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "bal",
          "label": "0, 0, 0",
          "note": "Balances -2 (seen at 1, length 2), -3, -4 (new).",
          "vars": {
            "i": 5,
            "bal": -4
          },
          "code": "public class Main {\n    static int findMaxLength(int[] nums) {\n        Map<Integer, Integer> first = new HashMap<>();\n        first.put(0, -1);\n        int bal = 0, best = 0;\n        for (int i = 0; i < nums.length; i++) {\n            bal += nums[i] == 1 ? 1 : -1;\n            if (first.containsKey(bal)) best = Math.max(best, i - first.get(bal));\n            else first.put(bal, i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxLength(new int[]{0, 1}));\n        System.out.println(findMaxLength(new int[]{0, 1, 0}));\n        System.out.println(findMaxLength(new int[]{0, 0, 1, 0, 0, 0, 1, 1}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "bal",
          "label": "1: bal -3",
          "note": "-3 first seen at 4: length 2.",
          "vars": {
            "i": 6,
            "bal": -3
          },
          "code": "public class Main {\n    static int findMaxLength(int[] nums) {\n        Map<Integer, Integer> first = new HashMap<>();\n        first.put(0, -1);\n        int bal = 0, best = 0;\n        for (int i = 0; i < nums.length; i++) {\n            bal += nums[i] == 1 ? 1 : -1;\n            if (first.containsKey(bal)) best = Math.max(best, i - first.get(bal));\n            else first.put(bal, i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxLength(new int[]{0, 1}));\n        System.out.println(findMaxLength(new int[]{0, 1, 0}));\n        System.out.println(findMaxLength(new int[]{0, 0, 1, 0, 0, 0, 1, 1}));\n    }\n}"
        },
        {
          "from": "map",
          "to": "bal",
          "label": "1: bal -2",
          "note": "-2 first seen at 1: length 7 - 1 = 6.",
          "kind": "ok",
          "vars": {
            "i": 7,
            "bal": -2,
            "best": 6
          },
          "code": "public class Main {\n    static int findMaxLength(int[] nums) {\n        Map<Integer, Integer> first = new HashMap<>();\n        first.put(0, -1);\n        int bal = 0, best = 0;\n        for (int i = 0; i < nums.length; i++) {\n            bal += nums[i] == 1 ? 1 : -1;\n            if (first.containsKey(bal)) best = Math.max(best, i - first.get(bal));\n            else first.put(bal, i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxLength(new int[]{0, 1}));\n        System.out.println(findMaxLength(new int[]{0, 1, 0}));\n        System.out.println(findMaxLength(new int[]{0, 0, 1, 0, 0, 0, 1, 1}));\n    }\n}"
        },
        {
          "from": "bal",
          "to": "ans",
          "label": "6",
          "note": "Indices 2..7 hold three 0s and three 1s.",
          "kind": "ok",
          "code": "public class Main {\n    static int findMaxLength(int[] nums) {\n        Map<Integer, Integer> first = new HashMap<>();\n        first.put(0, -1);\n        int bal = 0, best = 0;\n        for (int i = 0; i < nums.length; i++) {\n            bal += nums[i] == 1 ? 1 : -1;\n            if (first.containsKey(bal)) best = Math.max(best, i - first.get(bal));\n            else first.put(bal, i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxLength(new int[]{0, 1}));\n        System.out.println(findMaxLength(new int[]{0, 1, 0}));\n        System.out.println(findMaxLength(new int[]{0, 0, 1, 0, 0, 0, 1, 1}));\n    }\n}"
        }
      ]
    }
  ]
};
