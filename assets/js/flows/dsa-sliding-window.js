FLOWS["dsa-sliding-window"] = {
  "title": "Variable window: shortest subarray with sum >= 7 in [2, 3, 1, 2, 4, 3]",
  "nodes": [
    {
      "id": "r",
      "label": "right grows",
      "sub": "adds a[r]",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "win",
      "label": "window sum",
      "sub": "compare with 7",
      "icon": "🪟",
      "x": 850,
      "y": 130,
      "w": 140.8
    },
    {
      "id": "l",
      "label": "left shrinks",
      "sub": "removes a[l]",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "best length",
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
          "to": "win",
          "label": "2+3+1+2 = 8",
          "note": "Grow until the sum reaches 7: window [0..3].",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 3,
            "sum": 8,
            "best": "-"
          },
          "code": "public class Main {\n    // Fixed window: max sum of any k consecutive numbers\n    static int maxSumK(int[] a, int k) {\n        int sum = 0, best;\n        for (int i = 0; i < k; i++) sum += a[i];\n        best = sum;\n        for (int r = k; r < a.length; r++) {\n            sum += a[r] - a[r - k];          // add new, drop old\n            best = Math.max(best, sum);\n        }\n        return best;\n    }\n\n    // Variable window: shortest subarray with sum >= target\n    static int minLen(int[] a, int target) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < a.length; r++) {\n            sum += a[r];                     // grow\n            while (sum >= target) {          // shrink while still valid\n                best = Math.min(best, r - l + 1);\n                sum -= a[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSumK(new int[]{2, 1, 5, 1, 3, 2}, 3));\n        System.out.println(minLen(new int[]{2, 3, 1, 2, 4, 3}, 7));\n    }\n}"
        },
        {
          "from": "win",
          "to": "ans",
          "label": "best = 4",
          "note": "Valid window of length 4.",
          "kind": "ok",
          "vars": {
            "best": 4
          },
          "code": "public class Main {\n    // Fixed window: max sum of any k consecutive numbers\n    static int maxSumK(int[] a, int k) {\n        int sum = 0, best;\n        for (int i = 0; i < k; i++) sum += a[i];\n        best = sum;\n        for (int r = k; r < a.length; r++) {\n            sum += a[r] - a[r - k];          // add new, drop old\n            best = Math.max(best, sum);\n        }\n        return best;\n    }\n\n    // Variable window: shortest subarray with sum >= target\n    static int minLen(int[] a, int target) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < a.length; r++) {\n            sum += a[r];                     // grow\n            while (sum >= target) {          // shrink while still valid\n                best = Math.min(best, r - l + 1);\n                sum -= a[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSumK(new int[]{2, 1, 5, 1, 3, 2}, 3));\n        System.out.println(minLen(new int[]{2, 3, 1, 2, 4, 3}, 7));\n    }\n}"
        },
        {
          "from": "l",
          "to": "win",
          "label": "drop 2: sum 6",
          "note": "Shrink from the left; now too small, stop shrinking.",
          "kind": "warn",
          "vars": {
            "l": 1,
            "sum": 6
          },
          "code": "public class Main {\n    // Fixed window: max sum of any k consecutive numbers\n    static int maxSumK(int[] a, int k) {\n        int sum = 0, best;\n        for (int i = 0; i < k; i++) sum += a[i];\n        best = sum;\n        for (int r = k; r < a.length; r++) {\n            sum += a[r] - a[r - k];          // add new, drop old\n            best = Math.max(best, sum);\n        }\n        return best;\n    }\n\n    // Variable window: shortest subarray with sum >= target\n    static int minLen(int[] a, int target) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < a.length; r++) {\n            sum += a[r];                     // grow\n            while (sum >= target) {          // shrink while still valid\n                best = Math.min(best, r - l + 1);\n                sum -= a[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSumK(new int[]{2, 1, 5, 1, 3, 2}, 3));\n        System.out.println(minLen(new int[]{2, 3, 1, 2, 4, 3}, 7));\n    }\n}"
        },
        {
          "from": "r",
          "to": "win",
          "label": "add 4: sum 10",
          "note": "Grow again: window [1..4].",
          "kind": "ok",
          "vars": {
            "r": 4,
            "sum": 10
          },
          "code": "public class Main {\n    // Fixed window: max sum of any k consecutive numbers\n    static int maxSumK(int[] a, int k) {\n        int sum = 0, best;\n        for (int i = 0; i < k; i++) sum += a[i];\n        best = sum;\n        for (int r = k; r < a.length; r++) {\n            sum += a[r] - a[r - k];          // add new, drop old\n            best = Math.max(best, sum);\n        }\n        return best;\n    }\n\n    // Variable window: shortest subarray with sum >= target\n    static int minLen(int[] a, int target) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < a.length; r++) {\n            sum += a[r];                     // grow\n            while (sum >= target) {          // shrink while still valid\n                best = Math.min(best, r - l + 1);\n                sum -= a[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSumK(new int[]{2, 1, 5, 1, 3, 2}, 3));\n        System.out.println(minLen(new int[]{2, 3, 1, 2, 4, 3}, 7));\n    }\n}"
        },
        {
          "from": "l",
          "to": "win",
          "label": "shrink to [3..4]",
          "note": "Drop 3 then 1; sum becomes 6, best became 3 on the way.",
          "kind": "ok",
          "vars": {
            "l": 3,
            "sum": 6,
            "best": 3
          },
          "code": "public class Main {\n    // Fixed window: max sum of any k consecutive numbers\n    static int maxSumK(int[] a, int k) {\n        int sum = 0, best;\n        for (int i = 0; i < k; i++) sum += a[i];\n        best = sum;\n        for (int r = k; r < a.length; r++) {\n            sum += a[r] - a[r - k];          // add new, drop old\n            best = Math.max(best, sum);\n        }\n        return best;\n    }\n\n    // Variable window: shortest subarray with sum >= target\n    static int minLen(int[] a, int target) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < a.length; r++) {\n            sum += a[r];                     // grow\n            while (sum >= target) {          // shrink while still valid\n                best = Math.min(best, r - l + 1);\n                sum -= a[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSumK(new int[]{2, 1, 5, 1, 3, 2}, 3));\n        System.out.println(minLen(new int[]{2, 3, 1, 2, 4, 3}, 7));\n    }\n}"
        },
        {
          "from": "r",
          "to": "win",
          "label": "add 3: [3..5] = 9",
          "note": "Valid with length 3, then drop 2: [4..5] = 7, length 2.",
          "kind": "ok",
          "vars": {
            "l": 4,
            "r": 5,
            "sum": 7,
            "best": 2
          },
          "code": "public class Main {\n    // Fixed window: max sum of any k consecutive numbers\n    static int maxSumK(int[] a, int k) {\n        int sum = 0, best;\n        for (int i = 0; i < k; i++) sum += a[i];\n        best = sum;\n        for (int r = k; r < a.length; r++) {\n            sum += a[r] - a[r - k];          // add new, drop old\n            best = Math.max(best, sum);\n        }\n        return best;\n    }\n\n    // Variable window: shortest subarray with sum >= target\n    static int minLen(int[] a, int target) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < a.length; r++) {\n            sum += a[r];                     // grow\n            while (sum >= target) {          // shrink while still valid\n                best = Math.min(best, r - l + 1);\n                sum -= a[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSumK(new int[]{2, 1, 5, 1, 3, 2}, 3));\n        System.out.println(minLen(new int[]{2, 3, 1, 2, 4, 3}, 7));\n    }\n}"
        },
        {
          "from": "win",
          "to": "ans",
          "label": "answer 2",
          "note": "[4, 3] is the shortest window.",
          "kind": "ok",
          "code": "public class Main {\n    // Fixed window: max sum of any k consecutive numbers\n    static int maxSumK(int[] a, int k) {\n        int sum = 0, best;\n        for (int i = 0; i < k; i++) sum += a[i];\n        best = sum;\n        for (int r = k; r < a.length; r++) {\n            sum += a[r] - a[r - k];          // add new, drop old\n            best = Math.max(best, sum);\n        }\n        return best;\n    }\n\n    // Variable window: shortest subarray with sum >= target\n    static int minLen(int[] a, int target) {\n        int l = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < a.length; r++) {\n            sum += a[r];                     // grow\n            while (sum >= target) {          // shrink while still valid\n                best = Math.min(best, r - l + 1);\n                sum -= a[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxSumK(new int[]{2, 1, 5, 1, 3, 2}, 3));\n        System.out.println(minLen(new int[]{2, 3, 1, 2, 4, 3}, 7));\n    }\n}"
        }
      ]
    }
  ]
};
