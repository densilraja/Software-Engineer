FLOWS["dsa-bit-manipulation/reverse-integer"] = {
  "title": "Reverse Integer",
  "nodes": [
    {
      "id": "pop",
      "label": "pop x % 10",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "chk",
      "label": "overflow check",
      "sub": "before push",
      "icon": "🚧",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "push",
      "label": "res · 10 + pop",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 166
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
          "from": "pop",
          "to": "chk",
          "label": "-123: pop -3",
          "note": "res = -3.",
          "vars": {
            "x": -12,
            "res": -3
          },
          "code": "public class Main {\n    static int reverse(int x) {\n        int res = 0;\n        while (x != 0) {\n            int pop = x % 10;\n            x /= 10;\n            if (res > Integer.MAX_VALUE / 10 || (res == Integer.MAX_VALUE / 10 && pop > 7)) return 0;\n            if (res < Integer.MIN_VALUE / 10 || (res == Integer.MIN_VALUE / 10 && pop < -8)) return 0;\n            res = res * 10 + pop;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(reverse(123) + \" \" + reverse(-123) + \" \" + reverse(120) + \" \" + reverse(1534236469));\n    }\n}"
        },
        {
          "from": "pop",
          "to": "push",
          "label": "pop -2",
          "note": "res = -32.",
          "vars": {
            "x": -1,
            "res": -32
          },
          "code": "public class Main {\n    static int reverse(int x) {\n        int res = 0;\n        while (x != 0) {\n            int pop = x % 10;\n            x /= 10;\n            if (res > Integer.MAX_VALUE / 10 || (res == Integer.MAX_VALUE / 10 && pop > 7)) return 0;\n            if (res < Integer.MIN_VALUE / 10 || (res == Integer.MIN_VALUE / 10 && pop < -8)) return 0;\n            res = res * 10 + pop;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(reverse(123) + \" \" + reverse(-123) + \" \" + reverse(120) + \" \" + reverse(1534236469));\n    }\n}"
        },
        {
          "from": "pop",
          "to": "push",
          "label": "pop -1",
          "note": "res = -321.",
          "kind": "ok",
          "vars": {
            "x": 0,
            "res": -321
          },
          "code": "public class Main {\n    static int reverse(int x) {\n        int res = 0;\n        while (x != 0) {\n            int pop = x % 10;\n            x /= 10;\n            if (res > Integer.MAX_VALUE / 10 || (res == Integer.MAX_VALUE / 10 && pop > 7)) return 0;\n            if (res < Integer.MIN_VALUE / 10 || (res == Integer.MIN_VALUE / 10 && pop < -8)) return 0;\n            res = res * 10 + pop;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(reverse(123) + \" \" + reverse(-123) + \" \" + reverse(120) + \" \" + reverse(1534236469));\n    }\n}"
        },
        {
          "from": "chk",
          "to": "ans",
          "label": "1534236469 → 0",
          "note": "9646324351 would exceed 2147483647.",
          "kind": "err",
          "code": "public class Main {\n    static int reverse(int x) {\n        int res = 0;\n        while (x != 0) {\n            int pop = x % 10;\n            x /= 10;\n            if (res > Integer.MAX_VALUE / 10 || (res == Integer.MAX_VALUE / 10 && pop > 7)) return 0;\n            if (res < Integer.MIN_VALUE / 10 || (res == Integer.MIN_VALUE / 10 && pop < -8)) return 0;\n            res = res * 10 + pop;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(reverse(123) + \" \" + reverse(-123) + \" \" + reverse(120) + \" \" + reverse(1534236469));\n    }\n}"
        }
      ]
    }
  ]
};
