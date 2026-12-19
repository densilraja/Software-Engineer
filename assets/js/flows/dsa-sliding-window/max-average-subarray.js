FLOWS["dsa-sliding-window/max-average-subarray"] = {
  "title": "Maximum Average Subarray I",
  "nodes": [
    {
      "id": "add",
      "label": "add nums[i]",
      "sub": "enters",
      "icon": "➕",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "win",
      "label": "window of 4",
      "sub": "",
      "icon": "🪟",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "drop",
      "label": "drop nums[i-4]",
      "sub": "leaves",
      "icon": "➖",
      "x": 150,
      "y": 390,
      "w": 166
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
          "at": "win",
          "label": "[1,12,-5,-6]",
          "note": "First window sum is 2.",
          "vars": {
            "sum": 2,
            "best": 2
          },
          "code": "public class Main {\n    static double findMaxAverage(int[] nums, int k) {\n        int sum = 0;\n        for (int i = 0; i < k; i++) sum += nums[i];\n        int best = sum;\n        for (int i = k; i < nums.length; i++) {\n            sum += nums[i] - nums[i - k];\n            best = Math.max(best, sum);\n        }\n        return (double) best / k;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxAverage(new int[]{1, 12, -5, -6, 50, 3}, 4));\n        System.out.println(findMaxAverage(new int[]{5}, 1));\n    }\n}"
        },
        {
          "from": "add",
          "to": "win",
          "label": "+50, -1",
          "note": "Slide: 50 enters, 1 leaves.",
          "kind": "ok",
          "vars": {
            "sum": 51,
            "best": 51
          },
          "code": "public class Main {\n    static double findMaxAverage(int[] nums, int k) {\n        int sum = 0;\n        for (int i = 0; i < k; i++) sum += nums[i];\n        int best = sum;\n        for (int i = k; i < nums.length; i++) {\n            sum += nums[i] - nums[i - k];\n            best = Math.max(best, sum);\n        }\n        return (double) best / k;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxAverage(new int[]{1, 12, -5, -6, 50, 3}, 4));\n        System.out.println(findMaxAverage(new int[]{5}, 1));\n    }\n}"
        },
        {
          "from": "drop",
          "to": "win",
          "label": "+3, -12",
          "note": "3 enters, 12 leaves.",
          "kind": "warn",
          "vars": {
            "sum": 42,
            "best": 51
          },
          "code": "public class Main {\n    static double findMaxAverage(int[] nums, int k) {\n        int sum = 0;\n        for (int i = 0; i < k; i++) sum += nums[i];\n        int best = sum;\n        for (int i = k; i < nums.length; i++) {\n            sum += nums[i] - nums[i - k];\n            best = Math.max(best, sum);\n        }\n        return (double) best / k;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxAverage(new int[]{1, 12, -5, -6, 50, 3}, 4));\n        System.out.println(findMaxAverage(new int[]{5}, 1));\n    }\n}"
        },
        {
          "from": "win",
          "to": "ans",
          "label": "51 / 4 = 12.75",
          "note": "Divide the best sum once.",
          "kind": "ok",
          "code": "public class Main {\n    static double findMaxAverage(int[] nums, int k) {\n        int sum = 0;\n        for (int i = 0; i < k; i++) sum += nums[i];\n        int best = sum;\n        for (int i = k; i < nums.length; i++) {\n            sum += nums[i] - nums[i - k];\n            best = Math.max(best, sum);\n        }\n        return (double) best / k;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMaxAverage(new int[]{1, 12, -5, -6, 50, 3}, 4));\n        System.out.println(findMaxAverage(new int[]{5}, 1));\n    }\n}"
        }
      ]
    }
  ]
};
