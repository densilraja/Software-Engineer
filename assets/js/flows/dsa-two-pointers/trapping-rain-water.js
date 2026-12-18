FLOWS["dsa-two-pointers/trapping-rain-water"] = {
  "title": "Trapping Rain Water",
  "nodes": [
    {
      "id": "l",
      "label": "l, leftMax",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "cmp",
      "label": "h[l] < h[r]?",
      "sub": "lower side decides",
      "icon": "⚖️",
      "x": 850,
      "y": 130,
      "w": 169.6
    },
    {
      "id": "r",
      "label": "r, rightMax",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "water",
      "label": "water",
      "sub": "",
      "icon": "💧",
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
          "from": "cmp",
          "to": "l",
          "label": "process left",
          "note": "[4,2,0,3,2,5]: left is lower (4 < 5).",
          "vars": {
            "l": 0,
            "leftMax": 4,
            "water": 0
          },
          "code": "public class Main {\n    static int trap(int[] h) {\n        int l = 0, r = h.length - 1, leftMax = 0, rightMax = 0, water = 0;\n        while (l < r) {\n            if (h[l] < h[r]) {\n                leftMax = Math.max(leftMax, h[l]);\n                water += leftMax - h[l];\n                l++;\n            } else {\n                rightMax = Math.max(rightMax, h[r]);\n                water += rightMax - h[r];\n                r--;\n            }\n        }\n        return water;\n    }\n\n    static int bruteForce(int[] h) {\n        int water = 0;\n        for (int i = 0; i < h.length; i++) {\n            int lm = 0, rm = 0;\n            for (int j = 0; j <= i; j++) lm = Math.max(lm, h[j]);\n            for (int j = i; j < h.length; j++) rm = Math.max(rm, h[j]);\n            water += Math.min(lm, rm) - h[i];\n        }\n        return water;\n    }\n\n    public static void main(String[] args) {\n        int[] h = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};\n        System.out.println(trap(h) + \" \" + bruteForce(h));\n        System.out.println(trap(new int[]{4, 2, 0, 3, 2, 5}));\n    }\n}"
        },
        {
          "from": "l",
          "to": "water",
          "label": "i=1: 4 - 2 = 2",
          "note": "Water at index 1 is limited by leftMax 4.",
          "kind": "ok",
          "vars": {
            "l": 1,
            "water": 2
          },
          "code": "public class Main {\n    static int trap(int[] h) {\n        int l = 0, r = h.length - 1, leftMax = 0, rightMax = 0, water = 0;\n        while (l < r) {\n            if (h[l] < h[r]) {\n                leftMax = Math.max(leftMax, h[l]);\n                water += leftMax - h[l];\n                l++;\n            } else {\n                rightMax = Math.max(rightMax, h[r]);\n                water += rightMax - h[r];\n                r--;\n            }\n        }\n        return water;\n    }\n\n    static int bruteForce(int[] h) {\n        int water = 0;\n        for (int i = 0; i < h.length; i++) {\n            int lm = 0, rm = 0;\n            for (int j = 0; j <= i; j++) lm = Math.max(lm, h[j]);\n            for (int j = i; j < h.length; j++) rm = Math.max(rm, h[j]);\n            water += Math.min(lm, rm) - h[i];\n        }\n        return water;\n    }\n\n    public static void main(String[] args) {\n        int[] h = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};\n        System.out.println(trap(h) + \" \" + bruteForce(h));\n        System.out.println(trap(new int[]{4, 2, 0, 3, 2, 5}));\n    }\n}"
        },
        {
          "from": "l",
          "to": "water",
          "label": "i=2: 4 - 0 = 4",
          "note": "Deeper here.",
          "kind": "ok",
          "vars": {
            "l": 2,
            "water": 6
          },
          "code": "public class Main {\n    static int trap(int[] h) {\n        int l = 0, r = h.length - 1, leftMax = 0, rightMax = 0, water = 0;\n        while (l < r) {\n            if (h[l] < h[r]) {\n                leftMax = Math.max(leftMax, h[l]);\n                water += leftMax - h[l];\n                l++;\n            } else {\n                rightMax = Math.max(rightMax, h[r]);\n                water += rightMax - h[r];\n                r--;\n            }\n        }\n        return water;\n    }\n\n    static int bruteForce(int[] h) {\n        int water = 0;\n        for (int i = 0; i < h.length; i++) {\n            int lm = 0, rm = 0;\n            for (int j = 0; j <= i; j++) lm = Math.max(lm, h[j]);\n            for (int j = i; j < h.length; j++) rm = Math.max(rm, h[j]);\n            water += Math.min(lm, rm) - h[i];\n        }\n        return water;\n    }\n\n    public static void main(String[] args) {\n        int[] h = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};\n        System.out.println(trap(h) + \" \" + bruteForce(h));\n        System.out.println(trap(new int[]{4, 2, 0, 3, 2, 5}));\n    }\n}"
        },
        {
          "from": "l",
          "to": "water",
          "label": "i=3: 4 - 3 = 1",
          "note": "Shallow.",
          "kind": "ok",
          "vars": {
            "l": 3,
            "water": 7
          },
          "code": "public class Main {\n    static int trap(int[] h) {\n        int l = 0, r = h.length - 1, leftMax = 0, rightMax = 0, water = 0;\n        while (l < r) {\n            if (h[l] < h[r]) {\n                leftMax = Math.max(leftMax, h[l]);\n                water += leftMax - h[l];\n                l++;\n            } else {\n                rightMax = Math.max(rightMax, h[r]);\n                water += rightMax - h[r];\n                r--;\n            }\n        }\n        return water;\n    }\n\n    static int bruteForce(int[] h) {\n        int water = 0;\n        for (int i = 0; i < h.length; i++) {\n            int lm = 0, rm = 0;\n            for (int j = 0; j <= i; j++) lm = Math.max(lm, h[j]);\n            for (int j = i; j < h.length; j++) rm = Math.max(rm, h[j]);\n            water += Math.min(lm, rm) - h[i];\n        }\n        return water;\n    }\n\n    public static void main(String[] args) {\n        int[] h = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};\n        System.out.println(trap(h) + \" \" + bruteForce(h));\n        System.out.println(trap(new int[]{4, 2, 0, 3, 2, 5}));\n    }\n}"
        },
        {
          "from": "l",
          "to": "water",
          "label": "i=4: 4 - 2 = 2",
          "note": "Last bar before the pointers meet.",
          "kind": "ok",
          "vars": {
            "l": 4,
            "water": 9
          },
          "code": "public class Main {\n    static int trap(int[] h) {\n        int l = 0, r = h.length - 1, leftMax = 0, rightMax = 0, water = 0;\n        while (l < r) {\n            if (h[l] < h[r]) {\n                leftMax = Math.max(leftMax, h[l]);\n                water += leftMax - h[l];\n                l++;\n            } else {\n                rightMax = Math.max(rightMax, h[r]);\n                water += rightMax - h[r];\n                r--;\n            }\n        }\n        return water;\n    }\n\n    static int bruteForce(int[] h) {\n        int water = 0;\n        for (int i = 0; i < h.length; i++) {\n            int lm = 0, rm = 0;\n            for (int j = 0; j <= i; j++) lm = Math.max(lm, h[j]);\n            for (int j = i; j < h.length; j++) rm = Math.max(rm, h[j]);\n            water += Math.min(lm, rm) - h[i];\n        }\n        return water;\n    }\n\n    public static void main(String[] args) {\n        int[] h = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};\n        System.out.println(trap(h) + \" \" + bruteForce(h));\n        System.out.println(trap(new int[]{4, 2, 0, 3, 2, 5}));\n    }\n}"
        },
        {
          "at": "water",
          "label": "total 9",
          "note": "One pass, constant space.",
          "kind": "ok",
          "code": "public class Main {\n    static int trap(int[] h) {\n        int l = 0, r = h.length - 1, leftMax = 0, rightMax = 0, water = 0;\n        while (l < r) {\n            if (h[l] < h[r]) {\n                leftMax = Math.max(leftMax, h[l]);\n                water += leftMax - h[l];\n                l++;\n            } else {\n                rightMax = Math.max(rightMax, h[r]);\n                water += rightMax - h[r];\n                r--;\n            }\n        }\n        return water;\n    }\n\n    static int bruteForce(int[] h) {\n        int water = 0;\n        for (int i = 0; i < h.length; i++) {\n            int lm = 0, rm = 0;\n            for (int j = 0; j <= i; j++) lm = Math.max(lm, h[j]);\n            for (int j = i; j < h.length; j++) rm = Math.max(rm, h[j]);\n            water += Math.min(lm, rm) - h[i];\n        }\n        return water;\n    }\n\n    public static void main(String[] args) {\n        int[] h = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};\n        System.out.println(trap(h) + \" \" + bruteForce(h));\n        System.out.println(trap(new int[]{4, 2, 0, 3, 2, 5}));\n    }\n}"
        }
      ]
    }
  ]
};
