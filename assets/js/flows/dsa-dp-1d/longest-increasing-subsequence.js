FLOWS["dsa-dp-1d/longest-increasing-subsequence"] = {
  "title": "Longest Increasing Subsequence",
  "nodes": [
    {
      "id": "x",
      "label": "next number",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "bs",
      "label": "binary search tails",
      "sub": "first >= x",
      "icon": "🔍",
      "x": 850,
      "y": 130,
      "w": 211
    },
    {
      "id": "tails",
      "label": "tails[]",
      "sub": "",
      "icon": "📚",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "size",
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
          "to": "tails",
          "label": "10, 9, 2",
          "note": "[10,9,2,5,3,7,101,18]: each replaces the first tail.",
          "vars": {
            "tails": "[2]"
          },
          "code": "public class Main {\n    static int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        for (int x : nums) {\n            int lo = 0, hi = size;\n            while (lo < hi) { int mid = (lo + hi) / 2; if (tails[mid] < x) lo = mid + 1; else hi = mid; }\n            tails[lo] = x;\n            if (lo == size) size++;\n        }\n        return size;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLIS(new int[]{10, 9, 2, 5, 3, 7, 101, 18}) + \" \"\n            + lengthOfLIS(new int[]{0, 1, 0, 3, 2, 3}) + \" \" + lengthOfLIS(new int[]{7, 7, 7, 7}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "tails",
          "label": "5 appended, 3 replaces 5",
          "note": "Smaller tail for length 2.",
          "kind": "warn",
          "vars": {
            "tails": "[2,3]"
          },
          "code": "public class Main {\n    static int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        for (int x : nums) {\n            int lo = 0, hi = size;\n            while (lo < hi) { int mid = (lo + hi) / 2; if (tails[mid] < x) lo = mid + 1; else hi = mid; }\n            tails[lo] = x;\n            if (lo == size) size++;\n        }\n        return size;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLIS(new int[]{10, 9, 2, 5, 3, 7, 101, 18}) + \" \"\n            + lengthOfLIS(new int[]{0, 1, 0, 3, 2, 3}) + \" \" + lengthOfLIS(new int[]{7, 7, 7, 7}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "tails",
          "label": "7, 101 appended",
          "note": "Both are bigger than every tail.",
          "kind": "ok",
          "vars": {
            "tails": "[2,3,7,101]"
          },
          "code": "public class Main {\n    static int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        for (int x : nums) {\n            int lo = 0, hi = size;\n            while (lo < hi) { int mid = (lo + hi) / 2; if (tails[mid] < x) lo = mid + 1; else hi = mid; }\n            tails[lo] = x;\n            if (lo == size) size++;\n        }\n        return size;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLIS(new int[]{10, 9, 2, 5, 3, 7, 101, 18}) + \" \"\n            + lengthOfLIS(new int[]{0, 1, 0, 3, 2, 3}) + \" \" + lengthOfLIS(new int[]{7, 7, 7, 7}));\n    }\n}"
        },
        {
          "from": "bs",
          "to": "tails",
          "label": "18 replaces 101",
          "note": "Same length, smaller tail.",
          "kind": "warn",
          "vars": {
            "tails": "[2,3,7,18]"
          },
          "code": "public class Main {\n    static int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        for (int x : nums) {\n            int lo = 0, hi = size;\n            while (lo < hi) { int mid = (lo + hi) / 2; if (tails[mid] < x) lo = mid + 1; else hi = mid; }\n            tails[lo] = x;\n            if (lo == size) size++;\n        }\n        return size;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLIS(new int[]{10, 9, 2, 5, 3, 7, 101, 18}) + \" \"\n            + lengthOfLIS(new int[]{0, 1, 0, 3, 2, 3}) + \" \" + lengthOfLIS(new int[]{7, 7, 7, 7}));\n    }\n}"
        },
        {
          "from": "tails",
          "to": "ans",
          "label": "4",
          "note": "Number of piles.",
          "kind": "ok",
          "code": "public class Main {\n    static int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        for (int x : nums) {\n            int lo = 0, hi = size;\n            while (lo < hi) { int mid = (lo + hi) / 2; if (tails[mid] < x) lo = mid + 1; else hi = mid; }\n            tails[lo] = x;\n            if (lo == size) size++;\n        }\n        return size;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lengthOfLIS(new int[]{10, 9, 2, 5, 3, 7, 101, 18}) + \" \"\n            + lengthOfLIS(new int[]{0, 1, 0, 3, 2, 3}) + \" \" + lengthOfLIS(new int[]{7, 7, 7, 7}));\n    }\n}"
        }
      ]
    }
  ]
};
