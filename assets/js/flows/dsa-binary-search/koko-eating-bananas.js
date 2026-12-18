FLOWS["dsa-binary-search/koko-eating-bananas"] = {
  "title": "Koko Eating Bananas",
  "nodes": [
    {
      "id": "range",
      "label": "speed range",
      "sub": "[lo, hi]",
      "icon": "📏",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "k",
      "label": "try speed k",
      "sub": "",
      "icon": "🍌",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "hrs",
      "label": "hours needed",
      "sub": "sum ceil(p/k)",
      "icon": "⏱️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "min speed",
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
          "from": "range",
          "to": "k",
          "label": "k = 6",
          "note": "[3,6,7,11], h = 8. Range [1, 11].",
          "vars": {
            "lo": 1,
            "hi": 11,
            "k": 6
          },
          "code": "public class Main {\n    static int minEatingSpeed(int[] piles, int h) {\n        int lo = 1, hi = Arrays.stream(piles).max().getAsInt();\n        while (lo < hi) {\n            int k = lo + (hi - lo) / 2;\n            long hours = 0;\n            for (int p : piles) hours += (p + k - 1) / k;\n            if (hours <= h) hi = k; else lo = k + 1;      // k works: try slower\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minEatingSpeed(new int[]{3, 6, 7, 11}, 8));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6));\n    }\n}"
        },
        {
          "from": "k",
          "to": "hrs",
          "label": "1+1+2+2 = 6",
          "note": "6 <= 8: works, try slower: hi = 6.",
          "kind": "ok",
          "vars": {
            "hours": 6,
            "hi": 6
          },
          "code": "public class Main {\n    static int minEatingSpeed(int[] piles, int h) {\n        int lo = 1, hi = Arrays.stream(piles).max().getAsInt();\n        while (lo < hi) {\n            int k = lo + (hi - lo) / 2;\n            long hours = 0;\n            for (int p : piles) hours += (p + k - 1) / k;\n            if (hours <= h) hi = k; else lo = k + 1;      // k works: try slower\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minEatingSpeed(new int[]{3, 6, 7, 11}, 8));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6));\n    }\n}"
        },
        {
          "from": "k",
          "to": "hrs",
          "label": "k = 3: 1+2+3+4 = 10",
          "note": "Too slow: lo = 4.",
          "kind": "err",
          "vars": {
            "k": 3,
            "hours": 10,
            "lo": 4
          },
          "code": "public class Main {\n    static int minEatingSpeed(int[] piles, int h) {\n        int lo = 1, hi = Arrays.stream(piles).max().getAsInt();\n        while (lo < hi) {\n            int k = lo + (hi - lo) / 2;\n            long hours = 0;\n            for (int p : piles) hours += (p + k - 1) / k;\n            if (hours <= h) hi = k; else lo = k + 1;      // k works: try slower\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minEatingSpeed(new int[]{3, 6, 7, 11}, 8));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6));\n    }\n}"
        },
        {
          "from": "k",
          "to": "hrs",
          "label": "k = 5: 1+2+2+3 = 8",
          "note": "Works: hi = 5.",
          "kind": "ok",
          "vars": {
            "k": 5,
            "hours": 8,
            "hi": 5
          },
          "code": "public class Main {\n    static int minEatingSpeed(int[] piles, int h) {\n        int lo = 1, hi = Arrays.stream(piles).max().getAsInt();\n        while (lo < hi) {\n            int k = lo + (hi - lo) / 2;\n            long hours = 0;\n            for (int p : piles) hours += (p + k - 1) / k;\n            if (hours <= h) hi = k; else lo = k + 1;      // k works: try slower\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minEatingSpeed(new int[]{3, 6, 7, 11}, 8));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6));\n    }\n}"
        },
        {
          "from": "k",
          "to": "hrs",
          "label": "k = 4: 1+2+2+3 = 8",
          "note": "Works: hi = 4. lo == hi.",
          "kind": "ok",
          "vars": {
            "k": 4,
            "hours": 8,
            "hi": 4
          },
          "code": "public class Main {\n    static int minEatingSpeed(int[] piles, int h) {\n        int lo = 1, hi = Arrays.stream(piles).max().getAsInt();\n        while (lo < hi) {\n            int k = lo + (hi - lo) / 2;\n            long hours = 0;\n            for (int p : piles) hours += (p + k - 1) / k;\n            if (hours <= h) hi = k; else lo = k + 1;      // k works: try slower\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minEatingSpeed(new int[]{3, 6, 7, 11}, 8));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6));\n    }\n}"
        },
        {
          "from": "hrs",
          "to": "ans",
          "label": "4",
          "note": "Slowest speed that finishes in 8 hours.",
          "kind": "ok",
          "code": "public class Main {\n    static int minEatingSpeed(int[] piles, int h) {\n        int lo = 1, hi = Arrays.stream(piles).max().getAsInt();\n        while (lo < hi) {\n            int k = lo + (hi - lo) / 2;\n            long hours = 0;\n            for (int p : piles) hours += (p + k - 1) / k;\n            if (hours <= h) hi = k; else lo = k + 1;      // k works: try slower\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minEatingSpeed(new int[]{3, 6, 7, 11}, 8));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 5));\n        System.out.println(minEatingSpeed(new int[]{30, 11, 23, 4, 20}, 6));\n    }\n}"
        }
      ]
    }
  ]
};
