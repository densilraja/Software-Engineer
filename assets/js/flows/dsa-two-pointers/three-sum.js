FLOWS["dsa-two-pointers/three-sum"] = {
  "title": "3Sum",
  "nodes": [
    {
      "id": "i",
      "label": "fixed nums[i]",
      "sub": "sorted: [-4,-1,-1,0,1,2]",
      "icon": "📌",
      "x": 150,
      "y": 130,
      "w": 212.8
    },
    {
      "id": "l",
      "label": "l",
      "sub": "",
      "icon": "⬅️",
      "x": 850,
      "y": 130,
      "w": 140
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
      "id": "res",
      "label": "triplets",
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
          "from": "i",
          "to": "l",
          "label": "i=0 (-4)",
          "note": "Need l + r = 4; max is 1 + 2 = 3, no match.",
          "kind": "warn",
          "vars": {
            "i": 0
          },
          "code": "public class Main {\n    static List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;          // skip duplicate fixed value\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum < 0) l++;\n                else if (sum > 0) r--;\n                else {\n                    res.add(List.of(nums[i], nums[l], nums[r]));\n                    l++; r--;\n                    while (l < r && nums[l] == nums[l - 1]) l++;     // skip duplicate left values\n                }\n            }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(threeSum(new int[]{-1, 0, 1, 2, -1, -4}));\n        System.out.println(threeSum(new int[]{0, 0, 0, 0}));\n    }\n}"
        },
        {
          "from": "i",
          "to": "l",
          "label": "i=1 (-1)",
          "note": "Need l + r = 1.",
          "vars": {
            "i": 1,
            "l": 2,
            "r": 5
          },
          "code": "public class Main {\n    static List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;          // skip duplicate fixed value\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum < 0) l++;\n                else if (sum > 0) r--;\n                else {\n                    res.add(List.of(nums[i], nums[l], nums[r]));\n                    l++; r--;\n                    while (l < r && nums[l] == nums[l - 1]) l++;     // skip duplicate left values\n                }\n            }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(threeSum(new int[]{-1, 0, 1, 2, -1, -4}));\n        System.out.println(threeSum(new int[]{0, 0, 0, 0}));\n    }\n}"
        },
        {
          "from": "l",
          "to": "res",
          "label": "-1 + 2 = 1 → [-1,-1,2]",
          "note": "Match. Move both pointers.",
          "kind": "ok",
          "vars": {
            "l": 3,
            "r": 4
          },
          "code": "public class Main {\n    static List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;          // skip duplicate fixed value\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum < 0) l++;\n                else if (sum > 0) r--;\n                else {\n                    res.add(List.of(nums[i], nums[l], nums[r]));\n                    l++; r--;\n                    while (l < r && nums[l] == nums[l - 1]) l++;     // skip duplicate left values\n                }\n            }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(threeSum(new int[]{-1, 0, 1, 2, -1, -4}));\n        System.out.println(threeSum(new int[]{0, 0, 0, 0}));\n    }\n}"
        },
        {
          "from": "l",
          "to": "res",
          "label": "0 + 1 = 1 → [-1,0,1]",
          "note": "Second match.",
          "kind": "ok",
          "code": "public class Main {\n    static List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;          // skip duplicate fixed value\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum < 0) l++;\n                else if (sum > 0) r--;\n                else {\n                    res.add(List.of(nums[i], nums[l], nums[r]));\n                    l++; r--;\n                    while (l < r && nums[l] == nums[l - 1]) l++;     // skip duplicate left values\n                }\n            }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(threeSum(new int[]{-1, 0, 1, 2, -1, -4}));\n        System.out.println(threeSum(new int[]{0, 0, 0, 0}));\n    }\n}"
        },
        {
          "from": "i",
          "to": "i",
          "label": "i=2 (-1) skip",
          "note": "Same as previous fixed value: skip to avoid duplicates.",
          "kind": "warn",
          "vars": {
            "i": 2
          },
          "code": "public class Main {\n    static List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;          // skip duplicate fixed value\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum < 0) l++;\n                else if (sum > 0) r--;\n                else {\n                    res.add(List.of(nums[i], nums[l], nums[r]));\n                    l++; r--;\n                    while (l < r && nums[l] == nums[l - 1]) l++;     // skip duplicate left values\n                }\n            }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(threeSum(new int[]{-1, 0, 1, 2, -1, -4}));\n        System.out.println(threeSum(new int[]{0, 0, 0, 0}));\n    }\n}"
        },
        {
          "at": "res",
          "label": "2 triplets",
          "note": "O(n²) total.",
          "kind": "ok",
          "code": "public class Main {\n    static List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;          // skip duplicate fixed value\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum < 0) l++;\n                else if (sum > 0) r--;\n                else {\n                    res.add(List.of(nums[i], nums[l], nums[r]));\n                    l++; r--;\n                    while (l < r && nums[l] == nums[l - 1]) l++;     // skip duplicate left values\n                }\n            }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(threeSum(new int[]{-1, 0, 1, 2, -1, -4}));\n        System.out.println(threeSum(new int[]{0, 0, 0, 0}));\n    }\n}"
        }
      ]
    }
  ]
};
