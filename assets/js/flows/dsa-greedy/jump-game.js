FLOWS["dsa-greedy/jump-game"] = {
  "title": "Jump Game",
  "nodes": [
    {
      "id": "i",
      "label": "index i",
      "sub": "",
      "icon": "🪨",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "far",
      "label": "farthest reach",
      "sub": "",
      "icon": "🏹",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "chk",
      "label": "i <= far?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "reach end?",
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
          "from": "i",
          "to": "far",
          "label": "i 0: 0 + 3",
          "note": "[3,2,1,0,4].",
          "vars": {
            "i": 0,
            "far": 3
          },
          "code": "public class Main {\n    static boolean canJump(int[] nums) {\n        int far = 0;\n        for (int i = 0; i < nums.length && i <= far; i++) far = Math.max(far, i + nums[i]);\n        return far >= nums.length - 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canJump(new int[]{2, 3, 1, 1, 4}) + \" \" + canJump(new int[]{3, 2, 1, 0, 4}));\n    }\n}"
        },
        {
          "from": "i",
          "to": "far",
          "label": "i 1: 1 + 2",
          "note": "Still 3.",
          "vars": {
            "i": 1,
            "far": 3
          },
          "code": "public class Main {\n    static boolean canJump(int[] nums) {\n        int far = 0;\n        for (int i = 0; i < nums.length && i <= far; i++) far = Math.max(far, i + nums[i]);\n        return far >= nums.length - 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canJump(new int[]{2, 3, 1, 1, 4}) + \" \" + canJump(new int[]{3, 2, 1, 0, 4}));\n    }\n}"
        },
        {
          "from": "i",
          "to": "far",
          "label": "i 2, i 3",
          "note": "Both reach only 3.",
          "kind": "warn",
          "vars": {
            "i": 3,
            "far": 3
          },
          "code": "public class Main {\n    static boolean canJump(int[] nums) {\n        int far = 0;\n        for (int i = 0; i < nums.length && i <= far; i++) far = Math.max(far, i + nums[i]);\n        return far >= nums.length - 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canJump(new int[]{2, 3, 1, 1, 4}) + \" \" + canJump(new int[]{3, 2, 1, 0, 4}));\n    }\n}"
        },
        {
          "from": "chk",
          "to": "ans",
          "label": "i 4 > far",
          "note": "Stuck at the 0: false.",
          "kind": "err",
          "code": "public class Main {\n    static boolean canJump(int[] nums) {\n        int far = 0;\n        for (int i = 0; i < nums.length && i <= far; i++) far = Math.max(far, i + nums[i]);\n        return far >= nums.length - 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canJump(new int[]{2, 3, 1, 1, 4}) + \" \" + canJump(new int[]{3, 2, 1, 0, 4}));\n    }\n}"
        }
      ]
    }
  ]
};
