FLOWS["dsa-backtracking/combination-sum"] = {
  "title": "Combination Sum",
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
      "id": "prune",
      "label": "c[i] > rem: stop",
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
          "label": "[2,2]",
          "note": "[2,3,6,7], target 7: remaining 3.",
          "vars": {
            "path": "[2,2]",
            "rem": 3
          },
          "code": "public class Main {\n    static List<List<Integer>> combinationSum(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            path.add(c[i]);\n            go(c, i, rem - c[i], path, out);     // i: same number may be reused\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum(new int[]{2, 3, 6, 7}, 7));\n        System.out.println(combinationSum(new int[]{2, 3, 5}, 8));\n    }\n}"
        },
        {
          "from": "rem",
          "to": "prune",
          "label": "[2,2,2]: rem 1",
          "note": "Next 2 > 1: prune the whole branch.",
          "kind": "err",
          "vars": {
            "path": "[2,2,2]",
            "rem": 1
          },
          "code": "public class Main {\n    static List<List<Integer>> combinationSum(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            path.add(c[i]);\n            go(c, i, rem - c[i], path, out);     // i: same number may be reused\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum(new int[]{2, 3, 6, 7}, 7));\n        System.out.println(combinationSum(new int[]{2, 3, 5}, 8));\n    }\n}"
        },
        {
          "from": "path",
          "to": "out",
          "label": "[2,2,3]: rem 0",
          "note": "Found.",
          "kind": "ok",
          "vars": {
            "path": "[2,2,3]",
            "rem": 0
          },
          "code": "public class Main {\n    static List<List<Integer>> combinationSum(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            path.add(c[i]);\n            go(c, i, rem - c[i], path, out);     // i: same number may be reused\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum(new int[]{2, 3, 6, 7}, 7));\n        System.out.println(combinationSum(new int[]{2, 3, 5}, 8));\n    }\n}"
        },
        {
          "from": "rem",
          "to": "prune",
          "label": "[2,3], [3,3] ...",
          "note": "rem goes to 2 or 1, nothing fits.",
          "kind": "err",
          "code": "public class Main {\n    static List<List<Integer>> combinationSum(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            path.add(c[i]);\n            go(c, i, rem - c[i], path, out);     // i: same number may be reused\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum(new int[]{2, 3, 6, 7}, 7));\n        System.out.println(combinationSum(new int[]{2, 3, 5}, 8));\n    }\n}"
        },
        {
          "from": "path",
          "to": "out",
          "label": "[7]",
          "note": "Found.",
          "kind": "ok",
          "vars": {
            "path": "[7]",
            "rem": 0
          },
          "code": "public class Main {\n    static List<List<Integer>> combinationSum(int[] c, int target) {\n        Arrays.sort(c);\n        List<List<Integer>> out = new ArrayList<>();\n        go(c, 0, target, new ArrayList<>(), out);\n        return out;\n    }\n    static void go(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> out) {\n        if (rem == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= rem; i++) {\n            path.add(c[i]);\n            go(c, i, rem - c[i], path, out);     // i: same number may be reused\n            path.remove(path.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(combinationSum(new int[]{2, 3, 6, 7}, 7));\n        System.out.println(combinationSum(new int[]{2, 3, 5}, 8));\n    }\n}"
        }
      ]
    }
  ]
};
