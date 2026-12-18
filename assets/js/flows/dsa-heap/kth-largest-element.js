FLOWS["dsa-heap/kth-largest-element"] = {
  "title": "Kth Largest Element in an Array",
  "nodes": [
    {
      "id": "x",
      "label": "next number",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "heap",
      "label": "min-heap size 2",
      "sub": "",
      "icon": "⛰️",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "trim",
      "label": "poll smallest",
      "sub": "",
      "icon": "✂️",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "ans",
      "label": "peek",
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
          "from": "x",
          "to": "heap",
          "label": "3, 2",
          "note": "[3,2,1,5,6,4], k = 2.",
          "vars": {
            "heap": "{2,3}"
          },
          "code": "public class Main {\n    static int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int x : nums) {\n            pq.offer(x);\n            if (pq.size() > k) pq.poll();\n        }\n        return pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2));\n        System.out.println(findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));\n    }\n}"
        },
        {
          "from": "x",
          "to": "trim",
          "label": "1 → drop 1",
          "note": "Too small.",
          "kind": "warn",
          "vars": {
            "heap": "{2,3}"
          },
          "code": "public class Main {\n    static int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int x : nums) {\n            pq.offer(x);\n            if (pq.size() > k) pq.poll();\n        }\n        return pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2));\n        System.out.println(findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));\n    }\n}"
        },
        {
          "from": "x",
          "to": "trim",
          "label": "5 → drop 2",
          "note": "5 beats the top (2).",
          "kind": "ok",
          "vars": {
            "heap": "{3,5}"
          },
          "code": "public class Main {\n    static int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int x : nums) {\n            pq.offer(x);\n            if (pq.size() > k) pq.poll();\n        }\n        return pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2));\n        System.out.println(findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));\n    }\n}"
        },
        {
          "from": "x",
          "to": "trim",
          "label": "6 → drop 3, 4 → drop 4",
          "note": "4 is smaller than the top (5), so it leaves at once.",
          "kind": "ok",
          "vars": {
            "heap": "{5,6}"
          },
          "code": "public class Main {\n    static int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int x : nums) {\n            pq.offer(x);\n            if (pq.size() > k) pq.poll();\n        }\n        return pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2));\n        System.out.println(findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));\n    }\n}"
        },
        {
          "from": "heap",
          "to": "ans",
          "label": "5",
          "note": "2nd largest.",
          "kind": "ok",
          "code": "public class Main {\n    static int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int x : nums) {\n            pq.offer(x);\n            if (pq.size() > k) pq.poll();\n        }\n        return pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2));\n        System.out.println(findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4));\n    }\n}"
        }
      ]
    }
  ]
};
