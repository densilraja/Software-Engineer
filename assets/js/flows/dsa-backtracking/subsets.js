FLOWS["dsa-backtracking/subsets"] = {
  "title": "Subsets",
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
      "id": "add",
      "label": "record copy",
      "sub": "",
      "icon": "📋",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "rec",
      "label": "choose next i",
      "sub": "",
      "icon": "⬇️",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "undo",
      "label": "undo",
      "sub": "",
      "icon": "↩️",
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
          "to": "add",
          "label": "[]",
          "note": "Record the empty subset.",
          "vars": {
            "path": "[]",
            "count": 1
          },
          "code": "public class Main {\n    static List<List<Integer>> subsets(int[] nums) {\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);\n            go(nums, i + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subsets(new int[]{1, 2, 3}));\n        System.out.println(subsets(new int[]{0}));\n    }\n}"
        },
        {
          "from": "rec",
          "to": "add",
          "label": "[1] [1,2] [1,2,3]",
          "note": "Each call records before looping.",
          "kind": "ok",
          "vars": {
            "path": "[1,2,3]",
            "count": 4
          },
          "code": "public class Main {\n    static List<List<Integer>> subsets(int[] nums) {\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);\n            go(nums, i + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subsets(new int[]{1, 2, 3}));\n        System.out.println(subsets(new int[]{0}));\n    }\n}"
        },
        {
          "from": "undo",
          "to": "rec",
          "label": "[1,3]",
          "note": "Undo 3, undo 2, choose 3.",
          "kind": "warn",
          "vars": {
            "path": "[1,3]",
            "count": 5
          },
          "code": "public class Main {\n    static List<List<Integer>> subsets(int[] nums) {\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);\n            go(nums, i + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subsets(new int[]{1, 2, 3}));\n        System.out.println(subsets(new int[]{0}));\n    }\n}"
        },
        {
          "from": "undo",
          "to": "rec",
          "label": "[2] [2,3] [3]",
          "note": "Start from 2, then 3.",
          "kind": "ok",
          "vars": {
            "count": 8
          },
          "code": "public class Main {\n    static List<List<Integer>> subsets(int[] nums) {\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, 0, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);\n            go(nums, i + 1, path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subsets(new int[]{1, 2, 3}));\n        System.out.println(subsets(new int[]{0}));\n    }\n}"
        }
      ]
    }
  ]
};
