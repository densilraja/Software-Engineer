FLOWS["dsa-bit-manipulation"] = {
  "title": "XOR cancels pairs: [4, 1, 2, 1, 2]",
  "nodes": [
    {
      "id": "x",
      "label": "next number",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "acc",
      "label": "running XOR",
      "sub": "",
      "icon": "⊕",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "pair",
      "label": "pairs cancel",
      "sub": "a ^ a = 0",
      "icon": "♻️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "the single one",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 166
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "x",
          "to": "acc",
          "label": "0 ^ 4 = 4",
          "note": "100.",
          "vars": {
            "acc": 4
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 12;                                         // 1100\n        System.out.println(Integer.toBinaryString(x));\n        System.out.println(\"bit 2 set? \" + (((x >> 2) & 1) == 1));\n        System.out.println(\"set bit 0: \" + Integer.toBinaryString(x | 1));\n        System.out.println(\"clear lowest 1: \" + Integer.toBinaryString(x & (x - 1)));\n        System.out.println(\"lowest 1 only: \" + Integer.toBinaryString(x & -x));\n        System.out.println(\"a ^ a = \" + (7 ^ 7) + \", a ^ 0 = \" + (7 ^ 0));\n        System.out.println(\"power of two? \" + (x > 0 && (x & (x - 1)) == 0) + \" / \" + (16 > 0 && (16 & 15) == 0));\n        System.out.println(\">> keeps sign: \" + (-8 >> 1) + \", >>> fills zeros: \" + (-8 >>> 28));\n    }\n}"
        },
        {
          "from": "x",
          "to": "acc",
          "label": "4 ^ 1 = 5",
          "note": "101.",
          "vars": {
            "acc": 5
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 12;                                         // 1100\n        System.out.println(Integer.toBinaryString(x));\n        System.out.println(\"bit 2 set? \" + (((x >> 2) & 1) == 1));\n        System.out.println(\"set bit 0: \" + Integer.toBinaryString(x | 1));\n        System.out.println(\"clear lowest 1: \" + Integer.toBinaryString(x & (x - 1)));\n        System.out.println(\"lowest 1 only: \" + Integer.toBinaryString(x & -x));\n        System.out.println(\"a ^ a = \" + (7 ^ 7) + \", a ^ 0 = \" + (7 ^ 0));\n        System.out.println(\"power of two? \" + (x > 0 && (x & (x - 1)) == 0) + \" / \" + (16 > 0 && (16 & 15) == 0));\n        System.out.println(\">> keeps sign: \" + (-8 >> 1) + \", >>> fills zeros: \" + (-8 >>> 28));\n    }\n}"
        },
        {
          "from": "x",
          "to": "acc",
          "label": "5 ^ 2 = 7",
          "note": "111.",
          "vars": {
            "acc": 7
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 12;                                         // 1100\n        System.out.println(Integer.toBinaryString(x));\n        System.out.println(\"bit 2 set? \" + (((x >> 2) & 1) == 1));\n        System.out.println(\"set bit 0: \" + Integer.toBinaryString(x | 1));\n        System.out.println(\"clear lowest 1: \" + Integer.toBinaryString(x & (x - 1)));\n        System.out.println(\"lowest 1 only: \" + Integer.toBinaryString(x & -x));\n        System.out.println(\"a ^ a = \" + (7 ^ 7) + \", a ^ 0 = \" + (7 ^ 0));\n        System.out.println(\"power of two? \" + (x > 0 && (x & (x - 1)) == 0) + \" / \" + (16 > 0 && (16 & 15) == 0));\n        System.out.println(\">> keeps sign: \" + (-8 >> 1) + \", >>> fills zeros: \" + (-8 >>> 28));\n    }\n}"
        },
        {
          "from": "acc",
          "to": "pair",
          "label": "7 ^ 1 = 6, 6 ^ 2 = 4",
          "note": "The 1s and 2s cancel.",
          "kind": "ok",
          "vars": {
            "acc": 4
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 12;                                         // 1100\n        System.out.println(Integer.toBinaryString(x));\n        System.out.println(\"bit 2 set? \" + (((x >> 2) & 1) == 1));\n        System.out.println(\"set bit 0: \" + Integer.toBinaryString(x | 1));\n        System.out.println(\"clear lowest 1: \" + Integer.toBinaryString(x & (x - 1)));\n        System.out.println(\"lowest 1 only: \" + Integer.toBinaryString(x & -x));\n        System.out.println(\"a ^ a = \" + (7 ^ 7) + \", a ^ 0 = \" + (7 ^ 0));\n        System.out.println(\"power of two? \" + (x > 0 && (x & (x - 1)) == 0) + \" / \" + (16 > 0 && (16 & 15) == 0));\n        System.out.println(\">> keeps sign: \" + (-8 >> 1) + \", >>> fills zeros: \" + (-8 >>> 28));\n    }\n}"
        },
        {
          "from": "pair",
          "to": "ans",
          "label": "4",
          "note": "O(n) time, O(1) space.",
          "kind": "ok",
          "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 12;                                         // 1100\n        System.out.println(Integer.toBinaryString(x));\n        System.out.println(\"bit 2 set? \" + (((x >> 2) & 1) == 1));\n        System.out.println(\"set bit 0: \" + Integer.toBinaryString(x | 1));\n        System.out.println(\"clear lowest 1: \" + Integer.toBinaryString(x & (x - 1)));\n        System.out.println(\"lowest 1 only: \" + Integer.toBinaryString(x & -x));\n        System.out.println(\"a ^ a = \" + (7 ^ 7) + \", a ^ 0 = \" + (7 ^ 0));\n        System.out.println(\"power of two? \" + (x > 0 && (x & (x - 1)) == 0) + \" / \" + (16 > 0 && (16 & 15) == 0));\n        System.out.println(\">> keeps sign: \" + (-8 >> 1) + \", >>> fills zeros: \" + (-8 >>> 28));\n    }\n}"
        }
      ]
    }
  ]
};
