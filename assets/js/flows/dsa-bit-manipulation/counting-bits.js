FLOWS["dsa-bit-manipulation/counting-bits"] = {
  "title": "Counting Bits",
  "nodes": [
    {
      "id": "i",
      "label": "i",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "half",
      "label": "ans[i >> 1]",
      "sub": "",
      "icon": "➗",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "last",
      "label": "i & 1",
      "sub": "",
      "icon": "1️⃣",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "ans[i]",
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
          "from": "i",
          "to": "half",
          "label": "i 1: ans[0] + 1",
          "note": "1 in binary is 1.",
          "vars": {
            "i": 1,
            "ans": "[0,1]"
          },
          "code": "public class Main {\n    static int[] countBits(int n) {\n        int[] ans = new int[n + 1];\n        for (int i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(countBits(2)) + \" \" + Arrays.toString(countBits(5)));\n    }\n}"
        },
        {
          "from": "i",
          "to": "half",
          "label": "i 2 (10): ans[1] + 0",
          "note": "2 is 1 shifted left, with a 0 on the end.",
          "vars": {
            "i": 2,
            "ans": "[0,1,1]"
          },
          "code": "public class Main {\n    static int[] countBits(int n) {\n        int[] ans = new int[n + 1];\n        for (int i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(countBits(2)) + \" \" + Arrays.toString(countBits(5)));\n    }\n}"
        },
        {
          "from": "i",
          "to": "last",
          "label": "i 3 (11): ans[1] + 1",
          "note": "3 is 1 shifted left, with a 1 on the end.",
          "vars": {
            "i": 3,
            "ans": "[0,1,1,2]"
          },
          "code": "public class Main {\n    static int[] countBits(int n) {\n        int[] ans = new int[n + 1];\n        for (int i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(countBits(2)) + \" \" + Arrays.toString(countBits(5)));\n    }\n}"
        },
        {
          "from": "i",
          "to": "half",
          "label": "i 4, 5",
          "note": "ans[2] + 0 = 1, ans[2] + 1 = 2.",
          "kind": "ok",
          "vars": {
            "i": 5,
            "ans": "[0,1,1,2,1,2]"
          },
          "code": "public class Main {\n    static int[] countBits(int n) {\n        int[] ans = new int[n + 1];\n        for (int i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(countBits(2)) + \" \" + Arrays.toString(countBits(5)));\n    }\n}"
        }
      ]
    }
  ]
};
