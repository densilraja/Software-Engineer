FLOWS["dsa-binary-search/search-rotated"] = {
  "title": "Search in Rotated Sorted Array",
  "nodes": [
    {
      "id": "mid",
      "label": "mid",
      "sub": "",
      "icon": "🎯",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "sorted",
      "label": "which half is sorted?",
      "sub": "",
      "icon": "🧭",
      "x": 850,
      "y": 130,
      "w": 229
    },
    {
      "id": "move",
      "label": "move lo / hi",
      "sub": "",
      "icon": "↔️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "index",
      "sub": "",
      "icon": "✅",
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
          "from": "mid",
          "to": "sorted",
          "label": "mid 3 = 7",
          "note": "Target 0. nums[0] = 4 <= 7: left half [4..7] sorted.",
          "vars": {
            "lo": 0,
            "hi": 6,
            "mid": 3
          },
          "code": "public class Main {\n    static int search(int[] nums, int target) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[lo] <= nums[mid]) {                                   // left half sorted\n                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;\n            } else {                                                       // right half sorted\n                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {4, 5, 6, 7, 0, 1, 2};\n        System.out.println(search(nums, 0) + \" \" + search(nums, 3) + \" \" + search(nums, 5));\n    }\n}"
        },
        {
          "from": "sorted",
          "to": "move",
          "label": "0 not in [4, 7)",
          "note": "Go right: lo = 4.",
          "kind": "warn",
          "vars": {
            "lo": 4
          },
          "code": "public class Main {\n    static int search(int[] nums, int target) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[lo] <= nums[mid]) {                                   // left half sorted\n                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;\n            } else {                                                       // right half sorted\n                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {4, 5, 6, 7, 0, 1, 2};\n        System.out.println(search(nums, 0) + \" \" + search(nums, 3) + \" \" + search(nums, 5));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "sorted",
          "label": "mid 5 = 1",
          "note": "nums[4] = 0 <= 1: left half [0..1] sorted.",
          "vars": {
            "mid": 5
          },
          "code": "public class Main {\n    static int search(int[] nums, int target) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[lo] <= nums[mid]) {                                   // left half sorted\n                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;\n            } else {                                                       // right half sorted\n                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {4, 5, 6, 7, 0, 1, 2};\n        System.out.println(search(nums, 0) + \" \" + search(nums, 3) + \" \" + search(nums, 5));\n    }\n}"
        },
        {
          "from": "sorted",
          "to": "move",
          "label": "0 in [0, 1)",
          "note": "Go left: hi = 4.",
          "kind": "ok",
          "vars": {
            "hi": 4
          },
          "code": "public class Main {\n    static int search(int[] nums, int target) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[lo] <= nums[mid]) {                                   // left half sorted\n                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;\n            } else {                                                       // right half sorted\n                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {4, 5, 6, 7, 0, 1, 2};\n        System.out.println(search(nums, 0) + \" \" + search(nums, 3) + \" \" + search(nums, 5));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "ans",
          "label": "mid 4 = 0",
          "note": "Found at index 4.",
          "kind": "ok",
          "vars": {
            "mid": 4
          },
          "code": "public class Main {\n    static int search(int[] nums, int target) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[lo] <= nums[mid]) {                                   // left half sorted\n                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;\n            } else {                                                       // right half sorted\n                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {4, 5, 6, 7, 0, 1, 2};\n        System.out.println(search(nums, 0) + \" \" + search(nums, 3) + \" \" + search(nums, 5));\n    }\n}"
        }
      ]
    }
  ]
};
