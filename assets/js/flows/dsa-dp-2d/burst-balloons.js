FLOWS["dsa-dp-2d/burst-balloons"] = {
  "title": "Burst Balloons",
  "nodes": [
    {
      "id": "len",
      "label": "interval length",
      "sub": "small to large",
      "icon": "📏",
      "x": 150,
      "y": 130,
      "w": 175
    },
    {
      "id": "k",
      "label": "last balloon k",
      "sub": "",
      "icon": "🎈",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "split",
      "label": "dp[l][k] + dp[k][r]",
      "sub": "",
      "icon": "✂️",
      "x": 150,
      "y": 390,
      "w": 211
    },
    {
      "id": "ans",
      "label": "dp[0][n-1]",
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
          "from": "len",
          "to": "k",
          "label": "pad: [1,3,1,5,8,1]",
          "note": "Walls of 1 on both sides.",
          "vars": {
            "len": 2
          },
          "code": "public class Main {\n    static int maxCoins(int[] nums) {\n        int n = nums.length + 2;\n        int[] a = new int[n];\n        a[0] = a[n - 1] = 1;\n        for (int i = 0; i < nums.length; i++) a[i + 1] = nums[i];\n        int[][] dp = new int[n][n];\n        for (int len = 2; len < n; len++)\n            for (int l = 0; l + len < n; l++) {\n                int r = l + len;\n                for (int k = l + 1; k < r; k++)\n                    dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);\n            }\n        return dp[0][n - 1];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxCoins(new int[]{3, 1, 5, 8}) + \" \" + maxCoins(new int[]{1, 5}));\n    }\n}"
        },
        {
          "from": "k",
          "to": "split",
          "label": "short intervals",
          "note": "Each single balloon between two walls.",
          "vars": {
            "len": 2
          },
          "code": "public class Main {\n    static int maxCoins(int[] nums) {\n        int n = nums.length + 2;\n        int[] a = new int[n];\n        a[0] = a[n - 1] = 1;\n        for (int i = 0; i < nums.length; i++) a[i + 1] = nums[i];\n        int[][] dp = new int[n][n];\n        for (int len = 2; len < n; len++)\n            for (int l = 0; l + len < n; l++) {\n                int r = l + len;\n                for (int k = l + 1; k < r; k++)\n                    dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);\n            }\n        return dp[0][n - 1];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxCoins(new int[]{3, 1, 5, 8}) + \" \" + maxCoins(new int[]{1, 5}));\n    }\n}"
        },
        {
          "from": "len",
          "to": "k",
          "label": "grow to full range",
          "note": "Try each k as the last one.",
          "vars": {
            "len": 5
          },
          "code": "public class Main {\n    static int maxCoins(int[] nums) {\n        int n = nums.length + 2;\n        int[] a = new int[n];\n        a[0] = a[n - 1] = 1;\n        for (int i = 0; i < nums.length; i++) a[i + 1] = nums[i];\n        int[][] dp = new int[n][n];\n        for (int len = 2; len < n; len++)\n            for (int l = 0; l + len < n; l++) {\n                int r = l + len;\n                for (int k = l + 1; k < r; k++)\n                    dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);\n            }\n        return dp[0][n - 1];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxCoins(new int[]{3, 1, 5, 8}) + \" \" + maxCoins(new int[]{1, 5}));\n    }\n}"
        },
        {
          "from": "k",
          "to": "split",
          "label": "k = 8 last",
          "note": "1 · 8 · 1 = 8 plus the best of [3,1,5] with walls 1 and 8.",
          "kind": "ok",
          "code": "public class Main {\n    static int maxCoins(int[] nums) {\n        int n = nums.length + 2;\n        int[] a = new int[n];\n        a[0] = a[n - 1] = 1;\n        for (int i = 0; i < nums.length; i++) a[i + 1] = nums[i];\n        int[][] dp = new int[n][n];\n        for (int len = 2; len < n; len++)\n            for (int l = 0; l + len < n; l++) {\n                int r = l + len;\n                for (int k = l + 1; k < r; k++)\n                    dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);\n            }\n        return dp[0][n - 1];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxCoins(new int[]{3, 1, 5, 8}) + \" \" + maxCoins(new int[]{1, 5}));\n    }\n}"
        },
        {
          "from": "split",
          "to": "ans",
          "label": "167",
          "note": "Order: 1, 5, 3, 8 → 15 + 120 + 24 + 8.",
          "kind": "ok",
          "vars": {
            "coins": 167
          },
          "code": "public class Main {\n    static int maxCoins(int[] nums) {\n        int n = nums.length + 2;\n        int[] a = new int[n];\n        a[0] = a[n - 1] = 1;\n        for (int i = 0; i < nums.length; i++) a[i + 1] = nums[i];\n        int[][] dp = new int[n][n];\n        for (int len = 2; len < n; len++)\n            for (int l = 0; l + len < n; l++) {\n                int r = l + len;\n                for (int k = l + 1; k < r; k++)\n                    dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);\n            }\n        return dp[0][n - 1];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxCoins(new int[]{3, 1, 5, 8}) + \" \" + maxCoins(new int[]{1, 5}));\n    }\n}"
        }
      ]
    }
  ]
};
