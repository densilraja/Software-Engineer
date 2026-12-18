FLOWS["dsa-two-pointers/container-most-water"] = {
  "title": "Container With Most Water",
  "nodes": [
    {
      "id": "l",
      "label": "l",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "area",
      "label": "area = width × min height",
      "sub": "",
      "icon": "🪣",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "r",
      "label": "r",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "best",
      "label": "best",
      "sub": "",
      "icon": "🏆",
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
          "from": "l",
          "to": "area",
          "label": "8 × min(1,7) = 8",
          "note": "Widest pair first.",
          "vars": {
            "l": 0,
            "r": 8,
            "best": 8
          },
          "code": "public class Main {\n    static int maxArea(int[] h) {\n        int l = 0, r = h.length - 1, best = 0;\n        while (l < r) {\n            best = Math.max(best, (r - l) * Math.min(h[l], h[r]));\n            if (h[l] < h[r]) l++; else r--;\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7}));\n        System.out.println(maxArea(new int[]{1, 1}));\n    }\n}"
        },
        {
          "at": "l",
          "label": "1 < 7 → l++",
          "note": "Left wall is shorter: move it.",
          "kind": "warn",
          "vars": {
            "l": 1
          },
          "code": "public class Main {\n    static int maxArea(int[] h) {\n        int l = 0, r = h.length - 1, best = 0;\n        while (l < r) {\n            best = Math.max(best, (r - l) * Math.min(h[l], h[r]));\n            if (h[l] < h[r]) l++; else r--;\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7}));\n        System.out.println(maxArea(new int[]{1, 1}));\n    }\n}"
        },
        {
          "from": "l",
          "to": "area",
          "label": "7 × min(8,7) = 49",
          "note": "A much better area.",
          "kind": "ok",
          "vars": {
            "best": 49
          },
          "code": "public class Main {\n    static int maxArea(int[] h) {\n        int l = 0, r = h.length - 1, best = 0;\n        while (l < r) {\n            best = Math.max(best, (r - l) * Math.min(h[l], h[r]));\n            if (h[l] < h[r]) l++; else r--;\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7}));\n        System.out.println(maxArea(new int[]{1, 1}));\n    }\n}"
        },
        {
          "at": "r",
          "label": "7 < 8 → r--",
          "note": "Right wall is shorter now.",
          "vars": {
            "r": 7
          },
          "code": "public class Main {\n    static int maxArea(int[] h) {\n        int l = 0, r = h.length - 1, best = 0;\n        while (l < r) {\n            best = Math.max(best, (r - l) * Math.min(h[l], h[r]));\n            if (h[l] < h[r]) l++; else r--;\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7}));\n        System.out.println(maxArea(new int[]{1, 1}));\n    }\n}"
        },
        {
          "from": "area",
          "to": "best",
          "label": "no larger area later",
          "note": "Every later pair is narrower and can't beat 49.",
          "kind": "ok",
          "vars": {
            "best": 49
          },
          "code": "public class Main {\n    static int maxArea(int[] h) {\n        int l = 0, r = h.length - 1, best = 0;\n        while (l < r) {\n            best = Math.max(best, (r - l) * Math.min(h[l], h[r]));\n            if (h[l] < h[r]) l++; else r--;\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7}));\n        System.out.println(maxArea(new int[]{1, 1}));\n    }\n}"
        }
      ]
    }
  ]
};
