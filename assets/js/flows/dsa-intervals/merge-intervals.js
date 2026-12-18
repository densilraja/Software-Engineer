FLOWS["dsa-intervals/merge-intervals"] = {
  "title": "Merge Intervals",
  "nodes": [
    {
      "id": "sort",
      "label": "sorted list",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "last",
      "label": "last merged",
      "sub": "",
      "icon": "📌",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cmp",
      "label": "start <= last.end?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 202
    },
    {
      "id": "ans",
      "label": "merged",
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
          "from": "sort",
          "to": "last",
          "label": "[1,3]",
          "note": "Start the result.",
          "vars": {
            "res": "[1,3]"
          },
          "code": "public class Main {\n    static int[][] merge(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        List<int[]> res = new ArrayList<>();\n        for (int[] x : iv) {\n            if (!res.isEmpty() && x[0] <= res.get(res.size() - 1)[1])\n                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], x[1]);\n            else res.add(new int[]{x[0], x[1]});\n        }\n        return res.toArray(new int[0][]);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 3}, {2, 6}, {8, 10}, {15, 18}})));\n        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 4}, {4, 5}})) + \" \" + Arrays.deepToString(merge(new int[][]{{1, 10}, {2, 3}})));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "last",
          "label": "[2,6]: 2 <= 3",
          "note": "Extend to [1,6].",
          "kind": "ok",
          "vars": {
            "res": "[1,6]"
          },
          "code": "public class Main {\n    static int[][] merge(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        List<int[]> res = new ArrayList<>();\n        for (int[] x : iv) {\n            if (!res.isEmpty() && x[0] <= res.get(res.size() - 1)[1])\n                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], x[1]);\n            else res.add(new int[]{x[0], x[1]});\n        }\n        return res.toArray(new int[0][]);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 3}, {2, 6}, {8, 10}, {15, 18}})));\n        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 4}, {4, 5}})) + \" \" + Arrays.deepToString(merge(new int[][]{{1, 10}, {2, 3}})));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "[8,10]: 8 > 6",
          "note": "New block.",
          "kind": "warn",
          "vars": {
            "res": "[1,6] [8,10]"
          },
          "code": "public class Main {\n    static int[][] merge(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        List<int[]> res = new ArrayList<>();\n        for (int[] x : iv) {\n            if (!res.isEmpty() && x[0] <= res.get(res.size() - 1)[1])\n                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], x[1]);\n            else res.add(new int[]{x[0], x[1]});\n        }\n        return res.toArray(new int[0][]);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 3}, {2, 6}, {8, 10}, {15, 18}})));\n        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 4}, {4, 5}})) + \" \" + Arrays.deepToString(merge(new int[][]{{1, 10}, {2, 3}})));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "[15,18]",
          "note": "New block.",
          "kind": "warn",
          "vars": {
            "res": "[1,6] [8,10] [15,18]"
          },
          "code": "public class Main {\n    static int[][] merge(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        List<int[]> res = new ArrayList<>();\n        for (int[] x : iv) {\n            if (!res.isEmpty() && x[0] <= res.get(res.size() - 1)[1])\n                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], x[1]);\n            else res.add(new int[]{x[0], x[1]});\n        }\n        return res.toArray(new int[0][]);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 3}, {2, 6}, {8, 10}, {15, 18}})));\n        System.out.println(Arrays.deepToString(merge(new int[][]{{1, 4}, {4, 5}})) + \" \" + Arrays.deepToString(merge(new int[][]{{1, 10}, {2, 3}})));\n    }\n}"
        }
      ]
    }
  ]
};
