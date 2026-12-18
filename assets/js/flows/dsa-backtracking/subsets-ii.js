FLOWS["dsa-backtracking/subsets-ii"] = {
  "title": "Subsets II",
  "nodes": [
    {
      "id": "path",
      "label": "path",
      "sub": "",
      "icon": "🧭",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "skip",
      "label": "same value at same depth?",
      "sub": "",
      "icon": "⏭️",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "rec",
      "label": "recurse",
      "sub": "",
      "icon": "⬇️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "out",
      "label": "answers",
      "sub": "",
      "icon": "📋",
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
          "from": "path",
          "to": "rec",
          "label": "[1] [1,2] [1,2,2]",
          "note": "Sorted [1,2,2]. Depth-first.",
          "kind": "ok",
          "vars": {
            "path": "[1,2,2]",
            "count": 4
          },
          "code": "public class Main {\n    static List<List<Integer>> subsetsWithDup(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));\n        for (int i = start; i < nums.length; i++) {\n            if (i > start && nums[i] == nums[i - 1]) continue;   // skip duplicate branch\n            path.add(nums[i]);\n            go(nums, i + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subsetsWithDup(new int[]{1, 2, 2}));\n        System.out.println(subsetsWithDup(new int[]{4, 4, 4, 1, 4}).size());\n    }\n}"
        },
        {
          "from": "rec",
          "to": "skip",
          "label": "[1] then second 2?",
          "note": "i = 2 > start = 1 and equal: skip.",
          "kind": "warn",
          "code": "public class Main {\n    static List<List<Integer>> subsetsWithDup(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));\n        for (int i = start; i < nums.length; i++) {\n            if (i > start && nums[i] == nums[i - 1]) continue;   // skip duplicate branch\n            path.add(nums[i]);\n            go(nums, i + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subsetsWithDup(new int[]{1, 2, 2}));\n        System.out.println(subsetsWithDup(new int[]{4, 4, 4, 1, 4}).size());\n    }\n}"
        },
        {
          "from": "path",
          "to": "rec",
          "label": "[2] [2,2]",
          "note": "Start a branch with the first 2.",
          "kind": "ok",
          "vars": {
            "path": "[2,2]",
            "count": 6
          },
          "code": "public class Main {\n    static List<List<Integer>> subsetsWithDup(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));\n        for (int i = start; i < nums.length; i++) {\n            if (i > start && nums[i] == nums[i - 1]) continue;   // skip duplicate branch\n            path.add(nums[i]);\n            go(nums, i + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subsetsWithDup(new int[]{1, 2, 2}));\n        System.out.println(subsetsWithDup(new int[]{4, 4, 4, 1, 4}).size());\n    }\n}"
        },
        {
          "from": "skip",
          "to": "out",
          "label": "skip [2] again",
          "note": "The second 2 at depth 0 is skipped.",
          "kind": "warn",
          "vars": {
            "count": 6
          },
          "code": "public class Main {\n    static List<List<Integer>> subsetsWithDup(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));\n        for (int i = start; i < nums.length; i++) {\n            if (i > start && nums[i] == nums[i - 1]) continue;   // skip duplicate branch\n            path.add(nums[i]);\n            go(nums, i + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subsetsWithDup(new int[]{1, 2, 2}));\n        System.out.println(subsetsWithDup(new int[]{4, 4, 4, 1, 4}).size());\n    }\n}"
        }
      ]
    }
  ]
};
