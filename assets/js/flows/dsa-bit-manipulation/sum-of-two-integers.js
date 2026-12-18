FLOWS["dsa-bit-manipulation/sum-of-two-integers"] = {
  "title": "Sum of Two Integers",
  "nodes": [
    {
      "id": "xor",
      "label": "a ^ b",
      "sub": "sum without carry",
      "icon": "⊕",
      "x": 150,
      "y": 130,
      "w": 162.4
    },
    {
      "id": "and",
      "label": "(a & b) << 1",
      "sub": "carry",
      "icon": "↖️",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "loop",
      "label": "repeat while carry",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 202
    },
    {
      "id": "ans",
      "label": "sum",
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
          "from": "xor",
          "to": "loop",
          "label": "2 ^ 3 = 1",
          "note": "010 ^ 011 = 001.",
          "vars": {
            "a": 1
          },
          "code": "public class Main {\n    static int getSum(int a, int b) {\n        while (b != 0) {\n            int carry = (a & b) << 1;\n            a ^= b;\n            b = carry;\n        }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(getSum(1, 2) + \" \" + getSum(2, 3) + \" \" + getSum(-2, 3) + \" \" + getSum(-5, -7));\n    }\n}"
        },
        {
          "from": "and",
          "to": "loop",
          "label": "(2 & 3) << 1 = 4",
          "note": "Carry 100.",
          "vars": {
            "b": 4
          },
          "code": "public class Main {\n    static int getSum(int a, int b) {\n        while (b != 0) {\n            int carry = (a & b) << 1;\n            a ^= b;\n            b = carry;\n        }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(getSum(1, 2) + \" \" + getSum(2, 3) + \" \" + getSum(-2, 3) + \" \" + getSum(-5, -7));\n    }\n}"
        },
        {
          "from": "xor",
          "to": "loop",
          "label": "1 ^ 4 = 5",
          "note": "No common bits now.",
          "kind": "ok",
          "vars": {
            "a": 5,
            "b": 0
          },
          "code": "public class Main {\n    static int getSum(int a, int b) {\n        while (b != 0) {\n            int carry = (a & b) << 1;\n            a ^= b;\n            b = carry;\n        }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(getSum(1, 2) + \" \" + getSum(2, 3) + \" \" + getSum(-2, 3) + \" \" + getSum(-5, -7));\n    }\n}"
        },
        {
          "from": "loop",
          "to": "ans",
          "label": "5",
          "note": "Carry is 0: done.",
          "kind": "ok",
          "code": "public class Main {\n    static int getSum(int a, int b) {\n        while (b != 0) {\n            int carry = (a & b) << 1;\n            a ^= b;\n            b = carry;\n        }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(getSum(1, 2) + \" \" + getSum(2, 3) + \" \" + getSum(-2, 3) + \" \" + getSum(-5, -7));\n    }\n}"
        }
      ]
    }
  ]
};
