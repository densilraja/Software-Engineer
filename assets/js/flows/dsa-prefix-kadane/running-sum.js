FLOWS["dsa-prefix-kadane/running-sum"] = {
  "title": "Running Sum of 1D Array",
  "nodes": [
    {
      "id": "cur",
      "label": "nums[i]",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 260,
      "w": 140
    },
    {
      "id": "prev",
      "label": "running total",
      "sub": "nums[i-1]",
      "icon": "🧮",
      "x": 500,
      "y": 260,
      "w": 157
    },
    {
      "id": "ans",
      "label": "Result",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "at": "prev",
          "label": "start = 1",
          "note": "[1,2,3,4]: the first value stays.",
          "vars": {
            "i": 0,
            "total": 1
          },
          "code": "public class Main {\n    static int[] runningSum(int[] nums) {\n        for (int i = 1; i < nums.length; i++) nums[i] += nums[i - 1];\n        return nums;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(runningSum(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(runningSum(new int[]{3, 1, 2, 10, 1})));\n    }\n}"
        },
        {
          "from": "cur",
          "to": "prev",
          "label": "1 + 2 = 3",
          "note": "Add the running total.",
          "kind": "ok",
          "vars": {
            "i": 1,
            "total": 3
          },
          "code": "public class Main {\n    static int[] runningSum(int[] nums) {\n        for (int i = 1; i < nums.length; i++) nums[i] += nums[i - 1];\n        return nums;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(runningSum(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(runningSum(new int[]{3, 1, 2, 10, 1})));\n    }\n}"
        },
        {
          "from": "cur",
          "to": "prev",
          "label": "3 + 3 = 6",
          "note": "Keep going.",
          "kind": "ok",
          "vars": {
            "i": 2,
            "total": 6
          },
          "code": "public class Main {\n    static int[] runningSum(int[] nums) {\n        for (int i = 1; i < nums.length; i++) nums[i] += nums[i - 1];\n        return nums;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(runningSum(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(runningSum(new int[]{3, 1, 2, 10, 1})));\n    }\n}"
        },
        {
          "from": "cur",
          "to": "prev",
          "label": "6 + 4 = 10",
          "note": "Last value.",
          "kind": "ok",
          "vars": {
            "i": 3,
            "total": 10
          },
          "code": "public class Main {\n    static int[] runningSum(int[] nums) {\n        for (int i = 1; i < nums.length; i++) nums[i] += nums[i - 1];\n        return nums;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(runningSum(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(runningSum(new int[]{3, 1, 2, 10, 1})));\n    }\n}"
        },
        {
          "from": "prev",
          "to": "ans",
          "label": "[1,3,6,10]",
          "note": "One pass, in place.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] runningSum(int[] nums) {\n        for (int i = 1; i < nums.length; i++) nums[i] += nums[i - 1];\n        return nums;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(runningSum(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(runningSum(new int[]{3, 1, 2, 10, 1})));\n    }\n}"
        }
      ]
    }
  ]
};
