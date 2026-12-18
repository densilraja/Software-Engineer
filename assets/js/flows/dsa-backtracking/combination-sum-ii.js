FLOWS["dsa-backtracking/combination-sum-ii"] = {
  "title": "Combination Sum II",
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
      "id": "rem",
      "label": "remaining",
      "sub": "",
      "icon": "➖",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "rules",
      "label": "skip dup / prune",
      "sub": "",
      "icon": "✂️",
      "x": 150,
      "y": 390,
      "w": 184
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
          "to": "rem",
          "label": "[1,1]: rem 6",
          "note": "Sorted [1,1,2,5,6,7,10].",
          "vars": {
            "path": "[1,1]",
            "rem": 6
          },
          "code": "public class Main {\n    static List<List<Integer>> combinationSum2(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            if (i > start && c[i] == c[i - 1]) continue;\n            path.add(c[i]);\n            go(c, i + 1, rem - c[i], path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum2(new int[]{10, 1, 2, 7, 6, 1, 5}, 8));\n        System.out.println(combinationSum2(new int[]{2, 5, 2, 1, 2}, 5));\n    }\n}"
        },
        {
          "from": "rem",
          "to": "out",
          "label": "[1,1,6]",
          "note": "Second 1 used at a deeper level: allowed.",
          "kind": "ok",
          "vars": {
            "path": "[1,1,6]",
            "rem": 0
          },
          "code": "public class Main {\n    static List<List<Integer>> combinationSum2(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            if (i > start && c[i] == c[i - 1]) continue;\n            path.add(c[i]);\n            go(c, i + 1, rem - c[i], path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum2(new int[]{10, 1, 2, 7, 6, 1, 5}, 8));\n        System.out.println(combinationSum2(new int[]{2, 5, 2, 1, 2}, 5));\n    }\n}"
        },
        {
          "from": "path",
          "to": "out",
          "label": "[1,2,5], [1,7]",
          "note": "More with a single 1.",
          "kind": "ok",
          "code": "public class Main {\n    static List<List<Integer>> combinationSum2(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            if (i > start && c[i] == c[i - 1]) continue;\n            path.add(c[i]);\n            go(c, i + 1, rem - c[i], path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum2(new int[]{10, 1, 2, 7, 6, 1, 5}, 8));\n        System.out.println(combinationSum2(new int[]{2, 5, 2, 1, 2}, 5));\n    }\n}"
        },
        {
          "from": "rules",
          "to": "rules",
          "label": "skip second 1 at depth 0",
          "note": "It would repeat [1,2,5] and [1,7].",
          "kind": "warn",
          "code": "public class Main {\n    static List<List<Integer>> combinationSum2(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            if (i > start && c[i] == c[i - 1]) continue;\n            path.add(c[i]);\n            go(c, i + 1, rem - c[i], path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum2(new int[]{10, 1, 2, 7, 6, 1, 5}, 8));\n        System.out.println(combinationSum2(new int[]{2, 5, 2, 1, 2}, 5));\n    }\n}"
        },
        {
          "from": "path",
          "to": "out",
          "label": "[2,6]",
          "note": "Then 5, 6, 7 alone don't reach 8 with what's left.",
          "kind": "ok",
          "code": "public class Main {\n    static List<List<Integer>> combinationSum2(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            if (i > start && c[i] == c[i - 1]) continue;\n            path.add(c[i]);\n            go(c, i + 1, rem - c[i], path, out);\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum2(new int[]{10, 1, 2, 7, 6, 1, 5}, 8));\n        System.out.println(combinationSum2(new int[]{2, 5, 2, 1, 2}, 5));\n    }\n}"
        }
      ]
    }
  ]
};
