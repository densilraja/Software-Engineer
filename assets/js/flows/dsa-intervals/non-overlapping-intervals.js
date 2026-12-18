FLOWS["dsa-intervals/non-overlapping-intervals"] = {
  "title": "Non-overlapping Intervals",
  "nodes": [
    {
      "id": "sort",
      "label": "sort by end",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "keep",
      "label": "start >= lastEnd?",
      "sub": "",
      "icon": "✅",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "drop",
      "label": "overlap: remove",
      "sub": "",
      "icon": "🗑️",
      "x": 150,
      "y": 390,
      "w": 175
    },
    {
      "id": "ans",
      "label": "removed",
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
          "to": "keep",
          "label": "[1,2]",
          "note": "Sorted: [1,2] [2,3] [1,3] [3,4].",
          "kind": "ok",
          "vars": {
            "kept": 1,
            "lastEnd": 2
          },
          "code": "public class Main {\n    static int eraseOverlapIntervals(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[1], b[1]));\n        int kept = 0, lastEnd = Integer.MIN_VALUE;\n        for (int[] x : iv) if (x[0] >= lastEnd) { kept++; lastEnd = x[1]; }\n        return iv.length - kept;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 3}}) + \" \"\n            + eraseOverlapIntervals(new int[][]{{1, 2}, {1, 2}, {1, 2}}) + \" \" + eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}}));\n    }\n}"
        },
        {
          "from": "sort",
          "to": "keep",
          "label": "[2,3]: 2 >= 2",
          "note": "Touching is fine.",
          "kind": "ok",
          "vars": {
            "kept": 2,
            "lastEnd": 3
          },
          "code": "public class Main {\n    static int eraseOverlapIntervals(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[1], b[1]));\n        int kept = 0, lastEnd = Integer.MIN_VALUE;\n        for (int[] x : iv) if (x[0] >= lastEnd) { kept++; lastEnd = x[1]; }\n        return iv.length - kept;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 3}}) + \" \"\n            + eraseOverlapIntervals(new int[][]{{1, 2}, {1, 2}, {1, 2}}) + \" \" + eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}}));\n    }\n}"
        },
        {
          "from": "sort",
          "to": "drop",
          "label": "[1,3]: 1 < 3",
          "note": "Overlaps: remove.",
          "kind": "err",
          "vars": {
            "removed": 1
          },
          "code": "public class Main {\n    static int eraseOverlapIntervals(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[1], b[1]));\n        int kept = 0, lastEnd = Integer.MIN_VALUE;\n        for (int[] x : iv) if (x[0] >= lastEnd) { kept++; lastEnd = x[1]; }\n        return iv.length - kept;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 3}}) + \" \"\n            + eraseOverlapIntervals(new int[][]{{1, 2}, {1, 2}, {1, 2}}) + \" \" + eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}}));\n    }\n}"
        },
        {
          "from": "sort",
          "to": "keep",
          "label": "[3,4]",
          "note": "Keep.",
          "kind": "ok",
          "vars": {
            "kept": 3,
            "lastEnd": 4
          },
          "code": "public class Main {\n    static int eraseOverlapIntervals(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[1], b[1]));\n        int kept = 0, lastEnd = Integer.MIN_VALUE;\n        for (int[] x : iv) if (x[0] >= lastEnd) { kept++; lastEnd = x[1]; }\n        return iv.length - kept;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 3}}) + \" \"\n            + eraseOverlapIntervals(new int[][]{{1, 2}, {1, 2}, {1, 2}}) + \" \" + eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}}));\n    }\n}"
        },
        {
          "from": "keep",
          "to": "ans",
          "label": "1",
          "note": "4 - 3.",
          "kind": "ok",
          "code": "public class Main {\n    static int eraseOverlapIntervals(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[1], b[1]));\n        int kept = 0, lastEnd = Integer.MIN_VALUE;\n        for (int[] x : iv) if (x[0] >= lastEnd) { kept++; lastEnd = x[1]; }\n        return iv.length - kept;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}, {3, 4}, {1, 3}}) + \" \"\n            + eraseOverlapIntervals(new int[][]{{1, 2}, {1, 2}, {1, 2}}) + \" \" + eraseOverlapIntervals(new int[][]{{1, 2}, {2, 3}}));\n    }\n}"
        }
      ]
    }
  ]
};
