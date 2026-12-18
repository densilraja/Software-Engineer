FLOWS["dsa-bit-manipulation/number-of-1-bits"] = {
  "title": "Number of 1 Bits",
  "nodes": [
    {
      "id": "n",
      "label": "n",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "clr",
      "label": "n & (n - 1)",
      "sub": "drop lowest 1",
      "icon": "✂️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cnt",
      "label": "count",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "answer",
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
          "from": "n",
          "to": "clr",
          "label": "1011 → 1010",
          "note": "11.",
          "vars": {
            "n": "1010",
            "count": 1
          },
          "code": "public class Main {\n    static int hammingWeight(int n) {\n        int count = 0;\n        while (n != 0) { n &= n - 1; count++; }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hammingWeight(11) + \" \" + hammingWeight(128) + \" \" + hammingWeight(-3) + \" \" + Integer.bitCount(-3));\n    }\n}"
        },
        {
          "from": "clr",
          "to": "clr",
          "label": "1010 → 1000",
          "note": "Second 1 bit removed.",
          "vars": {
            "n": "1000",
            "count": 2
          },
          "code": "public class Main {\n    static int hammingWeight(int n) {\n        int count = 0;\n        while (n != 0) { n &= n - 1; count++; }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hammingWeight(11) + \" \" + hammingWeight(128) + \" \" + hammingWeight(-3) + \" \" + Integer.bitCount(-3));\n    }\n}"
        },
        {
          "from": "clr",
          "to": "cnt",
          "label": "1000 → 0",
          "note": "Last 1 bit removed.",
          "kind": "ok",
          "vars": {
            "n": "0",
            "count": 3
          },
          "code": "public class Main {\n    static int hammingWeight(int n) {\n        int count = 0;\n        while (n != 0) { n &= n - 1; count++; }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hammingWeight(11) + \" \" + hammingWeight(128) + \" \" + hammingWeight(-3) + \" \" + Integer.bitCount(-3));\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "ans",
          "label": "3",
          "note": "Three loops for three 1 bits.",
          "kind": "ok",
          "code": "public class Main {\n    static int hammingWeight(int n) {\n        int count = 0;\n        while (n != 0) { n &= n - 1; count++; }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hammingWeight(11) + \" \" + hammingWeight(128) + \" \" + hammingWeight(-3) + \" \" + Integer.bitCount(-3));\n    }\n}"
        }
      ]
    }
  ]
};
