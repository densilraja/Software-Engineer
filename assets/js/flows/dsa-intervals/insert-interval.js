FLOWS["dsa-intervals/insert-interval"] = {
  "title": "Insert Interval",
  "nodes": [
    {
      "id": "before",
      "label": "ends before new",
      "sub": "copy",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 175
    },
    {
      "id": "merge",
      "label": "overlaps",
      "sub": "grow new",
      "icon": "🔗",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "after",
      "label": "starts after new",
      "sub": "copy",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 184
    },
    {
      "id": "ans",
      "label": "result",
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
          "from": "before",
          "to": "ans",
          "label": "[1,2]",
          "note": "New [4,8]: 2 < 4, copy.",
          "vars": {
            "res": "[1,2]"
          },
          "code": "public class Main {\n    static int[][] insert(int[][] iv, int[] nw) {\n        List<int[]> res = new ArrayList<>();\n        int i = 0, n = iv.length;\n        while (i < n && iv[i][1] < nw[0]) res.add(iv[i++]);\n        int s = nw[0], e = nw[1];\n        while (i < n && iv[i][0] <= e) { s = Math.min(s, iv[i][0]); e = Math.max(e, iv[i][1]); i++; }\n        res.add(new int[]{s, e});\n        while (i < n) res.add(iv[i++]);\n        return res.toArray(new int[0][]);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 3}, {6, 9}}, new int[]{2, 5})));\n        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 2}, {3, 5}, {6, 7}, {8, 10}, {12, 16}}, new int[]{4, 8})));\n    }\n}"
        },
        {
          "from": "merge",
          "to": "merge",
          "label": "[3,5]",
          "note": "Overlaps: new becomes [3,8].",
          "kind": "ok",
          "vars": {
            "cur": "[3,8]"
          },
          "code": "public class Main {\n    static int[][] insert(int[][] iv, int[] nw) {\n        List<int[]> res = new ArrayList<>();\n        int i = 0, n = iv.length;\n        while (i < n && iv[i][1] < nw[0]) res.add(iv[i++]);\n        int s = nw[0], e = nw[1];\n        while (i < n && iv[i][0] <= e) { s = Math.min(s, iv[i][0]); e = Math.max(e, iv[i][1]); i++; }\n        res.add(new int[]{s, e});\n        while (i < n) res.add(iv[i++]);\n        return res.toArray(new int[0][]);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 3}, {6, 9}}, new int[]{2, 5})));\n        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 2}, {3, 5}, {6, 7}, {8, 10}, {12, 16}}, new int[]{4, 8})));\n    }\n}"
        },
        {
          "from": "merge",
          "to": "merge",
          "label": "[6,7], [8,10]",
          "note": "Both start <= 8: new becomes [3,10].",
          "kind": "ok",
          "vars": {
            "cur": "[3,10]"
          },
          "code": "public class Main {\n    static int[][] insert(int[][] iv, int[] nw) {\n        List<int[]> res = new ArrayList<>();\n        int i = 0, n = iv.length;\n        while (i < n && iv[i][1] < nw[0]) res.add(iv[i++]);\n        int s = nw[0], e = nw[1];\n        while (i < n && iv[i][0] <= e) { s = Math.min(s, iv[i][0]); e = Math.max(e, iv[i][1]); i++; }\n        res.add(new int[]{s, e});\n        while (i < n) res.add(iv[i++]);\n        return res.toArray(new int[0][]);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 3}, {6, 9}}, new int[]{2, 5})));\n        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 2}, {3, 5}, {6, 7}, {8, 10}, {12, 16}}, new int[]{4, 8})));\n    }\n}"
        },
        {
          "from": "after",
          "to": "ans",
          "label": "[12,16]",
          "note": "Starts after 10, copy.",
          "vars": {
            "res": "[1,2] [3,10] [12,16]"
          },
          "code": "public class Main {\n    static int[][] insert(int[][] iv, int[] nw) {\n        List<int[]> res = new ArrayList<>();\n        int i = 0, n = iv.length;\n        while (i < n && iv[i][1] < nw[0]) res.add(iv[i++]);\n        int s = nw[0], e = nw[1];\n        while (i < n && iv[i][0] <= e) { s = Math.min(s, iv[i][0]); e = Math.max(e, iv[i][1]); i++; }\n        res.add(new int[]{s, e});\n        while (i < n) res.add(iv[i++]);\n        return res.toArray(new int[0][]);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 3}, {6, 9}}, new int[]{2, 5})));\n        System.out.println(Arrays.deepToString(insert(new int[][]{{1, 2}, {3, 5}, {6, 7}, {8, 10}, {12, 16}}, new int[]{4, 8})));\n    }\n}"
        }
      ]
    }
  ]
};
