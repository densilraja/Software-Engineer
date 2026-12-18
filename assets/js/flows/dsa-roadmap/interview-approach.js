FLOWS["dsa-roadmap/interview-approach"] = {
  "title": "How to Approach Any Interview Problem",
  "nodes": [
    {
      "id": "clar",
      "label": "1. Clarify",
      "sub": "",
      "icon": "❓",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "brute",
      "label": "2. Brute force",
      "sub": "",
      "icon": "🐢",
      "x": 500,
      "y": 130,
      "w": 166
    },
    {
      "id": "opt",
      "label": "3. Optimise",
      "sub": "",
      "icon": "🚀",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "code",
      "label": "4. Code",
      "sub": "",
      "icon": "⌨️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "dry",
      "label": "5. Dry run",
      "sub": "",
      "icon": "🔍",
      "x": 500,
      "y": 390,
      "w": 140
    },
    {
      "id": "test",
      "label": "6. Test",
      "sub": "",
      "icon": "🧪",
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
          "from": "clar",
          "to": "brute",
          "label": "\"can there be duplicates?\"",
          "note": "Two Sum: yes, and exactly one answer.",
          "vars": {
            "minute": 3
          },
          "code": "public class Main {\n    // Example: the routine applied to \"Two Sum\", with the checks you'd say out loud\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();          // optimised: O(n) time, O(n) space\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];                                     // clarified: return empty if none\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"normal     \" + Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(\"duplicates \" + Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"negatives  \" + Arrays.toString(twoSum(new int[]{-1, -2, -3, -4}, -6)));\n        System.out.println(\"no answer  \" + Arrays.toString(twoSum(new int[]{1, 2}, 7)));\n        System.out.println(\"empty      \" + Arrays.toString(twoSum(new int[0], 1)));\n    }\n}"
        },
        {
          "from": "brute",
          "to": "opt",
          "label": "all pairs: O(n²)",
          "note": "Say it, then ask what's repeated: searching for the complement.",
          "vars": {
            "minute": 6
          },
          "code": "public class Main {\n    // Example: the routine applied to \"Two Sum\", with the checks you'd say out loud\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();          // optimised: O(n) time, O(n) space\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];                                     // clarified: return empty if none\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"normal     \" + Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(\"duplicates \" + Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"negatives  \" + Arrays.toString(twoSum(new int[]{-1, -2, -3, -4}, -6)));\n        System.out.println(\"no answer  \" + Arrays.toString(twoSum(new int[]{1, 2}, 7)));\n        System.out.println(\"empty      \" + Arrays.toString(twoSum(new int[0], 1)));\n    }\n}"
        },
        {
          "from": "opt",
          "to": "code",
          "label": "HashMap: O(n)",
          "note": "Agree on the plan before typing.",
          "kind": "ok",
          "vars": {
            "minute": 12
          },
          "code": "public class Main {\n    // Example: the routine applied to \"Two Sum\", with the checks you'd say out loud\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();          // optimised: O(n) time, O(n) space\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];                                     // clarified: return empty if none\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"normal     \" + Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(\"duplicates \" + Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"negatives  \" + Arrays.toString(twoSum(new int[]{-1, -2, -3, -4}, -6)));\n        System.out.println(\"no answer  \" + Arrays.toString(twoSum(new int[]{1, 2}, 7)));\n        System.out.println(\"empty      \" + Arrays.toString(twoSum(new int[0], 1)));\n    }\n}"
        },
        {
          "from": "code",
          "to": "dry",
          "label": "[2,7,11,15], 9",
          "note": "Walk through: 2 stored, 7 finds 2.",
          "kind": "ok",
          "vars": {
            "minute": 30
          },
          "code": "public class Main {\n    // Example: the routine applied to \"Two Sum\", with the checks you'd say out loud\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();          // optimised: O(n) time, O(n) space\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];                                     // clarified: return empty if none\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"normal     \" + Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(\"duplicates \" + Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"negatives  \" + Arrays.toString(twoSum(new int[]{-1, -2, -3, -4}, -6)));\n        System.out.println(\"no answer  \" + Arrays.toString(twoSum(new int[]{1, 2}, 7)));\n        System.out.println(\"empty      \" + Arrays.toString(twoSum(new int[0], 1)));\n    }\n}"
        },
        {
          "from": "dry",
          "to": "test",
          "label": "[3,3], negatives, empty",
          "note": "Edge cases pass.",
          "kind": "ok",
          "vars": {
            "minute": 38
          },
          "code": "public class Main {\n    // Example: the routine applied to \"Two Sum\", with the checks you'd say out loud\n    static int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();          // optimised: O(n) time, O(n) space\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[]{j, i};\n            seen.put(nums[i], i);\n        }\n        return new int[0];                                     // clarified: return empty if none\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"normal     \" + Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n        System.out.println(\"duplicates \" + Arrays.toString(twoSum(new int[]{3, 3}, 6)));\n        System.out.println(\"negatives  \" + Arrays.toString(twoSum(new int[]{-1, -2, -3, -4}, -6)));\n        System.out.println(\"no answer  \" + Arrays.toString(twoSum(new int[]{1, 2}, 7)));\n        System.out.println(\"empty      \" + Arrays.toString(twoSum(new int[0], 1)));\n    }\n}"
        }
      ]
    }
  ]
};
