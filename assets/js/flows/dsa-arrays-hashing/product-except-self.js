FLOWS["dsa-arrays-hashing/product-except-self"] = {
  "title": "Product of Array Except Self",
  "nodes": [
    {
      "id": "arr",
      "label": "nums = [1, 2, 3, 4]",
      "sub": "",
      "icon": "📥",
      "x": 150,
      "y": 130,
      "w": 211
    },
    {
      "id": "left",
      "label": "left pass",
      "sub": "ans[i] = product of left",
      "icon": "➡️",
      "x": 850,
      "y": 130,
      "w": 212.8
    },
    {
      "id": "right",
      "label": "right pass",
      "sub": "running right product",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 191.20000000000002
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
          "to": "left",
          "label": "ans = [1, 1, 2, 6]",
          "note": "Each slot holds the product of everything before it.",
          "kind": "ok",
          "vars": {
            "ans": "[1,1,2,6]"
          },
          "code": "public class Main {\n    static int[] productExceptSelf(int[] nums) {\n        int n = nums.length;\n        int[] ans = new int[n];\n        ans[0] = 1;\n        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];   // left products\n        int right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            ans[i] *= right;                                            // times right products\n            right *= nums[i];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{-1, 1, 0, -3, 3})));\n    }\n}"
        },
        {
          "from": "left",
          "to": "right",
          "label": "i = 3, right = 1",
          "note": "Walk back. Index 3 has nothing on its right: 6 × 1 = 6.",
          "vars": {
            "i": 3,
            "right": 1,
            "ans[3]": 6
          },
          "code": "public class Main {\n    static int[] productExceptSelf(int[] nums) {\n        int n = nums.length;\n        int[] ans = new int[n];\n        ans[0] = 1;\n        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];   // left products\n        int right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            ans[i] *= right;                                            // times right products\n            right *= nums[i];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{-1, 1, 0, -3, 3})));\n    }\n}"
        },
        {
          "from": "right",
          "to": "right",
          "label": "i = 2, right = 4",
          "note": "Index 2: 2 × 4 = 8.",
          "vars": {
            "i": 2,
            "right": 4,
            "ans[2]": 8
          },
          "code": "public class Main {\n    static int[] productExceptSelf(int[] nums) {\n        int n = nums.length;\n        int[] ans = new int[n];\n        ans[0] = 1;\n        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];   // left products\n        int right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            ans[i] *= right;                                            // times right products\n            right *= nums[i];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{-1, 1, 0, -3, 3})));\n    }\n}"
        },
        {
          "at": "right",
          "label": "i = 1 → 12, i = 0 → 24",
          "note": "right grows to 12 then 24.",
          "vars": {
            "right": 24
          },
          "code": "public class Main {\n    static int[] productExceptSelf(int[] nums) {\n        int n = nums.length;\n        int[] ans = new int[n];\n        ans[0] = 1;\n        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];   // left products\n        int right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            ans[i] *= right;                                            // times right products\n            right *= nums[i];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{-1, 1, 0, -3, 3})));\n    }\n}"
        },
        {
          "from": "right",
          "to": "ans",
          "label": "[24, 12, 8, 6]",
          "note": "Two passes, no division.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] productExceptSelf(int[] nums) {\n        int n = nums.length;\n        int[] ans = new int[n];\n        ans[0] = 1;\n        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];   // left products\n        int right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            ans[i] *= right;                                            // times right products\n            right *= nums[i];\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{1, 2, 3, 4})));\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{-1, 1, 0, -3, 3})));\n    }\n}"
        }
      ]
    }
  ]
};
