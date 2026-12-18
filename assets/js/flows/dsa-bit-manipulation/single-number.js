FLOWS["dsa-bit-manipulation/single-number"] = {
  "title": "Single Number",
  "nodes": [
    {
      "id": "x",
      "label": "x",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "acc",
      "label": "res ^= x",
      "sub": "",
      "icon": "⊕",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cancel",
      "label": "pairs → 0",
      "sub": "",
      "icon": "♻️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "single",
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
          "from": "x",
          "to": "acc",
          "label": "2, 2",
          "note": "[2,2,1]: 2 ^ 2 = 0.",
          "kind": "warn",
          "vars": {
            "res": 0
          },
          "code": "public class Main {\n    static int singleNumber(int[] nums) {\n        int res = 0;\n        for (int x : nums) res ^= x;\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(singleNumber(new int[]{2, 2, 1}) + \" \" + singleNumber(new int[]{4, 1, 2, 1, 2}) + \" \" + singleNumber(new int[]{-3, 7, 7}));\n    }\n}"
        },
        {
          "from": "acc",
          "to": "cancel",
          "label": "pair gone",
          "note": "The two 2s left nothing behind.",
          "vars": {
            "res": 0
          },
          "code": "public class Main {\n    static int singleNumber(int[] nums) {\n        int res = 0;\n        for (int x : nums) res ^= x;\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(singleNumber(new int[]{2, 2, 1}) + \" \" + singleNumber(new int[]{4, 1, 2, 1, 2}) + \" \" + singleNumber(new int[]{-3, 7, 7}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "acc",
          "label": "0 ^ 1 = 1",
          "note": "Only the single 1 changes res.",
          "kind": "ok",
          "vars": {
            "res": 1
          },
          "code": "public class Main {\n    static int singleNumber(int[] nums) {\n        int res = 0;\n        for (int x : nums) res ^= x;\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(singleNumber(new int[]{2, 2, 1}) + \" \" + singleNumber(new int[]{4, 1, 2, 1, 2}) + \" \" + singleNumber(new int[]{-3, 7, 7}));\n    }\n}"
        },
        {
          "from": "acc",
          "to": "ans",
          "label": "1",
          "note": "The number without a partner.",
          "kind": "ok",
          "code": "public class Main {\n    static int singleNumber(int[] nums) {\n        int res = 0;\n        for (int x : nums) res ^= x;\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(singleNumber(new int[]{2, 2, 1}) + \" \" + singleNumber(new int[]{4, 1, 2, 1, 2}) + \" \" + singleNumber(new int[]{-3, 7, 7}));\n    }\n}"
        }
      ]
    }
  ]
};
