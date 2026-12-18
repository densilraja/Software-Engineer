FLOWS["dsa-backtracking/permutations"] = {
  "title": "Permutations",
  "nodes": [
    {
      "id": "pos",
      "label": "next position",
      "sub": "",
      "icon": "🪑",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "try",
      "label": "try unused number",
      "sub": "",
      "icon": "🔢",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "full",
      "label": "path full?",
      "sub": "",
      "icon": "✅",
      "x": 150,
      "y": 390,
      "w": 140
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
          "from": "pos",
          "to": "try",
          "label": "1, then 2, then 3",
          "note": "Fill positions left to right.",
          "vars": {
            "path": "[1,2,3]",
            "used": "111"
          },
          "code": "public class Main {\n    static List<List<Integer>> permute(int[] nums) {\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, new boolean[nums.length], new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> out) {\n        if (path.size() == nums.length) { out.add(new ArrayList<>(path)); return; }\n        for (int i = 0; i < nums.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; path.add(nums[i]);\n            go(nums, used, path, out);\n            used[i] = false; path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(permute(new int[]{1, 2, 3}));\n    }\n}"
        },
        {
          "from": "try",
          "to": "full",
          "label": "record [1,2,3]",
          "note": "Size 3.",
          "kind": "ok",
          "vars": {
            "count": 1
          },
          "code": "public class Main {\n    static List<List<Integer>> permute(int[] nums) {\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, new boolean[nums.length], new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> out) {\n        if (path.size() == nums.length) { out.add(new ArrayList<>(path)); return; }\n        for (int i = 0; i < nums.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; path.add(nums[i]);\n            go(nums, used, path, out);\n            used[i] = false; path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(permute(new int[]{1, 2, 3}));\n    }\n}"
        },
        {
          "from": "full",
          "to": "undo",
          "label": "back to [1]",
          "note": "Free 3 and 2.",
          "kind": "warn",
          "vars": {
            "path": "[1]",
            "used": "100"
          },
          "code": "public class Main {\n    static List<List<Integer>> permute(int[] nums) {\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, new boolean[nums.length], new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> out) {\n        if (path.size() == nums.length) { out.add(new ArrayList<>(path)); return; }\n        for (int i = 0; i < nums.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; path.add(nums[i]);\n            go(nums, used, path, out);\n            used[i] = false; path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(permute(new int[]{1, 2, 3}));\n    }\n}"
        },
        {
          "from": "undo",
          "to": "try",
          "label": "[1,3,2]",
          "note": "Now 3 goes second.",
          "kind": "ok",
          "vars": {
            "path": "[1,3,2]",
            "count": 2
          },
          "code": "public class Main {\n    static List<List<Integer>> permute(int[] nums) {\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, new boolean[nums.length], new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> out) {\n        if (path.size() == nums.length) { out.add(new ArrayList<>(path)); return; }\n        for (int i = 0; i < nums.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; path.add(nums[i]);\n            go(nums, used, path, out);\n            used[i] = false; path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(permute(new int[]{1, 2, 3}));\n    }\n}"
        },
        {
          "from": "pos",
          "to": "full",
          "label": "start with 2, then 3",
          "note": "Four more.",
          "kind": "ok",
          "vars": {
            "count": 6
          },
          "code": "public class Main {\n    static List<List<Integer>> permute(int[] nums) {\n        List<List<Integer>> out = new ArrayList<>();\n        go(nums, new boolean[nums.length], new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> out) {\n        if (path.size() == nums.length) { out.add(new ArrayList<>(path)); return; }\n        for (int i = 0; i < nums.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; path.add(nums[i]);\n            go(nums, used, path, out);\n            used[i] = false; path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(permute(new int[]{1, 2, 3}));\n    }\n}"
        }
      ]
    }
  ]
};
