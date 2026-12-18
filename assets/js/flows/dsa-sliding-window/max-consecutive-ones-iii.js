FLOWS["dsa-sliding-window/max-consecutive-ones-iii"] = {
  "title": "Max Consecutive Ones III",
  "nodes": [
    {
      "id": "r",
      "label": "right grows",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "z",
      "label": "zeros in window",
      "sub": "max k = 2",
      "icon": "0️⃣",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "l",
      "label": "left shrinks",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 148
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
          "from": "r",
          "to": "z",
          "label": "[1,1,1,0,0]",
          "note": "Two zeros allowed: window [0..4], length 5.",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 4,
            "zeros": 2,
            "best": 5
          },
          "code": "public class Main {\n    static int longestOnes(int[] nums, int k) {\n        int l = 0, zeros = 0, best = 0;\n        for (int r = 0; r < nums.length; r++) {\n            if (nums[r] == 0) zeros++;\n            while (zeros > k) if (nums[l++] == 0) zeros--;\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestOnes(new int[]{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0}, 2));\n        System.out.println(longestOnes(new int[]{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1}, 3));\n    }\n}"
        },
        {
          "from": "r",
          "to": "z",
          "label": "third 0",
          "note": "zeros = 3 > k.",
          "kind": "err",
          "vars": {
            "r": 5,
            "zeros": 3
          },
          "code": "public class Main {\n    static int longestOnes(int[] nums, int k) {\n        int l = 0, zeros = 0, best = 0;\n        for (int r = 0; r < nums.length; r++) {\n            if (nums[r] == 0) zeros++;\n            while (zeros > k) if (nums[l++] == 0) zeros--;\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestOnes(new int[]{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0}, 2));\n        System.out.println(longestOnes(new int[]{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1}, 3));\n    }\n}"
        },
        {
          "from": "l",
          "to": "z",
          "label": "l moves to 4",
          "note": "Skip past the first zero at index 3.",
          "kind": "warn",
          "vars": {
            "l": 4,
            "zeros": 2
          },
          "code": "public class Main {\n    static int longestOnes(int[] nums, int k) {\n        int l = 0, zeros = 0, best = 0;\n        for (int r = 0; r < nums.length; r++) {\n            if (nums[r] == 0) zeros++;\n            while (zeros > k) if (nums[l++] == 0) zeros--;\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestOnes(new int[]{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0}, 2));\n        System.out.println(longestOnes(new int[]{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1}, 3));\n    }\n}"
        },
        {
          "from": "r",
          "to": "z",
          "label": "add 1,1,1,1",
          "note": "Window [4..9] has 2 zeros, length 6.",
          "kind": "ok",
          "vars": {
            "r": 9,
            "best": 6
          },
          "code": "public class Main {\n    static int longestOnes(int[] nums, int k) {\n        int l = 0, zeros = 0, best = 0;\n        for (int r = 0; r < nums.length; r++) {\n            if (nums[r] == 0) zeros++;\n            while (zeros > k) if (nums[l++] == 0) zeros--;\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestOnes(new int[]{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0}, 2));\n        System.out.println(longestOnes(new int[]{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1}, 3));\n    }\n}"
        },
        {
          "from": "r",
          "to": "z",
          "label": "last 0",
          "note": "zeros = 3, shrink to l = 5, length 6 again.",
          "kind": "warn",
          "vars": {
            "l": 5,
            "r": 10
          },
          "code": "public class Main {\n    static int longestOnes(int[] nums, int k) {\n        int l = 0, zeros = 0, best = 0;\n        for (int r = 0; r < nums.length; r++) {\n            if (nums[r] == 0) zeros++;\n            while (zeros > k) if (nums[l++] == 0) zeros--;\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestOnes(new int[]{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0}, 2));\n        System.out.println(longestOnes(new int[]{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1}, 3));\n    }\n}"
        },
        {
          "from": "z",
          "to": "ans",
          "label": "6",
          "note": "Longest run after flipping two zeros.",
          "kind": "ok",
          "code": "public class Main {\n    static int longestOnes(int[] nums, int k) {\n        int l = 0, zeros = 0, best = 0;\n        for (int r = 0; r < nums.length; r++) {\n            if (nums[r] == 0) zeros++;\n            while (zeros > k) if (nums[l++] == 0) zeros--;\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestOnes(new int[]{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0}, 2));\n        System.out.println(longestOnes(new int[]{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1}, 3));\n    }\n}"
        }
      ]
    }
  ]
};
