FLOWS["dsa-arrays-hashing/min-array-changes"] = {
  "title": "Minimum Array Changes to Make Differences Equal",
  "nodes": [
    {
      "id": "p",
      "label": "mirror pairs",
      "sub": "(1,3) (0,4) (1,2)",
      "icon": "🪑",
      "x": 150,
      "y": 130,
      "w": 162.4
    },
    {
      "id": "d",
      "label": "gap d, reach",
      "sub": "",
      "icon": "📏",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "x",
      "label": "try each X",
      "sub": "0..k",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "Answer",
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
          "from": "p",
          "to": "d",
          "label": "(1,3): d=2, reach=3",
          "note": "nums = [1,0,1,2,4,3], k = 4. Pair 1.",
          "vars": {
            "d": 2,
            "reach": 3
          },
          "code": "public class Main {\n    static int minChanges(int[] nums, int k) {\n        int n = nums.length, pairs = n / 2;\n        int[] same = new int[k + 1];      // pairs whose gap is already X\n        int[] reachCnt = new int[k + 2];  // pairs whose one-change reach is exactly r\n        for (int i = 0; i < pairs; i++) {\n            int a = nums[i], b = nums[n - 1 - i];\n            int d = Math.abs(a - b);\n            int reach = Math.max(Math.max(a, b), k - Math.min(a, b));\n            same[d]++;\n            reachCnt[reach]++;\n        }\n        int best = Integer.MAX_VALUE, tooFar = 0;     // tooFar = pairs with reach < X\n        for (int x = 0; x <= k; x++) {\n            if (x > 0) tooFar += reachCnt[x - 1];\n            int cost = (pairs - same[x]) + tooFar;\n            best = Math.min(best, cost);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minChanges(new int[]{1, 0, 1, 2, 4, 3}, 4));\n        System.out.println(minChanges(new int[]{0, 1, 2, 3, 3, 6, 5, 4}, 6));\n    }\n}"
        },
        {
          "from": "p",
          "to": "d",
          "label": "(0,4): d=4, reach=4",
          "note": "Pair 2.",
          "vars": {
            "d": 4,
            "reach": 4
          },
          "code": "public class Main {\n    static int minChanges(int[] nums, int k) {\n        int n = nums.length, pairs = n / 2;\n        int[] same = new int[k + 1];      // pairs whose gap is already X\n        int[] reachCnt = new int[k + 2];  // pairs whose one-change reach is exactly r\n        for (int i = 0; i < pairs; i++) {\n            int a = nums[i], b = nums[n - 1 - i];\n            int d = Math.abs(a - b);\n            int reach = Math.max(Math.max(a, b), k - Math.min(a, b));\n            same[d]++;\n            reachCnt[reach]++;\n        }\n        int best = Integer.MAX_VALUE, tooFar = 0;     // tooFar = pairs with reach < X\n        for (int x = 0; x <= k; x++) {\n            if (x > 0) tooFar += reachCnt[x - 1];\n            int cost = (pairs - same[x]) + tooFar;\n            best = Math.min(best, cost);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minChanges(new int[]{1, 0, 1, 2, 4, 3}, 4));\n        System.out.println(minChanges(new int[]{0, 1, 2, 3, 3, 6, 5, 4}, 6));\n    }\n}"
        },
        {
          "from": "p",
          "to": "d",
          "label": "(1,2): d=1, reach=3",
          "note": "Pair 3.",
          "vars": {
            "d": 1,
            "reach": 3
          },
          "code": "public class Main {\n    static int minChanges(int[] nums, int k) {\n        int n = nums.length, pairs = n / 2;\n        int[] same = new int[k + 1];      // pairs whose gap is already X\n        int[] reachCnt = new int[k + 2];  // pairs whose one-change reach is exactly r\n        for (int i = 0; i < pairs; i++) {\n            int a = nums[i], b = nums[n - 1 - i];\n            int d = Math.abs(a - b);\n            int reach = Math.max(Math.max(a, b), k - Math.min(a, b));\n            same[d]++;\n            reachCnt[reach]++;\n        }\n        int best = Integer.MAX_VALUE, tooFar = 0;     // tooFar = pairs with reach < X\n        for (int x = 0; x <= k; x++) {\n            if (x > 0) tooFar += reachCnt[x - 1];\n            int cost = (pairs - same[x]) + tooFar;\n            best = Math.min(best, cost);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minChanges(new int[]{1, 0, 1, 2, 4, 3}, 4));\n        System.out.println(minChanges(new int[]{0, 1, 2, 3, 3, 6, 5, 4}, 6));\n    }\n}"
        },
        {
          "from": "d",
          "to": "x",
          "label": "X = 2",
          "note": "Pair 1 costs 0; pairs 2 and 3 can each reach 2 with one change.",
          "kind": "ok",
          "vars": {
            "X": 2,
            "cost": 2
          },
          "code": "public class Main {\n    static int minChanges(int[] nums, int k) {\n        int n = nums.length, pairs = n / 2;\n        int[] same = new int[k + 1];      // pairs whose gap is already X\n        int[] reachCnt = new int[k + 2];  // pairs whose one-change reach is exactly r\n        for (int i = 0; i < pairs; i++) {\n            int a = nums[i], b = nums[n - 1 - i];\n            int d = Math.abs(a - b);\n            int reach = Math.max(Math.max(a, b), k - Math.min(a, b));\n            same[d]++;\n            reachCnt[reach]++;\n        }\n        int best = Integer.MAX_VALUE, tooFar = 0;     // tooFar = pairs with reach < X\n        for (int x = 0; x <= k; x++) {\n            if (x > 0) tooFar += reachCnt[x - 1];\n            int cost = (pairs - same[x]) + tooFar;\n            best = Math.min(best, cost);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minChanges(new int[]{1, 0, 1, 2, 4, 3}, 4));\n        System.out.println(minChanges(new int[]{0, 1, 2, 3, 3, 6, 5, 4}, 6));\n    }\n}"
        },
        {
          "from": "d",
          "to": "x",
          "label": "X = 4",
          "note": "Pair 2 costs 0; pairs 1 and 3 have reach 3 < 4, so 2 changes each.",
          "kind": "warn",
          "vars": {
            "X": 4,
            "cost": 4
          },
          "code": "public class Main {\n    static int minChanges(int[] nums, int k) {\n        int n = nums.length, pairs = n / 2;\n        int[] same = new int[k + 1];      // pairs whose gap is already X\n        int[] reachCnt = new int[k + 2];  // pairs whose one-change reach is exactly r\n        for (int i = 0; i < pairs; i++) {\n            int a = nums[i], b = nums[n - 1 - i];\n            int d = Math.abs(a - b);\n            int reach = Math.max(Math.max(a, b), k - Math.min(a, b));\n            same[d]++;\n            reachCnt[reach]++;\n        }\n        int best = Integer.MAX_VALUE, tooFar = 0;     // tooFar = pairs with reach < X\n        for (int x = 0; x <= k; x++) {\n            if (x > 0) tooFar += reachCnt[x - 1];\n            int cost = (pairs - same[x]) + tooFar;\n            best = Math.min(best, cost);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minChanges(new int[]{1, 0, 1, 2, 4, 3}, 4));\n        System.out.println(minChanges(new int[]{0, 1, 2, 3, 3, 6, 5, 4}, 6));\n    }\n}"
        },
        {
          "from": "x",
          "to": "ans",
          "label": "2",
          "note": "The best X gives 2 changes.",
          "kind": "ok",
          "code": "public class Main {\n    static int minChanges(int[] nums, int k) {\n        int n = nums.length, pairs = n / 2;\n        int[] same = new int[k + 1];      // pairs whose gap is already X\n        int[] reachCnt = new int[k + 2];  // pairs whose one-change reach is exactly r\n        for (int i = 0; i < pairs; i++) {\n            int a = nums[i], b = nums[n - 1 - i];\n            int d = Math.abs(a - b);\n            int reach = Math.max(Math.max(a, b), k - Math.min(a, b));\n            same[d]++;\n            reachCnt[reach]++;\n        }\n        int best = Integer.MAX_VALUE, tooFar = 0;     // tooFar = pairs with reach < X\n        for (int x = 0; x <= k; x++) {\n            if (x > 0) tooFar += reachCnt[x - 1];\n            int cost = (pairs - same[x]) + tooFar;\n            best = Math.min(best, cost);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minChanges(new int[]{1, 0, 1, 2, 4, 3}, 4));\n        System.out.println(minChanges(new int[]{0, 1, 2, 3, 3, 6, 5, 4}, 6));\n    }\n}"
        }
      ]
    }
  ]
};
