FLOWS["dsa-backtracking"] = {
  "title": "Subsets of [1, 2, 3]: choose, explore, undo",
  "nodes": [
    {
      "id": "path",
      "label": "current path",
      "sub": "",
      "icon": "🧭",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "choose",
      "label": "choose nums[i]",
      "sub": "",
      "icon": "➕",
      "x": 500,
      "y": 130,
      "w": 166
    },
    {
      "id": "explore",
      "label": "recurse from i + 1",
      "sub": "",
      "icon": "⬇️",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "undo",
      "label": "remove last",
      "sub": "",
      "icon": "↩️",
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
          "to": "out",
          "label": "[]",
          "note": "Every node of the choice tree is a subset.",
          "vars": {
            "path": "[]",
            "count": 1
          },
          "code": "public class Main {\n    // Template: all subsets of nums\n    static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));              // record a COPY\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);                       // choose\n            backtrack(nums, i + 1, path, out);       // explore\n            path.remove(path.size() - 1);            // un-choose\n        }\n    }\n\n    public static void main(String[] args) {\n        List<List<Integer>> out = new ArrayList<>();\n        backtrack(new int[]{1, 2, 3}, 0, new ArrayList<>(), out);\n        System.out.println(out);\n        System.out.println(out.size() + \" subsets = 2^3\");\n    }\n}"
        },
        {
          "from": "choose",
          "to": "explore",
          "label": "[1], [1,2], [1,2,3]",
          "note": "Go deep first.",
          "kind": "ok",
          "vars": {
            "path": "[1,2,3]",
            "count": 4
          },
          "code": "public class Main {\n    // Template: all subsets of nums\n    static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));              // record a COPY\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);                       // choose\n            backtrack(nums, i + 1, path, out);       // explore\n            path.remove(path.size() - 1);            // un-choose\n        }\n    }\n\n    public static void main(String[] args) {\n        List<List<Integer>> out = new ArrayList<>();\n        backtrack(new int[]{1, 2, 3}, 0, new ArrayList<>(), out);\n        System.out.println(out);\n        System.out.println(out.size() + \" subsets = 2^3\");\n    }\n}"
        },
        {
          "from": "explore",
          "to": "undo",
          "label": "back to [1]",
          "note": "Remove 3, then 2.",
          "kind": "warn",
          "vars": {
            "path": "[1]"
          },
          "code": "public class Main {\n    // Template: all subsets of nums\n    static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));              // record a COPY\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);                       // choose\n            backtrack(nums, i + 1, path, out);       // explore\n            path.remove(path.size() - 1);            // un-choose\n        }\n    }\n\n    public static void main(String[] args) {\n        List<List<Integer>> out = new ArrayList<>();\n        backtrack(new int[]{1, 2, 3}, 0, new ArrayList<>(), out);\n        System.out.println(out);\n        System.out.println(out.size() + \" subsets = 2^3\");\n    }\n}"
        },
        {
          "from": "choose",
          "to": "explore",
          "label": "[1,3]",
          "note": "Next choice after 2.",
          "kind": "ok",
          "vars": {
            "path": "[1,3]",
            "count": 5
          },
          "code": "public class Main {\n    // Template: all subsets of nums\n    static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));              // record a COPY\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);                       // choose\n            backtrack(nums, i + 1, path, out);       // explore\n            path.remove(path.size() - 1);            // un-choose\n        }\n    }\n\n    public static void main(String[] args) {\n        List<List<Integer>> out = new ArrayList<>();\n        backtrack(new int[]{1, 2, 3}, 0, new ArrayList<>(), out);\n        System.out.println(out);\n        System.out.println(out.size() + \" subsets = 2^3\");\n    }\n}"
        },
        {
          "from": "undo",
          "to": "choose",
          "label": "[2], [2,3], [3]",
          "note": "Then subsets starting with 2 and 3.",
          "kind": "ok",
          "vars": {
            "count": 8
          },
          "code": "public class Main {\n    // Template: all subsets of nums\n    static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));              // record a COPY\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);                       // choose\n            backtrack(nums, i + 1, path, out);       // explore\n            path.remove(path.size() - 1);            // un-choose\n        }\n    }\n\n    public static void main(String[] args) {\n        List<List<Integer>> out = new ArrayList<>();\n        backtrack(new int[]{1, 2, 3}, 0, new ArrayList<>(), out);\n        System.out.println(out);\n        System.out.println(out.size() + \" subsets = 2^3\");\n    }\n}"
        },
        {
          "from": "out",
          "to": "out",
          "label": "8 subsets",
          "note": "2^3.",
          "kind": "ok",
          "code": "public class Main {\n    // Template: all subsets of nums\n    static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {\n        out.add(new ArrayList<>(path));              // record a COPY\n        for (int i = start; i < nums.length; i++) {\n            path.add(nums[i]);                       // choose\n            backtrack(nums, i + 1, path, out);       // explore\n            path.remove(path.size() - 1);            // un-choose\n        }\n    }\n\n    public static void main(String[] args) {\n        List<List<Integer>> out = new ArrayList<>();\n        backtrack(new int[]{1, 2, 3}, 0, new ArrayList<>(), out);\n        System.out.println(out);\n        System.out.println(out.size() + \" subsets = 2^3\");\n    }\n}"
        }
      ]
    }
  ]
};
