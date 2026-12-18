FLOWS["dsa-bit-manipulation/reverse-bits"] = {
  "title": "Reverse Bits",
  "nodes": [
    {
      "id": "n",
      "label": "n's lowest bit",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 166
    },
    {
      "id": "res",
      "label": "res << 1 | bit",
      "sub": "",
      "icon": "⬅️",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "shift",
      "label": "n >>>= 1",
      "sub": "",
      "icon": "⏩",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "after 32 steps",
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
          "from": "n",
          "to": "res",
          "label": "bit 0 = 0",
          "note": "n ends in ...11100.",
          "vars": {
            "step": 1,
            "res": "0"
          },
          "code": "public class Main {\n    static int reverseBits(int n) {\n        int res = 0;\n        for (int i = 0; i < 32; i++) { res = (res << 1) | (n & 1); n >>>= 1; }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int n = Integer.parseUnsignedInt(\"00000010100101000001111010011100\", 2);\n        int r = reverseBits(n);\n        System.out.println(r + \" \" + (r == Integer.reverse(n)));\n        System.out.println(Integer.toUnsignedString(reverseBits(1)));\n    }\n}"
        },
        {
          "from": "n",
          "to": "res",
          "label": "bits 1, 2 = 0, 1",
          "note": "res = 001.",
          "vars": {
            "step": 3,
            "res": "001"
          },
          "code": "public class Main {\n    static int reverseBits(int n) {\n        int res = 0;\n        for (int i = 0; i < 32; i++) { res = (res << 1) | (n & 1); n >>>= 1; }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int n = Integer.parseUnsignedInt(\"00000010100101000001111010011100\", 2);\n        int r = reverseBits(n);\n        System.out.println(r + \" \" + (r == Integer.reverse(n)));\n        System.out.println(Integer.toUnsignedString(reverseBits(1)));\n    }\n}"
        },
        {
          "from": "shift",
          "to": "res",
          "label": "bits 3, 4 = 1, 1",
          "note": "res = 00111.",
          "kind": "ok",
          "vars": {
            "step": 5,
            "res": "00111"
          },
          "code": "public class Main {\n    static int reverseBits(int n) {\n        int res = 0;\n        for (int i = 0; i < 32; i++) { res = (res << 1) | (n & 1); n >>>= 1; }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int n = Integer.parseUnsignedInt(\"00000010100101000001111010011100\", 2);\n        int r = reverseBits(n);\n        System.out.println(r + \" \" + (r == Integer.reverse(n)));\n        System.out.println(Integer.toUnsignedString(reverseBits(1)));\n    }\n}"
        },
        {
          "from": "res",
          "to": "ans",
          "label": "964176192",
          "note": "After all 32 bits.",
          "kind": "ok",
          "code": "public class Main {\n    static int reverseBits(int n) {\n        int res = 0;\n        for (int i = 0; i < 32; i++) { res = (res << 1) | (n & 1); n >>>= 1; }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int n = Integer.parseUnsignedInt(\"00000010100101000001111010011100\", 2);\n        int r = reverseBits(n);\n        System.out.println(r + \" \" + (r == Integer.reverse(n)));\n        System.out.println(Integer.toUnsignedString(reverseBits(1)));\n    }\n}"
        }
      ]
    }
  ]
};
