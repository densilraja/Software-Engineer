FLOWS["dsa-stack/next-greater-element"] = {
  "title": "Next Greater Element I",
  "nodes": [
    {
      "id": "x",
      "label": "nums2 value",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "st",
      "label": "stack (decreasing)",
      "sub": "",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "map",
      "label": "value → next greater",
      "sub": "",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 220
    },
    {
      "id": "ans",
      "label": "answers for nums1",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 193
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "x",
          "to": "st",
          "label": "push 1",
          "note": "nums2 = [1,3,4,2].",
          "vars": {
            "x": 1,
            "stack": "[1]",
            "map": "{}"
          },
          "code": "public class Main {\n    static int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        Map<Integer, Integer> next = new HashMap<>();\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int x : nums2) {\n            while (!st.isEmpty() && st.peek() < x) next.put(st.pop(), x);\n            st.push(x);\n        }\n        int[] res = new int[nums1.length];\n        for (int i = 0; i < nums1.length; i++) res[i] = next.getOrDefault(nums1[i], -1);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{4, 1, 2}, new int[]{1, 3, 4, 2})));\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{2, 4}, new int[]{1, 2, 3, 4})));\n    }\n}"
        },
        {
          "from": "st",
          "to": "map",
          "label": "3 pops 1",
          "note": "map[1] = 3.",
          "kind": "ok",
          "vars": {
            "x": 3,
            "stack": "[3]",
            "map": "{1:3}"
          },
          "code": "public class Main {\n    static int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        Map<Integer, Integer> next = new HashMap<>();\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int x : nums2) {\n            while (!st.isEmpty() && st.peek() < x) next.put(st.pop(), x);\n            st.push(x);\n        }\n        int[] res = new int[nums1.length];\n        for (int i = 0; i < nums1.length; i++) res[i] = next.getOrDefault(nums1[i], -1);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{4, 1, 2}, new int[]{1, 3, 4, 2})));\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{2, 4}, new int[]{1, 2, 3, 4})));\n    }\n}"
        },
        {
          "from": "st",
          "to": "map",
          "label": "4 pops 3",
          "note": "map[3] = 4.",
          "kind": "ok",
          "vars": {
            "x": 4,
            "stack": "[4]",
            "map": "{1:3,3:4}"
          },
          "code": "public class Main {\n    static int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        Map<Integer, Integer> next = new HashMap<>();\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int x : nums2) {\n            while (!st.isEmpty() && st.peek() < x) next.put(st.pop(), x);\n            st.push(x);\n        }\n        int[] res = new int[nums1.length];\n        for (int i = 0; i < nums1.length; i++) res[i] = next.getOrDefault(nums1[i], -1);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{4, 1, 2}, new int[]{1, 3, 4, 2})));\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{2, 4}, new int[]{1, 2, 3, 4})));\n    }\n}"
        },
        {
          "from": "x",
          "to": "st",
          "label": "push 2",
          "note": "2 < 4, waits. 4 and 2 never get an answer.",
          "vars": {
            "x": 2,
            "stack": "[4,2]"
          },
          "code": "public class Main {\n    static int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        Map<Integer, Integer> next = new HashMap<>();\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int x : nums2) {\n            while (!st.isEmpty() && st.peek() < x) next.put(st.pop(), x);\n            st.push(x);\n        }\n        int[] res = new int[nums1.length];\n        for (int i = 0; i < nums1.length; i++) res[i] = next.getOrDefault(nums1[i], -1);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{4, 1, 2}, new int[]{1, 3, 4, 2})));\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{2, 4}, new int[]{1, 2, 3, 4})));\n    }\n}"
        },
        {
          "from": "map",
          "to": "ans",
          "label": "[-1, 3, -1]",
          "note": "nums1 = [4,1,2] looks up 4 → -1, 1 → 3, 2 → -1.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        Map<Integer, Integer> next = new HashMap<>();\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int x : nums2) {\n            while (!st.isEmpty() && st.peek() < x) next.put(st.pop(), x);\n            st.push(x);\n        }\n        int[] res = new int[nums1.length];\n        for (int i = 0; i < nums1.length; i++) res[i] = next.getOrDefault(nums1[i], -1);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{4, 1, 2}, new int[]{1, 3, 4, 2})));\n        System.out.println(Arrays.toString(nextGreaterElement(new int[]{2, 4}, new int[]{1, 2, 3, 4})));\n    }\n}"
        }
      ]
    }
  ]
};
