FLOWS["dsa-bit-manipulation/missing-number"] = {
  "title": "Missing Number",
  "nodes": [
    {
      "id": "start",
      "label": "res = n",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "xi",
      "label": "^ index",
      "sub": "",
      "icon": "⊕",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "xv",
      "label": "^ value",
      "sub": "",
      "icon": "⊕",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "missing",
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
          "from": "start",
          "to": "xi",
          "label": "res = 3",
          "note": "[3,0,1].",
          "vars": {
            "res": 3
          },
          "code": "public class Main {\n    static int missingNumber(int[] nums) {\n        int res = nums.length;\n        for (int i = 0; i < nums.length; i++) res ^= i ^ nums[i];\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(missingNumber(new int[]{3, 0, 1}) + \" \" + missingNumber(new int[]{9, 6, 4, 2, 3, 5, 7, 0, 1}) + \" \" + missingNumber(new int[]{0}));\n    }\n}"
        },
        {
          "from": "xi",
          "to": "xv",
          "label": "^ 0 ^ 3",
          "note": "res = 0.",
          "vars": {
            "res": 0
          },
          "code": "public class Main {\n    static int missingNumber(int[] nums) {\n        int res = nums.length;\n        for (int i = 0; i < nums.length; i++) res ^= i ^ nums[i];\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(missingNumber(new int[]{3, 0, 1}) + \" \" + missingNumber(new int[]{9, 6, 4, 2, 3, 5, 7, 0, 1}) + \" \" + missingNumber(new int[]{0}));\n    }\n}"
        },
        {
          "from": "xi",
          "to": "xv",
          "label": "^ 1 ^ 0",
          "note": "res = 1.",
          "vars": {
            "res": 1
          },
          "code": "public class Main {\n    static int missingNumber(int[] nums) {\n        int res = nums.length;\n        for (int i = 0; i < nums.length; i++) res ^= i ^ nums[i];\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(missingNumber(new int[]{3, 0, 1}) + \" \" + missingNumber(new int[]{9, 6, 4, 2, 3, 5, 7, 0, 1}) + \" \" + missingNumber(new int[]{0}));\n    }\n}"
        },
        {
          "from": "xi",
          "to": "xv",
          "label": "^ 2 ^ 1",
          "note": "res = 2.",
          "kind": "ok",
          "vars": {
            "res": 2
          },
          "code": "public class Main {\n    static int missingNumber(int[] nums) {\n        int res = nums.length;\n        for (int i = 0; i < nums.length; i++) res ^= i ^ nums[i];\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(missingNumber(new int[]{3, 0, 1}) + \" \" + missingNumber(new int[]{9, 6, 4, 2, 3, 5, 7, 0, 1}) + \" \" + missingNumber(new int[]{0}));\n    }\n}"
        },
        {
          "from": "xv",
          "to": "ans",
          "label": "2",
          "note": "0, 1 and 3 all cancelled.",
          "kind": "ok",
          "code": "public class Main {\n    static int missingNumber(int[] nums) {\n        int res = nums.length;\n        for (int i = 0; i < nums.length; i++) res ^= i ^ nums[i];\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(missingNumber(new int[]{3, 0, 1}) + \" \" + missingNumber(new int[]{9, 6, 4, 2, 3, 5, 7, 0, 1}) + \" \" + missingNumber(new int[]{0}));\n    }\n}"
        }
      ]
    }
  ]
};
