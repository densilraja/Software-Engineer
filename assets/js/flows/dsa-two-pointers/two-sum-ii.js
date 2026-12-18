FLOWS["dsa-two-pointers/two-sum-ii"] = {
  "title": "Two Sum II (Sorted Input)",
  "nodes": [
    {
      "id": "l",
      "label": "l",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "sum",
      "label": "sum vs 9",
      "sub": "",
      "icon": "➕",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "r",
      "label": "r",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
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
          "from": "l",
          "to": "sum",
          "label": "1 + 11 = 12",
          "note": "[1,3,4,5,7,10,11]: too big.",
          "kind": "warn",
          "vars": {
            "l": 0,
            "r": 6,
            "sum": 12
          },
          "code": "public class Main {\n    static int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[]{l + 1, r + 1};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{1, 3, 4, 5, 7, 10, 11}, 9)));\n    }\n}"
        },
        {
          "from": "sum",
          "to": "r",
          "label": "r--",
          "note": "Drop 11.",
          "vars": {
            "r": 5
          },
          "code": "public class Main {\n    static int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[]{l + 1, r + 1};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{1, 3, 4, 5, 7, 10, 11}, 9)));\n    }\n}"
        },
        {
          "from": "l",
          "to": "sum",
          "label": "1 + 10 = 11",
          "note": "Still too big.",
          "kind": "warn",
          "vars": {
            "sum": 11
          },
          "code": "public class Main {\n    static int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[]{l + 1, r + 1};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{1, 3, 4, 5, 7, 10, 11}, 9)));\n    }\n}"
        },
        {
          "from": "sum",
          "to": "r",
          "label": "r--",
          "note": "Drop 10.",
          "vars": {
            "r": 4
          },
          "code": "public class Main {\n    static int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[]{l + 1, r + 1};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{1, 3, 4, 5, 7, 10, 11}, 9)));\n    }\n}"
        },
        {
          "from": "l",
          "to": "sum",
          "label": "1 + 7 = 8",
          "note": "Too small now.",
          "kind": "warn",
          "vars": {
            "sum": 8
          },
          "code": "public class Main {\n    static int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[]{l + 1, r + 1};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{1, 3, 4, 5, 7, 10, 11}, 9)));\n    }\n}"
        },
        {
          "from": "sum",
          "to": "l",
          "label": "l++",
          "note": "Drop 1.",
          "vars": {
            "l": 1
          },
          "code": "public class Main {\n    static int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[]{l + 1, r + 1};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{1, 3, 4, 5, 7, 10, 11}, 9)));\n    }\n}"
        },
        {
          "from": "l",
          "to": "sum",
          "label": "3 + 7 = 10 → r--, 3 + 5 = 8 → l++",
          "note": "Keep narrowing.",
          "vars": {
            "l": 2,
            "r": 3
          },
          "code": "public class Main {\n    static int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[]{l + 1, r + 1};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{1, 3, 4, 5, 7, 10, 11}, 9)));\n    }\n}"
        },
        {
          "from": "sum",
          "to": "ans",
          "label": "4 + 5 = 9 → [3, 4]",
          "note": "Found (1-based).",
          "kind": "ok",
          "code": "public class Main {\n    static int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[]{l + 1, r + 1};\n            if (sum < target) l++; else r--;\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{1, 3, 4, 5, 7, 10, 11}, 9)));\n    }\n}"
        }
      ]
    }
  ]
};
