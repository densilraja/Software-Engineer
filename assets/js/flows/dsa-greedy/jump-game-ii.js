FLOWS["dsa-greedy/jump-game-ii"] = {
  "title": "Jump Game II",
  "nodes": [
    {
      "id": "rng",
      "label": "current range",
      "sub": "",
      "icon": "📏",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "far",
      "label": "farthest from range",
      "sub": "",
      "icon": "🏹",
      "x": 850,
      "y": 130,
      "w": 211
    },
    {
      "id": "jump",
      "label": "jump: new range",
      "sub": "",
      "icon": "🦘",
      "x": 150,
      "y": 390,
      "w": 175
    },
    {
      "id": "ans",
      "label": "jumps",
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
          "from": "rng",
          "to": "far",
          "label": "i 0: far 2",
          "note": "[2,3,1,1,4]. Range [0, 0].",
          "vars": {
            "i": 0,
            "far": 2,
            "end": 0
          },
          "code": "public class Main {\n    static int jump(int[] nums) {\n        int jumps = 0, curEnd = 0, far = 0;\n        for (int i = 0; i < nums.length - 1; i++) {\n            far = Math.max(far, i + nums[i]);\n            if (i == curEnd) { jumps++; curEnd = far; }\n        }\n        return jumps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(jump(new int[]{2, 3, 1, 1, 4}) + \" \" + jump(new int[]{2, 3, 0, 1, 4}) + \" \" + jump(new int[]{0}));\n    }\n}"
        },
        {
          "from": "far",
          "to": "jump",
          "label": "jump 1",
          "note": "Range becomes [1, 2].",
          "kind": "ok",
          "vars": {
            "jumps": 1,
            "end": 2
          },
          "code": "public class Main {\n    static int jump(int[] nums) {\n        int jumps = 0, curEnd = 0, far = 0;\n        for (int i = 0; i < nums.length - 1; i++) {\n            far = Math.max(far, i + nums[i]);\n            if (i == curEnd) { jumps++; curEnd = far; }\n        }\n        return jumps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(jump(new int[]{2, 3, 1, 1, 4}) + \" \" + jump(new int[]{2, 3, 0, 1, 4}) + \" \" + jump(new int[]{0}));\n    }\n}"
        },
        {
          "from": "rng",
          "to": "far",
          "label": "i 1: far 4",
          "note": "Index 1 can reach the end.",
          "vars": {
            "i": 1,
            "far": 4
          },
          "code": "public class Main {\n    static int jump(int[] nums) {\n        int jumps = 0, curEnd = 0, far = 0;\n        for (int i = 0; i < nums.length - 1; i++) {\n            far = Math.max(far, i + nums[i]);\n            if (i == curEnd) { jumps++; curEnd = far; }\n        }\n        return jumps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(jump(new int[]{2, 3, 1, 1, 4}) + \" \" + jump(new int[]{2, 3, 0, 1, 4}) + \" \" + jump(new int[]{0}));\n    }\n}"
        },
        {
          "from": "far",
          "to": "jump",
          "label": "i 2 == end: jump 2",
          "note": "Range [3, 4] contains the end.",
          "kind": "ok",
          "vars": {
            "jumps": 2,
            "end": 4
          },
          "code": "public class Main {\n    static int jump(int[] nums) {\n        int jumps = 0, curEnd = 0, far = 0;\n        for (int i = 0; i < nums.length - 1; i++) {\n            far = Math.max(far, i + nums[i]);\n            if (i == curEnd) { jumps++; curEnd = far; }\n        }\n        return jumps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(jump(new int[]{2, 3, 1, 1, 4}) + \" \" + jump(new int[]{2, 3, 0, 1, 4}) + \" \" + jump(new int[]{0}));\n    }\n}"
        },
        {
          "from": "jump",
          "to": "ans",
          "label": "2",
          "note": "0 → 1 → 4.",
          "kind": "ok",
          "code": "public class Main {\n    static int jump(int[] nums) {\n        int jumps = 0, curEnd = 0, far = 0;\n        for (int i = 0; i < nums.length - 1; i++) {\n            far = Math.max(far, i + nums[i]);\n            if (i == curEnd) { jumps++; curEnd = far; }\n        }\n        return jumps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(jump(new int[]{2, 3, 1, 1, 4}) + \" \" + jump(new int[]{2, 3, 0, 1, 4}) + \" \" + jump(new int[]{0}));\n    }\n}"
        }
      ]
    }
  ]
};
