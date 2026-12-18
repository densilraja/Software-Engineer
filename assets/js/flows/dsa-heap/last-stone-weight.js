FLOWS["dsa-heap/last-stone-weight"] = {
  "title": "Last Stone Weight",
  "nodes": [
    {
      "id": "heap",
      "label": "max-heap",
      "sub": "",
      "icon": "⛰️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "smash",
      "label": "poll two heaviest",
      "sub": "",
      "icon": "💥",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "back",
      "label": "push y - x",
      "sub": "",
      "icon": "↩️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "last stone",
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
          "from": "heap",
          "to": "smash",
          "label": "8 vs 7",
          "note": "Push 1.",
          "vars": {
            "heap": "{4,2,1,1,1}"
          },
          "code": "public class Main {\n    static int lastStoneWeight(int[] stones) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());\n        for (int s : stones) pq.offer(s);\n        while (pq.size() > 1) {\n            int y = pq.poll(), x = pq.poll();\n            if (y != x) pq.offer(y - x);\n        }\n        return pq.isEmpty() ? 0 : pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lastStoneWeight(new int[]{2, 7, 4, 1, 8, 1}));\n        System.out.println(lastStoneWeight(new int[]{1}) + \" \" + lastStoneWeight(new int[]{3, 3}));\n    }\n}"
        },
        {
          "from": "heap",
          "to": "smash",
          "label": "4 vs 2",
          "note": "Push 2.",
          "vars": {
            "heap": "{2,1,1,1}"
          },
          "code": "public class Main {\n    static int lastStoneWeight(int[] stones) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());\n        for (int s : stones) pq.offer(s);\n        while (pq.size() > 1) {\n            int y = pq.poll(), x = pq.poll();\n            if (y != x) pq.offer(y - x);\n        }\n        return pq.isEmpty() ? 0 : pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lastStoneWeight(new int[]{2, 7, 4, 1, 8, 1}));\n        System.out.println(lastStoneWeight(new int[]{1}) + \" \" + lastStoneWeight(new int[]{3, 3}));\n    }\n}"
        },
        {
          "from": "heap",
          "to": "smash",
          "label": "2 vs 1",
          "note": "Push 1.",
          "vars": {
            "heap": "{1,1,1}"
          },
          "code": "public class Main {\n    static int lastStoneWeight(int[] stones) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());\n        for (int s : stones) pq.offer(s);\n        while (pq.size() > 1) {\n            int y = pq.poll(), x = pq.poll();\n            if (y != x) pq.offer(y - x);\n        }\n        return pq.isEmpty() ? 0 : pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lastStoneWeight(new int[]{2, 7, 4, 1, 8, 1}));\n        System.out.println(lastStoneWeight(new int[]{1}) + \" \" + lastStoneWeight(new int[]{3, 3}));\n    }\n}"
        },
        {
          "from": "smash",
          "to": "back",
          "label": "1 vs 1",
          "note": "Both destroyed.",
          "kind": "warn",
          "vars": {
            "heap": "{1}"
          },
          "code": "public class Main {\n    static int lastStoneWeight(int[] stones) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());\n        for (int s : stones) pq.offer(s);\n        while (pq.size() > 1) {\n            int y = pq.poll(), x = pq.poll();\n            if (y != x) pq.offer(y - x);\n        }\n        return pq.isEmpty() ? 0 : pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lastStoneWeight(new int[]{2, 7, 4, 1, 8, 1}));\n        System.out.println(lastStoneWeight(new int[]{1}) + \" \" + lastStoneWeight(new int[]{3, 3}));\n    }\n}"
        },
        {
          "from": "heap",
          "to": "ans",
          "label": "1",
          "note": "One stone left.",
          "kind": "ok",
          "code": "public class Main {\n    static int lastStoneWeight(int[] stones) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());\n        for (int s : stones) pq.offer(s);\n        while (pq.size() > 1) {\n            int y = pq.poll(), x = pq.poll();\n            if (y != x) pq.offer(y - x);\n        }\n        return pq.isEmpty() ? 0 : pq.peek();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(lastStoneWeight(new int[]{2, 7, 4, 1, 8, 1}));\n        System.out.println(lastStoneWeight(new int[]{1}) + \" \" + lastStoneWeight(new int[]{3, 3}));\n    }\n}"
        }
      ]
    }
  ]
};
