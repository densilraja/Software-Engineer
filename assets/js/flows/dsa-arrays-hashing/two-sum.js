FLOWS["dsa-arrays-hashing/two-sum"] = {
  "title": "Two Sum",
  "nodes": [
    {
      "id": "arr",
      "label": "nums = [3, 2, 4]",
      "sub": "target = 6",
      "icon": "📥",
      "x": 150,
      "y": 130,
      "w": 184
    },
    {
      "id": "q",
      "label": "need = 6 - x",
      "sub": "",
      "icon": "❓",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "map",
      "label": "seen",
      "sub": "value → index",
      "icon": "🗂️",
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
          "from": "arr",
          "to": "q",
          "label": "i=0, x=3",
          "note": "We need 6 - 3 = 3.",
          "vars": {
            "i": 0,
            "need": 3,
            "seen": "{}"
          },
          "code": "public class Main {\n    static int[] bruteForce(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++)\n            for (int j = i + 1; j < nums.length; j++)\n                if (nums[i] + nums[j] == target) return new int[]{i, j};\n        return new int[0];\n    }\n\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();      // value -> index\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"brute agrees: \" + Arrays.equals(bruteForce(new int[]{3, 2, 4}, 6), twoSum(new int[]{3, 2, 4}, 6)));\n    }\n}"
        },
        {
          "from": "q",
          "to": "map",
          "label": "3 in seen? no",
          "note": "Check before inserting, so 3 can't pair with itself.",
          "kind": "warn",
          "code": "public class Main {\n    static int[] bruteForce(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++)\n            for (int j = i + 1; j < nums.length; j++)\n                if (nums[i] + nums[j] == target) return new int[]{i, j};\n        return new int[0];\n    }\n\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();      // value -> index\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"brute agrees: \" + Arrays.equals(bruteForce(new int[]{3, 2, 4}, 6), twoSum(new int[]{3, 2, 4}, 6)));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "map",
          "label": "put 3 → 0",
          "note": "Store the number and its index.",
          "kind": "ok",
          "vars": {
            "seen": "{3:0}"
          },
          "code": "public class Main {\n    static int[] bruteForce(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++)\n            for (int j = i + 1; j < nums.length; j++)\n                if (nums[i] + nums[j] == target) return new int[]{i, j};\n        return new int[0];\n    }\n\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();      // value -> index\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"brute agrees: \" + Arrays.equals(bruteForce(new int[]{3, 2, 4}, 6), twoSum(new int[]{3, 2, 4}, 6)));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "q",
          "label": "i=1, x=2",
          "note": "We need 4.",
          "vars": {
            "i": 1,
            "need": 4
          },
          "code": "public class Main {\n    static int[] bruteForce(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++)\n            for (int j = i + 1; j < nums.length; j++)\n                if (nums[i] + nums[j] == target) return new int[]{i, j};\n        return new int[0];\n    }\n\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();      // value -> index\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"brute agrees: \" + Arrays.equals(bruteForce(new int[]{3, 2, 4}, 6), twoSum(new int[]{3, 2, 4}, 6)));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "map",
          "label": "put 2 → 1",
          "note": "4 isn't there yet, so store 2.",
          "vars": {
            "seen": "{3:0, 2:1}"
          },
          "code": "public class Main {\n    static int[] bruteForce(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++)\n            for (int j = i + 1; j < nums.length; j++)\n                if (nums[i] + nums[j] == target) return new int[]{i, j};\n        return new int[0];\n    }\n\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();      // value -> index\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"brute agrees: \" + Arrays.equals(bruteForce(new int[]{3, 2, 4}, 6), twoSum(new int[]{3, 2, 4}, 6)));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "q",
          "label": "i=2, x=4",
          "note": "We need 2.",
          "vars": {
            "i": 2,
            "need": 2
          },
          "code": "public class Main {\n    static int[] bruteForce(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++)\n            for (int j = i + 1; j < nums.length; j++)\n                if (nums[i] + nums[j] == target) return new int[]{i, j};\n        return new int[0];\n    }\n\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();      // value -> index\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"brute agrees: \" + Arrays.equals(bruteForce(new int[]{3, 2, 4}, 6), twoSum(new int[]{3, 2, 4}, 6)));\n    }\n}"
        },
        {
          "from": "map",
          "to": "ans",
          "label": "2 found at 1 → [1, 2]",
          "note": "Found in O(1). Total work: one pass.",
          "kind": "ok",
          "vars": {
            "answer": "[1, 2]"
          },
          "code": "public class Main {\n    static int[] bruteForce(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++)\n            for (int j = i + 1; j < nums.length; j++)\n                if (nums[i] + nums[j] == target) return new int[]{i, j};\n        return new int[0];\n    }\n\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();      // value -> index\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6)));\n        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"brute agrees: \" + Arrays.equals(bruteForce(new int[]{3, 2, 4}, 6), twoSum(new int[]{3, 2, 4}, 6)));\n    }\n}"
        }
      ]
    }
  ]
};
