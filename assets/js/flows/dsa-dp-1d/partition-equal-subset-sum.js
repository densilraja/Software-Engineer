FLOWS["dsa-dp-1d/partition-equal-subset-sum"] = {
  "title": "Partition Equal Subset Sum",
  "nodes": [
    {
      "id": "tot",
      "label": "total / 2",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "x",
      "label": "next number",
      "sub": "",
      "icon": "🔢",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "dp",
      "label": "reachable sums",
      "sub": "",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "ans",
      "label": "dp[target]",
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
          "from": "tot",
          "to": "dp",
          "label": "target 11",
          "note": "[1,5,11,5], total 22.",
          "vars": {
            "target": 11,
            "sums": "{0}"
          },
          "code": "public class Main {\n    static boolean canPartition(int[] nums) {\n        int total = Arrays.stream(nums).sum();\n        if (total % 2 == 1) return false;\n        int target = total / 2;\n        boolean[] dp = new boolean[target + 1];\n        dp[0] = true;\n        for (int x : nums)\n            for (int s = target; s >= x; s--) dp[s] |= dp[s - x];\n        return dp[target];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canPartition(new int[]{1, 5, 11, 5}) + \" \" + canPartition(new int[]{1, 2, 3, 5}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "dp",
          "label": "1",
          "note": "Sum 1 becomes reachable.",
          "vars": {
            "sums": "{0,1}"
          },
          "code": "public class Main {\n    static boolean canPartition(int[] nums) {\n        int total = Arrays.stream(nums).sum();\n        if (total % 2 == 1) return false;\n        int target = total / 2;\n        boolean[] dp = new boolean[target + 1];\n        dp[0] = true;\n        for (int x : nums)\n            for (int s = target; s >= x; s--) dp[s] |= dp[s - x];\n        return dp[target];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canPartition(new int[]{1, 5, 11, 5}) + \" \" + canPartition(new int[]{1, 2, 3, 5}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "dp",
          "label": "5",
          "note": "Add 5 to each old sum.",
          "vars": {
            "sums": "{0,1,5,6}"
          },
          "code": "public class Main {\n    static boolean canPartition(int[] nums) {\n        int total = Arrays.stream(nums).sum();\n        if (total % 2 == 1) return false;\n        int target = total / 2;\n        boolean[] dp = new boolean[target + 1];\n        dp[0] = true;\n        for (int x : nums)\n            for (int s = target; s >= x; s--) dp[s] |= dp[s - x];\n        return dp[target];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canPartition(new int[]{1, 5, 11, 5}) + \" \" + canPartition(new int[]{1, 2, 3, 5}));\n    }\n}"
        },
        {
          "from": "x",
          "to": "dp",
          "label": "11",
          "note": "11 is reachable.",
          "kind": "ok",
          "vars": {
            "sums": "{0,1,5,6,11}"
          },
          "code": "public class Main {\n    static boolean canPartition(int[] nums) {\n        int total = Arrays.stream(nums).sum();\n        if (total % 2 == 1) return false;\n        int target = total / 2;\n        boolean[] dp = new boolean[target + 1];\n        dp[0] = true;\n        for (int x : nums)\n            for (int s = target; s >= x; s--) dp[s] |= dp[s - x];\n        return dp[target];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canPartition(new int[]{1, 5, 11, 5}) + \" \" + canPartition(new int[]{1, 2, 3, 5}));\n    }\n}"
        },
        {
          "from": "dp",
          "to": "ans",
          "label": "true",
          "note": "The other 5 makes 10 and 11 too.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean canPartition(int[] nums) {\n        int total = Arrays.stream(nums).sum();\n        if (total % 2 == 1) return false;\n        int target = total / 2;\n        boolean[] dp = new boolean[target + 1];\n        dp[0] = true;\n        for (int x : nums)\n            for (int s = target; s >= x; s--) dp[s] |= dp[s - x];\n        return dp[target];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canPartition(new int[]{1, 5, 11, 5}) + \" \" + canPartition(new int[]{1, 2, 3, 5}));\n    }\n}"
        }
      ]
    }
  ]
};
