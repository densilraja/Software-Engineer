FLOWS["dsa-greedy/merge-triplets"] = {
  "title": "Merge Triplets to Form Target Triplet",
  "nodes": [
    {
      "id": "t",
      "label": "triplet",
      "sub": "",
      "icon": "🔺",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "safe",
      "label": "all <= target?",
      "sub": "",
      "icon": "🛡️",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "got",
      "label": "positions matched",
      "sub": "",
      "icon": "✅",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ans",
      "label": "all three?",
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
          "from": "t",
          "to": "safe",
          "label": "[2,5,3]",
          "note": "Target [2,7,5]. Safe; matches position 0.",
          "kind": "ok",
          "vars": {
            "got": "[T,F,F]"
          },
          "code": "public class Main {\n    static boolean mergeTriplets(int[][] triplets, int[] target) {\n        boolean[] got = new boolean[3];\n        for (int[] t : triplets) {\n            if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue;\n            for (int i = 0; i < 3; i++) if (t[i] == target[i]) got[i] = true;\n        }\n        return got[0] && got[1] && got[2];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(mergeTriplets(new int[][]{{2, 5, 3}, {1, 8, 4}, {1, 7, 5}}, new int[]{2, 7, 5}));\n        System.out.println(mergeTriplets(new int[][]{{3, 4, 5}, {4, 5, 6}}, new int[]{3, 2, 5}));\n    }\n}"
        },
        {
          "from": "t",
          "to": "safe",
          "label": "[1,8,4]",
          "note": "8 > 7: skip.",
          "kind": "err",
          "code": "public class Main {\n    static boolean mergeTriplets(int[][] triplets, int[] target) {\n        boolean[] got = new boolean[3];\n        for (int[] t : triplets) {\n            if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue;\n            for (int i = 0; i < 3; i++) if (t[i] == target[i]) got[i] = true;\n        }\n        return got[0] && got[1] && got[2];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(mergeTriplets(new int[][]{{2, 5, 3}, {1, 8, 4}, {1, 7, 5}}, new int[]{2, 7, 5}));\n        System.out.println(mergeTriplets(new int[][]{{3, 4, 5}, {4, 5, 6}}, new int[]{3, 2, 5}));\n    }\n}"
        },
        {
          "from": "t",
          "to": "safe",
          "label": "[1,7,5]",
          "note": "Safe; matches positions 1 and 2.",
          "kind": "ok",
          "vars": {
            "got": "[T,T,T]"
          },
          "code": "public class Main {\n    static boolean mergeTriplets(int[][] triplets, int[] target) {\n        boolean[] got = new boolean[3];\n        for (int[] t : triplets) {\n            if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue;\n            for (int i = 0; i < 3; i++) if (t[i] == target[i]) got[i] = true;\n        }\n        return got[0] && got[1] && got[2];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(mergeTriplets(new int[][]{{2, 5, 3}, {1, 8, 4}, {1, 7, 5}}, new int[]{2, 7, 5}));\n        System.out.println(mergeTriplets(new int[][]{{3, 4, 5}, {4, 5, 6}}, new int[]{3, 2, 5}));\n    }\n}"
        },
        {
          "from": "got",
          "to": "ans",
          "label": "true",
          "note": "max([2,5,3],[1,7,5]) = [2,7,5].",
          "kind": "ok",
          "code": "public class Main {\n    static boolean mergeTriplets(int[][] triplets, int[] target) {\n        boolean[] got = new boolean[3];\n        for (int[] t : triplets) {\n            if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue;\n            for (int i = 0; i < 3; i++) if (t[i] == target[i]) got[i] = true;\n        }\n        return got[0] && got[1] && got[2];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(mergeTriplets(new int[][]{{2, 5, 3}, {1, 8, 4}, {1, 7, 5}}, new int[]{2, 7, 5}));\n        System.out.println(mergeTriplets(new int[][]{{3, 4, 5}, {4, 5, 6}}, new int[]{3, 2, 5}));\n    }\n}"
        }
      ]
    }
  ]
};
