FLOWS["dsa-sliding-window/sliding-window-maximum"] = {
  "title": "Sliding Window Maximum",
  "nodes": [
    {
      "id": "in",
      "label": "new index i",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "dq",
      "label": "deque (decreasing)",
      "sub": "front = max",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "out",
      "label": "pop expired / smaller",
      "sub": "",
      "icon": "🗑️",
      "x": 150,
      "y": 390,
      "w": 229
    },
    {
      "id": "ans",
      "label": "result",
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
          "from": "in",
          "to": "dq",
          "label": "1, then 3",
          "note": "3 arrives, 1 is smaller so it is popped.",
          "kind": "warn",
          "vars": {
            "i": 1,
            "deque": "[3]"
          },
          "code": "public class Main {\n    static int[] maxSlidingWindow(int[] nums, int k) {\n        Deque<Integer> dq = new ArrayDeque<>();            // indices, values decreasing\n        int[] res = new int[nums.length - k + 1];\n        for (int i = 0; i < nums.length; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();        // out of window\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast(); // useless\n            dq.offerLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3)));\n    }\n}"
        },
        {
          "from": "in",
          "to": "dq",
          "label": "-1",
          "note": "Smaller than 3, kept behind it. First window done.",
          "kind": "ok",
          "vars": {
            "i": 2,
            "deque": "[3, -1]",
            "res": "[3]"
          },
          "code": "public class Main {\n    static int[] maxSlidingWindow(int[] nums, int k) {\n        Deque<Integer> dq = new ArrayDeque<>();            // indices, values decreasing\n        int[] res = new int[nums.length - k + 1];\n        for (int i = 0; i < nums.length; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();        // out of window\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast(); // useless\n            dq.offerLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3)));\n    }\n}"
        },
        {
          "from": "in",
          "to": "dq",
          "label": "-3",
          "note": "Kept. Front 3 still inside window.",
          "kind": "ok",
          "vars": {
            "i": 3,
            "deque": "[3, -1, -3]",
            "res": "[3,3]"
          },
          "code": "public class Main {\n    static int[] maxSlidingWindow(int[] nums, int k) {\n        Deque<Integer> dq = new ArrayDeque<>();            // indices, values decreasing\n        int[] res = new int[nums.length - k + 1];\n        for (int i = 0; i < nums.length; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();        // out of window\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast(); // useless\n            dq.offerLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3)));\n    }\n}"
        },
        {
          "from": "dq",
          "to": "out",
          "label": "5 clears all",
          "note": "3 has expired; -1 and -3 are smaller than 5.",
          "kind": "warn",
          "vars": {
            "i": 4,
            "deque": "[5]",
            "res": "[3,3,5]"
          },
          "code": "public class Main {\n    static int[] maxSlidingWindow(int[] nums, int k) {\n        Deque<Integer> dq = new ArrayDeque<>();            // indices, values decreasing\n        int[] res = new int[nums.length - k + 1];\n        for (int i = 0; i < nums.length; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();        // out of window\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast(); // useless\n            dq.offerLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3)));\n    }\n}"
        },
        {
          "from": "in",
          "to": "dq",
          "label": "3, then 6, then 7",
          "note": "6 clears 5 and 3, 7 clears 6.",
          "kind": "ok",
          "vars": {
            "i": 7,
            "deque": "[7]"
          },
          "code": "public class Main {\n    static int[] maxSlidingWindow(int[] nums, int k) {\n        Deque<Integer> dq = new ArrayDeque<>();            // indices, values decreasing\n        int[] res = new int[nums.length - k + 1];\n        for (int i = 0; i < nums.length; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();        // out of window\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast(); // useless\n            dq.offerLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3)));\n    }\n}"
        },
        {
          "from": "dq",
          "to": "ans",
          "label": "[3,3,5,5,6,7]",
          "note": "Each window max read from the front.",
          "kind": "ok",
          "vars": {
            "res": "[3,3,5,5,6,7]"
          },
          "code": "public class Main {\n    static int[] maxSlidingWindow(int[] nums, int k) {\n        Deque<Integer> dq = new ArrayDeque<>();            // indices, values decreasing\n        int[] res = new int[nums.length - k + 1];\n        for (int i = 0; i < nums.length; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();        // out of window\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast(); // useless\n            dq.offerLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(maxSlidingWindow(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3)));\n    }\n}"
        }
      ]
    }
  ]
};
