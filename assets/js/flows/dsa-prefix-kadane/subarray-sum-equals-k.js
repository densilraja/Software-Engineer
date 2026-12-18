FLOWS["dsa-prefix-kadane/subarray-sum-equals-k"] = {
  "title": "Subarray Sum Equals K",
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
      "id": "sum",
      "label": "running prefix",
      "sub": "",
      "icon": "➕",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "map",
      "label": "prefix counts",
      "sub": "seeded {0:1}",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "ans",
      "label": "count",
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
          "from": "x",
          "to": "sum",
          "label": "1",
          "note": "[1,2,3], k = 3: sum = 1, need 1 - 3 = -2: none.",
          "vars": {
            "x": 1,
            "sum": 1,
            "need": -2,
            "count": 0
          },
          "code": "public class Main {\n    static int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> seen = new HashMap<>();\n        seen.put(0, 1);\n        int sum = 0, count = 0;\n        for (int x : nums) {\n            sum += x;\n            count += seen.getOrDefault(sum - k, 0);\n            seen.merge(sum, 1, Integer::sum);\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subarraySum(new int[]{1, 1, 1}, 2));\n        System.out.println(subarraySum(new int[]{1, 2, 3}, 3));\n        System.out.println(subarraySum(new int[]{3, 4, -7, 1, 3, 3, 1, -4}, 7));\n    }\n}"
        },
        {
          "from": "sum",
          "to": "map",
          "label": "store 1",
          "note": "map = {0:1, 1:1}.",
          "vars": {
            "map": "{0:1,1:1}"
          },
          "code": "public class Main {\n    static int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> seen = new HashMap<>();\n        seen.put(0, 1);\n        int sum = 0, count = 0;\n        for (int x : nums) {\n            sum += x;\n            count += seen.getOrDefault(sum - k, 0);\n            seen.merge(sum, 1, Integer::sum);\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subarraySum(new int[]{1, 1, 1}, 2));\n        System.out.println(subarraySum(new int[]{1, 2, 3}, 3));\n        System.out.println(subarraySum(new int[]{3, 4, -7, 1, 3, 3, 1, -4}, 7));\n    }\n}"
        },
        {
          "from": "x",
          "to": "sum",
          "label": "2: sum 3",
          "note": "need 3 - 3 = 0, found once: [1,2].",
          "kind": "ok",
          "vars": {
            "x": 2,
            "sum": 3,
            "need": 0,
            "count": 1
          },
          "code": "public class Main {\n    static int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> seen = new HashMap<>();\n        seen.put(0, 1);\n        int sum = 0, count = 0;\n        for (int x : nums) {\n            sum += x;\n            count += seen.getOrDefault(sum - k, 0);\n            seen.merge(sum, 1, Integer::sum);\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subarraySum(new int[]{1, 1, 1}, 2));\n        System.out.println(subarraySum(new int[]{1, 2, 3}, 3));\n        System.out.println(subarraySum(new int[]{3, 4, -7, 1, 3, 3, 1, -4}, 7));\n    }\n}"
        },
        {
          "from": "x",
          "to": "sum",
          "label": "3: sum 6",
          "note": "need 6 - 3 = 3, found once: [3].",
          "kind": "ok",
          "vars": {
            "x": 3,
            "sum": 6,
            "need": 3,
            "count": 2
          },
          "code": "public class Main {\n    static int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> seen = new HashMap<>();\n        seen.put(0, 1);\n        int sum = 0, count = 0;\n        for (int x : nums) {\n            sum += x;\n            count += seen.getOrDefault(sum - k, 0);\n            seen.merge(sum, 1, Integer::sum);\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subarraySum(new int[]{1, 1, 1}, 2));\n        System.out.println(subarraySum(new int[]{1, 2, 3}, 3));\n        System.out.println(subarraySum(new int[]{3, 4, -7, 1, 3, 3, 1, -4}, 7));\n    }\n}"
        },
        {
          "from": "map",
          "to": "ans",
          "label": "2",
          "note": "Two subarrays sum to 3.",
          "kind": "ok",
          "code": "public class Main {\n    static int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> seen = new HashMap<>();\n        seen.put(0, 1);\n        int sum = 0, count = 0;\n        for (int x : nums) {\n            sum += x;\n            count += seen.getOrDefault(sum - k, 0);\n            seen.merge(sum, 1, Integer::sum);\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subarraySum(new int[]{1, 1, 1}, 2));\n        System.out.println(subarraySum(new int[]{1, 2, 3}, 3));\n        System.out.println(subarraySum(new int[]{3, 4, -7, 1, 3, 3, 1, -4}, 7));\n    }\n}"
        }
      ]
    }
  ]
};
