FLOWS["dsa-heap/kth-largest-stream"] = {
  "title": "Kth Largest Element in a Stream",
  "nodes": [
    {
      "id": "add",
      "label": "add(val)",
      "sub": "",
      "icon": "➕",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "heap",
      "label": "min-heap size k",
      "sub": "",
      "icon": "⛰️",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "trim",
      "label": "poll if > k",
      "sub": "",
      "icon": "✂️",
      "x": 150,
      "y": 390,
      "w": 140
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
          "from": "add",
          "to": "heap",
          "label": "init 4, 5, 8, 2",
          "note": "2 is trimmed: heap {4,5,8}.",
          "vars": {
            "heap": "{4,5,8}"
          },
          "code": "public class Main {\n    static class KthLargest {\n        private final PriorityQueue<Integer> pq = new PriorityQueue<>();\n        private final int k;\n        KthLargest(int k, int[] nums) { this.k = k; for (int x : nums) add(x); }\n        int add(int val) {\n            pq.offer(val);\n            if (pq.size() > k) pq.poll();\n            return pq.peek();\n        }\n    }\n\n    public static void main(String[] args) {\n        KthLargest kl = new KthLargest(3, new int[]{4, 5, 8, 2});\n        StringBuilder sb = new StringBuilder();\n        for (int v : new int[]{3, 5, 10, 9, 4}) sb.append(kl.add(v)).append(' ');\n        System.out.println(sb.toString().trim());\n    }\n}"
        },
        {
          "from": "add",
          "to": "trim",
          "label": "add 3",
          "note": "3 goes in and straight out.",
          "kind": "warn",
          "vars": {
            "heap": "{4,5,8}",
            "out": 4
          },
          "code": "public class Main {\n    static class KthLargest {\n        private final PriorityQueue<Integer> pq = new PriorityQueue<>();\n        private final int k;\n        KthLargest(int k, int[] nums) { this.k = k; for (int x : nums) add(x); }\n        int add(int val) {\n            pq.offer(val);\n            if (pq.size() > k) pq.poll();\n            return pq.peek();\n        }\n    }\n\n    public static void main(String[] args) {\n        KthLargest kl = new KthLargest(3, new int[]{4, 5, 8, 2});\n        StringBuilder sb = new StringBuilder();\n        for (int v : new int[]{3, 5, 10, 9, 4}) sb.append(kl.add(v)).append(' ');\n        System.out.println(sb.toString().trim());\n    }\n}"
        },
        {
          "from": "add",
          "to": "trim",
          "label": "add 5",
          "note": "4 drops out.",
          "kind": "ok",
          "vars": {
            "heap": "{5,5,8}",
            "out": 5
          },
          "code": "public class Main {\n    static class KthLargest {\n        private final PriorityQueue<Integer> pq = new PriorityQueue<>();\n        private final int k;\n        KthLargest(int k, int[] nums) { this.k = k; for (int x : nums) add(x); }\n        int add(int val) {\n            pq.offer(val);\n            if (pq.size() > k) pq.poll();\n            return pq.peek();\n        }\n    }\n\n    public static void main(String[] args) {\n        KthLargest kl = new KthLargest(3, new int[]{4, 5, 8, 2});\n        StringBuilder sb = new StringBuilder();\n        for (int v : new int[]{3, 5, 10, 9, 4}) sb.append(kl.add(v)).append(' ');\n        System.out.println(sb.toString().trim());\n    }\n}"
        },
        {
          "from": "add",
          "to": "trim",
          "label": "add 10, add 9",
          "note": "5 then 5 drop.",
          "kind": "ok",
          "vars": {
            "heap": "{8,9,10}",
            "out": 8
          },
          "code": "public class Main {\n    static class KthLargest {\n        private final PriorityQueue<Integer> pq = new PriorityQueue<>();\n        private final int k;\n        KthLargest(int k, int[] nums) { this.k = k; for (int x : nums) add(x); }\n        int add(int val) {\n            pq.offer(val);\n            if (pq.size() > k) pq.poll();\n            return pq.peek();\n        }\n    }\n\n    public static void main(String[] args) {\n        KthLargest kl = new KthLargest(3, new int[]{4, 5, 8, 2});\n        StringBuilder sb = new StringBuilder();\n        for (int v : new int[]{3, 5, 10, 9, 4}) sb.append(kl.add(v)).append(' ');\n        System.out.println(sb.toString().trim());\n    }\n}"
        },
        {
          "from": "heap",
          "to": "ans",
          "label": "4 5 5 8 8",
          "note": "Each add is O(log k).",
          "kind": "ok",
          "code": "public class Main {\n    static class KthLargest {\n        private final PriorityQueue<Integer> pq = new PriorityQueue<>();\n        private final int k;\n        KthLargest(int k, int[] nums) { this.k = k; for (int x : nums) add(x); }\n        int add(int val) {\n            pq.offer(val);\n            if (pq.size() > k) pq.poll();\n            return pq.peek();\n        }\n    }\n\n    public static void main(String[] args) {\n        KthLargest kl = new KthLargest(3, new int[]{4, 5, 8, 2});\n        StringBuilder sb = new StringBuilder();\n        for (int v : new int[]{3, 5, 10, 9, 4}) sb.append(kl.add(v)).append(' ');\n        System.out.println(sb.toString().trim());\n    }\n}"
        }
      ]
    }
  ]
};
