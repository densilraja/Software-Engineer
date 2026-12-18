FLOWS["dsa-binary-search/find-min-rotated"] = {
  "title": "Find Minimum in Rotated Sorted Array",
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
      "label": "nums[mid] vs nums[hi]",
      "sub": "",
      "icon": "⚖️",
      "x": 850,
      "y": 130,
      "w": 229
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
      "label": "minimum",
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
          "from": "lo",
          "to": "mid",
          "label": "mid 3: 7 > 2",
          "note": "[4,5,6,7,0,1,2]: the drop is to the right.",
          "kind": "warn",
          "vars": {
            "lo": 0,
            "hi": 6,
            "mid": 3
          },
          "code": "public class Main {\n    static int findMin(int[] nums) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] > nums[hi]) lo = mid + 1;   // drop is to the right\n            else hi = mid;                            // mid..hi sorted, min is at mid or left\n        }\n        return nums[lo];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMin(new int[]{3, 4, 5, 1, 2}));\n        System.out.println(findMin(new int[]{4, 5, 6, 7, 0, 1, 2}));\n        System.out.println(findMin(new int[]{11, 13, 15, 17}));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "lo",
          "label": "lo = 4",
          "note": "Search [0,1,2].",
          "vars": {
            "lo": 4
          },
          "code": "public class Main {\n    static int findMin(int[] nums) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] > nums[hi]) lo = mid + 1;   // drop is to the right\n            else hi = mid;                            // mid..hi sorted, min is at mid or left\n        }\n        return nums[lo];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMin(new int[]{3, 4, 5, 1, 2}));\n        System.out.println(findMin(new int[]{4, 5, 6, 7, 0, 1, 2}));\n        System.out.println(findMin(new int[]{11, 13, 15, 17}));\n    }\n}"
        },
        {
          "from": "lo",
          "to": "mid",
          "label": "mid 5: 1 < 2",
          "note": "mid..hi sorted, minimum at mid or left.",
          "vars": {
            "mid": 5
          },
          "code": "public class Main {\n    static int findMin(int[] nums) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] > nums[hi]) lo = mid + 1;   // drop is to the right\n            else hi = mid;                            // mid..hi sorted, min is at mid or left\n        }\n        return nums[lo];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMin(new int[]{3, 4, 5, 1, 2}));\n        System.out.println(findMin(new int[]{4, 5, 6, 7, 0, 1, 2}));\n        System.out.println(findMin(new int[]{11, 13, 15, 17}));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "hi",
          "label": "hi = 5",
          "note": "Range [4..5].",
          "vars": {
            "hi": 5
          },
          "code": "public class Main {\n    static int findMin(int[] nums) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] > nums[hi]) lo = mid + 1;   // drop is to the right\n            else hi = mid;                            // mid..hi sorted, min is at mid or left\n        }\n        return nums[lo];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMin(new int[]{3, 4, 5, 1, 2}));\n        System.out.println(findMin(new int[]{4, 5, 6, 7, 0, 1, 2}));\n        System.out.println(findMin(new int[]{11, 13, 15, 17}));\n    }\n}"
        },
        {
          "from": "lo",
          "to": "mid",
          "label": "mid 4: 0 < 1",
          "note": "hi = 4 = lo.",
          "kind": "ok",
          "vars": {
            "mid": 4,
            "hi": 4
          },
          "code": "public class Main {\n    static int findMin(int[] nums) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] > nums[hi]) lo = mid + 1;   // drop is to the right\n            else hi = mid;                            // mid..hi sorted, min is at mid or left\n        }\n        return nums[lo];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMin(new int[]{3, 4, 5, 1, 2}));\n        System.out.println(findMin(new int[]{4, 5, 6, 7, 0, 1, 2}));\n        System.out.println(findMin(new int[]{11, 13, 15, 17}));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "ans",
          "label": "0",
          "note": "nums[4] = 0.",
          "kind": "ok",
          "code": "public class Main {\n    static int findMin(int[] nums) {\n        int lo = 0, hi = nums.length - 1;\n        while (lo < hi) {\n            int mid = lo + (hi - lo) / 2;\n            if (nums[mid] > nums[hi]) lo = mid + 1;   // drop is to the right\n            else hi = mid;                            // mid..hi sorted, min is at mid or left\n        }\n        return nums[lo];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMin(new int[]{3, 4, 5, 1, 2}));\n        System.out.println(findMin(new int[]{4, 5, 6, 7, 0, 1, 2}));\n        System.out.println(findMin(new int[]{11, 13, 15, 17}));\n    }\n}"
        }
      ]
    }
  ]
};
