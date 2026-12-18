FLOWS["dsa-math-matrix/happy-number"] = {
  "title": "Happy Number",
  "nodes": [
    {
      "id": "n",
      "label": "number",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "sq",
      "label": "sum of squared digits",
      "sub": "",
      "icon": "²",
      "x": 850,
      "y": 130,
      "w": 229
    },
    {
      "id": "cyc",
      "label": "fast/slow",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "reached 1?",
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
          "to": "sq",
          "label": "19 → 82",
          "note": "1 + 81.",
          "vars": {
            "n": 82
          },
          "code": "public class Main {\n    static int next(int n) { int s = 0; for (; n > 0; n /= 10) s += (n % 10) * (n % 10); return s; }\n\n    static boolean isHappy(int n) {\n        int slow = n, fast = next(n);\n        while (fast != 1 && slow != fast) { slow = next(slow); fast = next(next(fast)); }\n        return fast == 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isHappy(19) + \" \" + isHappy(2) + \" \" + isHappy(7));\n    }\n}"
        },
        {
          "from": "sq",
          "to": "sq",
          "label": "82 → 68",
          "note": "64 + 4.",
          "vars": {
            "n": 68
          },
          "code": "public class Main {\n    static int next(int n) { int s = 0; for (; n > 0; n /= 10) s += (n % 10) * (n % 10); return s; }\n\n    static boolean isHappy(int n) {\n        int slow = n, fast = next(n);\n        while (fast != 1 && slow != fast) { slow = next(slow); fast = next(next(fast)); }\n        return fast == 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isHappy(19) + \" \" + isHappy(2) + \" \" + isHappy(7));\n    }\n}"
        },
        {
          "from": "sq",
          "to": "sq",
          "label": "68 → 100",
          "note": "36 + 64.",
          "vars": {
            "n": 100
          },
          "code": "public class Main {\n    static int next(int n) { int s = 0; for (; n > 0; n /= 10) s += (n % 10) * (n % 10); return s; }\n\n    static boolean isHappy(int n) {\n        int slow = n, fast = next(n);\n        while (fast != 1 && slow != fast) { slow = next(slow); fast = next(next(fast)); }\n        return fast == 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isHappy(19) + \" \" + isHappy(2) + \" \" + isHappy(7));\n    }\n}"
        },
        {
          "from": "sq",
          "to": "ans",
          "label": "100 → 1",
          "note": "Happy.",
          "kind": "ok",
          "vars": {
            "n": 1
          },
          "code": "public class Main {\n    static int next(int n) { int s = 0; for (; n > 0; n /= 10) s += (n % 10) * (n % 10); return s; }\n\n    static boolean isHappy(int n) {\n        int slow = n, fast = next(n);\n        while (fast != 1 && slow != fast) { slow = next(slow); fast = next(next(fast)); }\n        return fast == 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isHappy(19) + \" \" + isHappy(2) + \" \" + isHappy(7));\n    }\n}"
        }
      ]
    }
  ]
};
