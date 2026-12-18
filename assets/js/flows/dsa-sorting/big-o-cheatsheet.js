FLOWS["dsa-sorting/big-o-cheatsheet"] = {
  "title": "Big-O Cheatsheet",
  "nodes": [
    {
      "id": "n",
      "label": "read n",
      "sub": "constraints",
      "icon": "📏",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "est",
      "label": "estimate f(n)",
      "sub": "",
      "icon": "🧮",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "cmp",
      "label": "<= 10^8?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "pick",
      "label": "pick a pattern",
      "sub": "",
      "icon": "🧩",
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
          "to": "est",
          "label": "n = 10^5",
          "note": "Typical array problem.",
          "vars": {
            "n": "1e5"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        long[] ns = {10, 1_000, 100_000, 10_000_000};\n        System.out.printf(\"%-12s %-10s %-14s %-14s %-12s%n\", \"n\", \"log n\", \"n log n\", \"n^2\", \"verdict n^2\");\n        for (long n : ns) {\n            double logn = Math.log(n) / Math.log(2);\n            double nlogn = n * logn, n2 = (double) n * n;\n            System.out.printf(\"%-12d %-10.1f %-14.2e %-14.2e %-12s%n\", n, logn, nlogn, n2, n2 <= 1e8 ? \"fits\" : \"too slow\");\n        }\n        System.out.println(\"2^20 = \" + (1 << 20) + \", 12! = \" + java.util.stream.LongStream.rangeClosed(1, 12).reduce(1, (a, b) -> a * b));\n    }\n}"
        },
        {
          "from": "est",
          "to": "cmp",
          "label": "n^2 = 10^10",
          "note": "100 times too slow.",
          "kind": "err",
          "vars": {
            "n2": "1e10"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        long[] ns = {10, 1_000, 100_000, 10_000_000};\n        System.out.printf(\"%-12s %-10s %-14s %-14s %-12s%n\", \"n\", \"log n\", \"n log n\", \"n^2\", \"verdict n^2\");\n        for (long n : ns) {\n            double logn = Math.log(n) / Math.log(2);\n            double nlogn = n * logn, n2 = (double) n * n;\n            System.out.printf(\"%-12d %-10.1f %-14.2e %-14.2e %-12s%n\", n, logn, nlogn, n2, n2 <= 1e8 ? \"fits\" : \"too slow\");\n        }\n        System.out.println(\"2^20 = \" + (1 << 20) + \", 12! = \" + java.util.stream.LongStream.rangeClosed(1, 12).reduce(1, (a, b) -> a * b));\n    }\n}"
        },
        {
          "from": "est",
          "to": "cmp",
          "label": "n log n ≈ 1.7 × 10^6",
          "note": "Easily fits.",
          "kind": "ok",
          "vars": {
            "nlogn": "1.7e6"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        long[] ns = {10, 1_000, 100_000, 10_000_000};\n        System.out.printf(\"%-12s %-10s %-14s %-14s %-12s%n\", \"n\", \"log n\", \"n log n\", \"n^2\", \"verdict n^2\");\n        for (long n : ns) {\n            double logn = Math.log(n) / Math.log(2);\n            double nlogn = n * logn, n2 = (double) n * n;\n            System.out.printf(\"%-12d %-10.1f %-14.2e %-14.2e %-12s%n\", n, logn, nlogn, n2, n2 <= 1e8 ? \"fits\" : \"too slow\");\n        }\n        System.out.println(\"2^20 = \" + (1 << 20) + \", 12! = \" + java.util.stream.LongStream.rangeClosed(1, 12).reduce(1, (a, b) -> a * b));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "pick",
          "label": "sort / heap / two pointers",
          "note": "Choose an O(n log n) or O(n) approach.",
          "kind": "ok",
          "code": "public class Main {\n    public static void main(String[] args) {\n        long[] ns = {10, 1_000, 100_000, 10_000_000};\n        System.out.printf(\"%-12s %-10s %-14s %-14s %-12s%n\", \"n\", \"log n\", \"n log n\", \"n^2\", \"verdict n^2\");\n        for (long n : ns) {\n            double logn = Math.log(n) / Math.log(2);\n            double nlogn = n * logn, n2 = (double) n * n;\n            System.out.printf(\"%-12d %-10.1f %-14.2e %-14.2e %-12s%n\", n, logn, nlogn, n2, n2 <= 1e8 ? \"fits\" : \"too slow\");\n        }\n        System.out.println(\"2^20 = \" + (1 << 20) + \", 12! = \" + java.util.stream.LongStream.rangeClosed(1, 12).reduce(1, (a, b) -> a * b));\n    }\n}"
        }
      ]
    }
  ]
};
