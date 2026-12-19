FLOWS["dsa-arrays-hashing/good-pairs-i"] = {
  "title": "Find the Number of Good Pairs I",
  "nodes": [
    {
      "id": "a",
      "label": "nums1[i]",
      "sub": "[1, 2, 4, 12]",
      "icon": "📦",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "b",
      "label": "nums2[j] * k",
      "sub": "[6, 12]",
      "icon": "🧁",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "chk",
      "label": "a % (b*k) == 0 ?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 184
    },
    {
      "id": "ans",
      "label": "Answer",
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
          "from": "a",
          "to": "chk",
          "label": "1, 2, 4 vs 6 and 12",
          "note": "None of them divide evenly.",
          "kind": "warn",
          "vars": {
            "good": 0
          },
          "code": "public class Main {\n    static int numberOfPairs(int[] nums1, int[] nums2, int k) {\n        int count = 0;\n        for (int a : nums1)\n            for (int b : nums2)\n                if (a % (b * k) == 0) count++;\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numberOfPairs(new int[]{1, 3, 4}, new int[]{1, 3, 4}, 1));\n        System.out.println(numberOfPairs(new int[]{1, 2, 4, 12}, new int[]{2, 4}, 3));\n    }\n}"
        },
        {
          "from": "a",
          "to": "chk",
          "label": "12 % 6 == 0",
          "note": "12 fills two boxes of 6.",
          "kind": "ok",
          "vars": {
            "good": 1
          },
          "code": "public class Main {\n    static int numberOfPairs(int[] nums1, int[] nums2, int k) {\n        int count = 0;\n        for (int a : nums1)\n            for (int b : nums2)\n                if (a % (b * k) == 0) count++;\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numberOfPairs(new int[]{1, 3, 4}, new int[]{1, 3, 4}, 1));\n        System.out.println(numberOfPairs(new int[]{1, 2, 4, 12}, new int[]{2, 4}, 3));\n    }\n}"
        },
        {
          "from": "b",
          "to": "chk",
          "label": "12 % 12 == 0",
          "note": "12 fills one box of 12.",
          "kind": "ok",
          "vars": {
            "good": 2
          },
          "code": "public class Main {\n    static int numberOfPairs(int[] nums1, int[] nums2, int k) {\n        int count = 0;\n        for (int a : nums1)\n            for (int b : nums2)\n                if (a % (b * k) == 0) count++;\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numberOfPairs(new int[]{1, 3, 4}, new int[]{1, 3, 4}, 1));\n        System.out.println(numberOfPairs(new int[]{1, 2, 4, 12}, new int[]{2, 4}, 3));\n    }\n}"
        },
        {
          "from": "chk",
          "to": "ans",
          "label": "2",
          "note": "8 checks in total.",
          "kind": "ok",
          "code": "public class Main {\n    static int numberOfPairs(int[] nums1, int[] nums2, int k) {\n        int count = 0;\n        for (int a : nums1)\n            for (int b : nums2)\n                if (a % (b * k) == 0) count++;\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numberOfPairs(new int[]{1, 3, 4}, new int[]{1, 3, 4}, 1));\n        System.out.println(numberOfPairs(new int[]{1, 2, 4, 12}, new int[]{2, 4}, 3));\n    }\n}"
        }
      ]
    }
  ]
};
