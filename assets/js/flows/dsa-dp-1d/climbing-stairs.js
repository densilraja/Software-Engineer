FLOWS["dsa-dp-1d/climbing-stairs"] = {
  "title": "Climbing Stairs",
  "nodes": [
    {
      "id": "i2",
      "label": "ways(i-2)",
      "sub": "",
      "icon": "🪜",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "i1",
      "label": "ways(i-1)",
      "sub": "",
      "icon": "🪜",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "sum",
      "label": "ways(i)",
      "sub": "sum",
      "icon": "➕",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "ways(n)",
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
          "from": "i2",
          "to": "sum",
          "label": "ways(2) = 1 + 1",
          "note": "n = 5.",
          "vars": {
            "i": 2,
            "ways": 2
          },
          "code": "public class Main {\n    static int climbStairs(int n) {\n        int a = 1, b = 1;                 // ways(0), ways(1)\n        for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }\n        return b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(climbStairs(2) + \" \" + climbStairs(3) + \" \" + climbStairs(5) + \" \" + climbStairs(10));\n    }\n}"
        },
        {
          "from": "i1",
          "to": "sum",
          "label": "ways(3) = 1 + 2",
          "note": "Add the two steps below.",
          "vars": {
            "i": 3,
            "ways": 3
          },
          "code": "public class Main {\n    static int climbStairs(int n) {\n        int a = 1, b = 1;                 // ways(0), ways(1)\n        for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }\n        return b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(climbStairs(2) + \" \" + climbStairs(3) + \" \" + climbStairs(5) + \" \" + climbStairs(10));\n    }\n}"
        },
        {
          "from": "i1",
          "to": "sum",
          "label": "ways(4) = 2 + 3",
          "note": "Same rule again.",
          "vars": {
            "i": 4,
            "ways": 5
          },
          "code": "public class Main {\n    static int climbStairs(int n) {\n        int a = 1, b = 1;                 // ways(0), ways(1)\n        for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }\n        return b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(climbStairs(2) + \" \" + climbStairs(3) + \" \" + climbStairs(5) + \" \" + climbStairs(10));\n    }\n}"
        },
        {
          "from": "i1",
          "to": "sum",
          "label": "ways(5) = 3 + 5",
          "note": "Last step.",
          "kind": "ok",
          "vars": {
            "i": 5,
            "ways": 8
          },
          "code": "public class Main {\n    static int climbStairs(int n) {\n        int a = 1, b = 1;                 // ways(0), ways(1)\n        for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }\n        return b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(climbStairs(2) + \" \" + climbStairs(3) + \" \" + climbStairs(5) + \" \" + climbStairs(10));\n    }\n}"
        },
        {
          "from": "sum",
          "to": "ans",
          "label": "8",
          "note": "O(n) time, O(1) space.",
          "kind": "ok",
          "code": "public class Main {\n    static int climbStairs(int n) {\n        int a = 1, b = 1;                 // ways(0), ways(1)\n        for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }\n        return b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(climbStairs(2) + \" \" + climbStairs(3) + \" \" + climbStairs(5) + \" \" + climbStairs(10));\n    }\n}"
        }
      ]
    }
  ]
};
