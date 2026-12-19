FLOWS["dsa-binary-search/search-insert-position"] = {
  "title": "Search Insert Position",
  "nodes": [
    {
      "id": "lo",
      "label": "lo",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "mid",
      "label": "mid",
      "sub": "nums[mid] < target ?",
      "icon": "🎯",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "hi",
      "label": "hi",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "Answer",
      "sub": "",
      "icon": "📍",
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
          "at": "mid",
          "label": "mid = 2, nums = 5",
          "note": "[1,3,5,6], target 2: 5 is not < 2.",
          "vars": {
            "lo": 0,
            "hi": 4,
            "mid": 2
          },
          "code": "public class Main {\n    static int searchInsert(int[] nums, int target) {\n        int lo = 0, hi = nums.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] < target) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 6};\n        System.out.println(searchInsert(a, 5));\n        System.out.println(searchInsert(a, 2));\n        System.out.println(searchInsert(a, 7));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "hi",
          "label": "hi = 2",
          "note": "The answer is in [0, 2).",
          "kind": "ok",
          "vars": {
            "lo": 0,
            "hi": 2
          },
          "code": "public class Main {\n    static int searchInsert(int[] nums, int target) {\n        int lo = 0, hi = nums.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] < target) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 6};\n        System.out.println(searchInsert(a, 5));\n        System.out.println(searchInsert(a, 2));\n        System.out.println(searchInsert(a, 7));\n    }\n}"
        },
        {
          "at": "mid",
          "label": "mid = 1, nums = 3",
          "note": "3 is not < 2.",
          "vars": {
            "mid": 1
          },
          "code": "public class Main {\n    static int searchInsert(int[] nums, int target) {\n        int lo = 0, hi = nums.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] < target) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 6};\n        System.out.println(searchInsert(a, 5));\n        System.out.println(searchInsert(a, 2));\n        System.out.println(searchInsert(a, 7));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "hi",
          "label": "hi = 1",
          "note": "Range [0, 1).",
          "kind": "ok",
          "vars": {
            "lo": 0,
            "hi": 1
          },
          "code": "public class Main {\n    static int searchInsert(int[] nums, int target) {\n        int lo = 0, hi = nums.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] < target) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 6};\n        System.out.println(searchInsert(a, 5));\n        System.out.println(searchInsert(a, 2));\n        System.out.println(searchInsert(a, 7));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "lo",
          "label": "mid = 0, 1 < 2 → lo = 1",
          "note": "Move lo past 1.",
          "kind": "ok",
          "vars": {
            "lo": 1,
            "hi": 1
          },
          "code": "public class Main {\n    static int searchInsert(int[] nums, int target) {\n        int lo = 0, hi = nums.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] < target) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 6};\n        System.out.println(searchInsert(a, 5));\n        System.out.println(searchInsert(a, 2));\n        System.out.println(searchInsert(a, 7));\n    }\n}"
        },
        {
          "from": "lo",
          "to": "ans",
          "label": "1",
          "note": "lo == hi: insert 2 at index 1.",
          "kind": "ok",
          "code": "public class Main {\n    static int searchInsert(int[] nums, int target) {\n        int lo = 0, hi = nums.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] < target) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 6};\n        System.out.println(searchInsert(a, 5));\n        System.out.println(searchInsert(a, 2));\n        System.out.println(searchInsert(a, 7));\n    }\n}"
        }
      ]
    }
  ]
};
