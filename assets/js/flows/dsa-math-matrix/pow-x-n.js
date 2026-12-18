FLOWS["dsa-math-matrix/pow-x-n"] = {
  "title": "Pow(x, n)",
  "nodes": [
    {
      "id": "n",
      "label": "n in binary",
      "sub": "",
      "icon": "0️⃣",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "bit",
      "label": "odd? res *= x",
      "sub": "",
      "icon": "✖️",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "sq",
      "label": "x *= x, n /= 2",
      "sub": "",
      "icon": "²",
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
          "from": "n",
          "to": "bit",
          "label": "n 10 = 1010b",
          "note": "Even: skip.",
          "vars": {
            "n": 10,
            "x": 2,
            "res": 1
          },
          "code": "public class Main {\n    static double myPow(double x, int n) {\n        long N = n;\n        if (N < 0) { x = 1 / x; N = -N; }\n        double res = 1;\n        while (N > 0) {\n            if ((N & 1) == 1) res *= x;\n            x *= x;\n            N >>= 1;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(myPow(2.0, 10) + \" \" + String.format(\"%.5f\", myPow(2.1, 3)) + \" \" + myPow(2.0, -2) + \" \" + myPow(1.0, Integer.MIN_VALUE));\n    }\n}"
        },
        {
          "from": "sq",
          "to": "bit",
          "label": "n 5: odd",
          "note": "res = 4.",
          "kind": "ok",
          "vars": {
            "n": 5,
            "x": 4,
            "res": 4
          },
          "code": "public class Main {\n    static double myPow(double x, int n) {\n        long N = n;\n        if (N < 0) { x = 1 / x; N = -N; }\n        double res = 1;\n        while (N > 0) {\n            if ((N & 1) == 1) res *= x;\n            x *= x;\n            N >>= 1;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(myPow(2.0, 10) + \" \" + String.format(\"%.5f\", myPow(2.1, 3)) + \" \" + myPow(2.0, -2) + \" \" + myPow(1.0, Integer.MIN_VALUE));\n    }\n}"
        },
        {
          "from": "sq",
          "to": "bit",
          "label": "n 2: even",
          "note": "x = 16 → 256.",
          "vars": {
            "n": 2,
            "x": 16
          },
          "code": "public class Main {\n    static double myPow(double x, int n) {\n        long N = n;\n        if (N < 0) { x = 1 / x; N = -N; }\n        double res = 1;\n        while (N > 0) {\n            if ((N & 1) == 1) res *= x;\n            x *= x;\n            N >>= 1;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(myPow(2.0, 10) + \" \" + String.format(\"%.5f\", myPow(2.1, 3)) + \" \" + myPow(2.0, -2) + \" \" + myPow(1.0, Integer.MIN_VALUE));\n    }\n}"
        },
        {
          "from": "sq",
          "to": "bit",
          "label": "n 1: odd",
          "note": "res = 4 × 256 = 1024.",
          "kind": "ok",
          "vars": {
            "n": 1,
            "x": 256,
            "res": 1024
          },
          "code": "public class Main {\n    static double myPow(double x, int n) {\n        long N = n;\n        if (N < 0) { x = 1 / x; N = -N; }\n        double res = 1;\n        while (N > 0) {\n            if ((N & 1) == 1) res *= x;\n            x *= x;\n            N >>= 1;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(myPow(2.0, 10) + \" \" + String.format(\"%.5f\", myPow(2.1, 3)) + \" \" + myPow(2.0, -2) + \" \" + myPow(1.0, Integer.MIN_VALUE));\n    }\n}"
        },
        {
          "from": "bit",
          "to": "ans",
          "label": "1024",
          "note": "4 multiplications of x instead of 10.",
          "kind": "ok",
          "code": "public class Main {\n    static double myPow(double x, int n) {\n        long N = n;\n        if (N < 0) { x = 1 / x; N = -N; }\n        double res = 1;\n        while (N > 0) {\n            if ((N & 1) == 1) res *= x;\n            x *= x;\n            N >>= 1;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(myPow(2.0, 10) + \" \" + String.format(\"%.5f\", myPow(2.1, 3)) + \" \" + myPow(2.0, -2) + \" \" + myPow(1.0, Integer.MIN_VALUE));\n    }\n}"
        }
      ]
    }
  ]
};
