FLOWS["dsa-dp-1d"] = {
  "title": "Fibonacci: recursion recomputes, DP remembers",
  "nodes": [
    {
      "id": "rec",
      "label": "plain recursion",
      "sub": "fib(n-1) + fib(n-2)",
      "icon": "🌀",
      "x": 150,
      "y": 130,
      "w": 176.8
    },
    {
      "id": "dup",
      "label": "same subproblems",
      "sub": "computed many times",
      "icon": "♻️",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "memo",
      "label": "cache / table",
      "sub": "each state once",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 157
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
          "from": "rec",
          "to": "dup",
          "label": "fib(30)",
          "note": "Over 2.6 million calls.",
          "kind": "err",
          "vars": {
            "calls": "2692537"
          },
          "code": "public class Main {\n    static long calls = 0;\n    static long slow(int n) { calls++; return n <= 1 ? n : slow(n - 1) + slow(n - 2); }\n\n    static long memo(int n, long[] m) {\n        if (n <= 1) return n;\n        if (m[n] != 0) return m[n];\n        return m[n] = memo(n - 1, m) + memo(n - 2, m);\n    }\n\n    static long table(int n) {\n        long a = 0, b = 1;                       // dp[i-2], dp[i-1]\n        for (int i = 0; i < n; i++) { long c = a + b; a = b; b = c; }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"slow(30) = \" + slow(30) + \" in \" + calls + \" calls\");\n        System.out.println(\"memo(50) = \" + memo(50, new long[51]));\n        System.out.println(\"table(50) = \" + table(50));\n    }\n}"
        },
        {
          "from": "dup",
          "to": "memo",
          "label": "store fib(i)",
          "note": "Each i computed once.",
          "kind": "ok",
          "vars": {
            "states": 31
          },
          "code": "public class Main {\n    static long calls = 0;\n    static long slow(int n) { calls++; return n <= 1 ? n : slow(n - 1) + slow(n - 2); }\n\n    static long memo(int n, long[] m) {\n        if (n <= 1) return n;\n        if (m[n] != 0) return m[n];\n        return m[n] = memo(n - 1, m) + memo(n - 2, m);\n    }\n\n    static long table(int n) {\n        long a = 0, b = 1;                       // dp[i-2], dp[i-1]\n        for (int i = 0; i < n; i++) { long c = a + b; a = b; b = c; }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"slow(30) = \" + slow(30) + \" in \" + calls + \" calls\");\n        System.out.println(\"memo(50) = \" + memo(50, new long[51]));\n        System.out.println(\"table(50) = \" + table(50));\n    }\n}"
        },
        {
          "from": "memo",
          "to": "memo",
          "label": "dp[i] = dp[i-1] + dp[i-2]",
          "note": "Bottom-up needs just two variables.",
          "kind": "ok",
          "vars": {
            "space": "O(1)"
          },
          "code": "public class Main {\n    static long calls = 0;\n    static long slow(int n) { calls++; return n <= 1 ? n : slow(n - 1) + slow(n - 2); }\n\n    static long memo(int n, long[] m) {\n        if (n <= 1) return n;\n        if (m[n] != 0) return m[n];\n        return m[n] = memo(n - 1, m) + memo(n - 2, m);\n    }\n\n    static long table(int n) {\n        long a = 0, b = 1;                       // dp[i-2], dp[i-1]\n        for (int i = 0; i < n; i++) { long c = a + b; a = b; b = c; }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"slow(30) = \" + slow(30) + \" in \" + calls + \" calls\");\n        System.out.println(\"memo(50) = \" + memo(50, new long[51]));\n        System.out.println(\"table(50) = \" + table(50));\n    }\n}"
        },
        {
          "from": "memo",
          "to": "ans",
          "label": "fib(50) instantly",
          "note": "12586269025.",
          "kind": "ok",
          "code": "public class Main {\n    static long calls = 0;\n    static long slow(int n) { calls++; return n <= 1 ? n : slow(n - 1) + slow(n - 2); }\n\n    static long memo(int n, long[] m) {\n        if (n <= 1) return n;\n        if (m[n] != 0) return m[n];\n        return m[n] = memo(n - 1, m) + memo(n - 2, m);\n    }\n\n    static long table(int n) {\n        long a = 0, b = 1;                       // dp[i-2], dp[i-1]\n        for (int i = 0; i < n; i++) { long c = a + b; a = b; b = c; }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"slow(30) = \" + slow(30) + \" in \" + calls + \" calls\");\n        System.out.println(\"memo(50) = \" + memo(50, new long[51]));\n        System.out.println(\"table(50) = \" + table(50));\n    }\n}"
        }
      ]
    }
  ]
};
