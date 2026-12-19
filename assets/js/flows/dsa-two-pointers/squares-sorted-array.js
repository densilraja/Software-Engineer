FLOWS["dsa-two-pointers/squares-sorted-array"] = {
  "title": "Squares of a Sorted Array",
  "nodes": [
    {
      "id": "l",
      "label": "left end",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "r",
      "label": "right end",
      "sub": "",
      "icon": "➡️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "res",
      "label": "result (filled from back)",
      "sub": "",
      "icon": "🧱",
      "x": 150,
      "y": 390,
      "w": 230
    },
    {
      "id": "ans",
      "label": "Result",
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
          "from": "r",
          "to": "res",
          "label": "10² = 100 > 16",
          "note": "[-4,-1,0,3,10]: the right end wins.",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 4,
            "res": "_,_,_,_,100"
          },
          "code": "public class Main {\n    static int[] sortedSquares(int[] nums) {\n        int n = nums.length;\n        int[] res = new int[n];\n        int l = 0, r = n - 1;\n        for (int w = n - 1; w >= 0; w--) {\n            int left = nums[l] * nums[l], right = nums[r] * nums[r];\n            if (left > right) { res[w] = left; l++; }\n            else { res[w] = right; r--; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-4, -1, 0, 3, 10})));\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-7, -3, 2, 3, 11})));\n    }\n}"
        },
        {
          "from": "l",
          "to": "res",
          "label": "(-4)² = 16 > 9",
          "note": "Now the left end wins.",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 3,
            "res": "_,_,_,16,100"
          },
          "code": "public class Main {\n    static int[] sortedSquares(int[] nums) {\n        int n = nums.length;\n        int[] res = new int[n];\n        int l = 0, r = n - 1;\n        for (int w = n - 1; w >= 0; w--) {\n            int left = nums[l] * nums[l], right = nums[r] * nums[r];\n            if (left > right) { res[w] = left; l++; }\n            else { res[w] = right; r--; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-4, -1, 0, 3, 10})));\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-7, -3, 2, 3, 11})));\n    }\n}"
        },
        {
          "from": "r",
          "to": "res",
          "label": "3² = 9 > 1",
          "note": "Right again.",
          "kind": "ok",
          "vars": {
            "l": 1,
            "r": 3,
            "res": "_,_,9,16,100"
          },
          "code": "public class Main {\n    static int[] sortedSquares(int[] nums) {\n        int n = nums.length;\n        int[] res = new int[n];\n        int l = 0, r = n - 1;\n        for (int w = n - 1; w >= 0; w--) {\n            int left = nums[l] * nums[l], right = nums[r] * nums[r];\n            if (left > right) { res[w] = left; l++; }\n            else { res[w] = right; r--; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-4, -1, 0, 3, 10})));\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-7, -3, 2, 3, 11})));\n    }\n}"
        },
        {
          "from": "l",
          "to": "res",
          "label": "(-1)² = 1 > 0",
          "note": "Left.",
          "kind": "ok",
          "vars": {
            "l": 1,
            "r": 2,
            "res": "_,1,9,16,100"
          },
          "code": "public class Main {\n    static int[] sortedSquares(int[] nums) {\n        int n = nums.length;\n        int[] res = new int[n];\n        int l = 0, r = n - 1;\n        for (int w = n - 1; w >= 0; w--) {\n            int left = nums[l] * nums[l], right = nums[r] * nums[r];\n            if (left > right) { res[w] = left; l++; }\n            else { res[w] = right; r--; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-4, -1, 0, 3, 10})));\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-7, -3, 2, 3, 11})));\n    }\n}"
        },
        {
          "from": "res",
          "to": "ans",
          "label": "[0,1,9,16,100]",
          "note": "The last slot gets 0.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] sortedSquares(int[] nums) {\n        int n = nums.length;\n        int[] res = new int[n];\n        int l = 0, r = n - 1;\n        for (int w = n - 1; w >= 0; w--) {\n            int left = nums[l] * nums[l], right = nums[r] * nums[r];\n            if (left > right) { res[w] = left; l++; }\n            else { res[w] = right; r--; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-4, -1, 0, 3, 10})));\n        System.out.println(Arrays.toString(sortedSquares(new int[]{-7, -3, 2, 3, 11})));\n    }\n}"
        }
      ]
    }
  ]
};
