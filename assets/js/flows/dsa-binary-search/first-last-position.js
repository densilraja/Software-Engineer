FLOWS["dsa-binary-search/first-last-position"] = {
  "title": "Find First and Last Position of Element",
  "nodes": [
    {
      "id": "lb1",
      "label": "lowerBound(8)",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "lb2",
      "label": "lowerBound(9)",
      "sub": "",
      "icon": "➡️",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "chk",
      "label": "is nums[first] == 8?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 220
    },
    {
      "id": "ans",
      "label": "[first, last]",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 157
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "lb1",
          "to": "lb1",
          "label": "mid 3: 8 >= 8",
          "note": "[5,7,7,8,8,10]: hi = 3, keep looking left.",
          "vars": {
            "lo": 0,
            "hi": 3
          },
          "code": "public class Main {\n    static int lowerBound(int[] a, int t) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= t) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    static int[] searchRange(int[] nums, int target) {\n        int first = lowerBound(nums, target);\n        if (first == nums.length || nums[first] != target) return new int[]{-1, -1};\n        return new int[]{first, lowerBound(nums, target + 1) - 1};\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {5, 7, 7, 8, 8, 10};\n        System.out.println(Arrays.toString(searchRange(nums, 8)) + \" \" + Arrays.toString(searchRange(nums, 6)));\n    }\n}"
        },
        {
          "from": "lb1",
          "to": "chk",
          "label": "first = 3",
          "note": "Index 2 is 7 < 8, so lo = 3.",
          "kind": "ok",
          "vars": {
            "first": 3
          },
          "code": "public class Main {\n    static int lowerBound(int[] a, int t) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= t) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    static int[] searchRange(int[] nums, int target) {\n        int first = lowerBound(nums, target);\n        if (first == nums.length || nums[first] != target) return new int[]{-1, -1};\n        return new int[]{first, lowerBound(nums, target + 1) - 1};\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {5, 7, 7, 8, 8, 10};\n        System.out.println(Arrays.toString(searchRange(nums, 8)) + \" \" + Arrays.toString(searchRange(nums, 6)));\n    }\n}"
        },
        {
          "from": "lb2",
          "to": "lb2",
          "label": "mid 3: 8 < 9",
          "note": "lo = 4, then 5.",
          "vars": {
            "lo": 5
          },
          "code": "public class Main {\n    static int lowerBound(int[] a, int t) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= t) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    static int[] searchRange(int[] nums, int target) {\n        int first = lowerBound(nums, target);\n        if (first == nums.length || nums[first] != target) return new int[]{-1, -1};\n        return new int[]{first, lowerBound(nums, target + 1) - 1};\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {5, 7, 7, 8, 8, 10};\n        System.out.println(Arrays.toString(searchRange(nums, 8)) + \" \" + Arrays.toString(searchRange(nums, 6)));\n    }\n}"
        },
        {
          "from": "lb2",
          "to": "ans",
          "label": "last = 5 - 1 = 4",
          "note": "First index > 8 is 5.",
          "kind": "ok",
          "vars": {
            "last": 4
          },
          "code": "public class Main {\n    static int lowerBound(int[] a, int t) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= t) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    static int[] searchRange(int[] nums, int target) {\n        int first = lowerBound(nums, target);\n        if (first == nums.length || nums[first] != target) return new int[]{-1, -1};\n        return new int[]{first, lowerBound(nums, target + 1) - 1};\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {5, 7, 7, 8, 8, 10};\n        System.out.println(Arrays.toString(searchRange(nums, 8)) + \" \" + Arrays.toString(searchRange(nums, 6)));\n    }\n}"
        },
        {
          "from": "chk",
          "to": "ans",
          "label": "[3, 4]",
          "note": "Two O(log n) searches.",
          "kind": "ok",
          "code": "public class Main {\n    static int lowerBound(int[] a, int t) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (a[mid] >= t) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }\n\n    static int[] searchRange(int[] nums, int target) {\n        int first = lowerBound(nums, target);\n        if (first == nums.length || nums[first] != target) return new int[]{-1, -1};\n        return new int[]{first, lowerBound(nums, target + 1) - 1};\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {5, 7, 7, 8, 8, 10};\n        System.out.println(Arrays.toString(searchRange(nums, 8)) + \" \" + Arrays.toString(searchRange(nums, 6)));\n    }\n}"
        }
      ]
    }
  ]
};
