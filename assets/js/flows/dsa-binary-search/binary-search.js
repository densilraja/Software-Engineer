FLOWS["dsa-binary-search/binary-search"] = {
  "title": "Binary Search",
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
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 130,
      "w": 140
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
      "label": "result",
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
          "from": "lo",
          "to": "mid",
          "label": "mid 2: 3 < 9",
          "note": "Target 9 is to the right.",
          "kind": "warn",
          "vars": {
            "lo": 0,
            "hi": 5,
            "mid": 2
          },
          "code": "public class Main {\n    static int search(int[] nums, int target) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {-1, 0, 3, 5, 9, 12};\n        System.out.println(search(nums, 9) + \" \" + search(nums, 2));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "lo",
          "label": "lo = 3",
          "note": "Search [3..5].",
          "vars": {
            "lo": 3
          },
          "code": "public class Main {\n    static int search(int[] nums, int target) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {-1, 0, 3, 5, 9, 12};\n        System.out.println(search(nums, 9) + \" \" + search(nums, 2));\n    }\n}"
        },
        {
          "from": "lo",
          "to": "mid",
          "label": "mid 4: 9 == 9",
          "note": "Found.",
          "kind": "ok",
          "vars": {
            "mid": 4
          },
          "code": "public class Main {\n    static int search(int[] nums, int target) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {-1, 0, 3, 5, 9, 12};\n        System.out.println(search(nums, 9) + \" \" + search(nums, 2));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "ans",
          "label": "4",
          "note": "Two checks.",
          "kind": "ok",
          "code": "public class Main {\n    static int search(int[] nums, int target) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {-1, 0, 3, 5, 9, 12};\n        System.out.println(search(nums, 9) + \" \" + search(nums, 2));\n    }\n}"
        }
      ]
    }
  ]
};
