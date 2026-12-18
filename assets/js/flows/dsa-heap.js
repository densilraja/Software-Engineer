FLOWS["dsa-heap"] = {
  "title": "Keeping the top 3 of [5, 1, 8, 3, 9, 2] in a size-3 min-heap",
  "nodes": [
    {
      "id": "in",
      "label": "next number",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "heap",
      "label": "min-heap (size <= 3)",
      "sub": "top = smallest kept",
      "icon": "⛰️",
      "x": 850,
      "y": 130,
      "w": 220
    },
    {
      "id": "drop",
      "label": "poll smallest",
      "sub": "when size > 3",
      "icon": "🗑️",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "ans",
      "label": "top 3",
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
          "to": "heap",
          "label": "5, 1, 8",
          "note": "Fill up to size 3.",
          "vars": {
            "heap": "{1,5,8}"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> min = new PriorityQueue<>();\n        PriorityQueue<Integer> max = new PriorityQueue<>(Collections.reverseOrder());\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) { min.offer(x); max.offer(x); }\n        System.out.println(\"min top \" + min.peek() + \", max top \" + max.peek());\n\n        // Top 3 largest with a size-3 MIN-heap\n        PriorityQueue<Integer> top = new PriorityQueue<>();\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) {\n            top.offer(x);\n            if (top.size() > 3) top.poll();      // drop the smallest of the 4\n        }\n        List<Integer> res = new ArrayList<>(top);\n        Collections.sort(res);\n        System.out.println(\"top 3 \" + res);\n    }\n}"
        },
        {
          "from": "in",
          "to": "heap",
          "label": "3",
          "note": "Size 4: poll the smallest (1).",
          "kind": "warn",
          "vars": {
            "heap": "{3,5,8}"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> min = new PriorityQueue<>();\n        PriorityQueue<Integer> max = new PriorityQueue<>(Collections.reverseOrder());\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) { min.offer(x); max.offer(x); }\n        System.out.println(\"min top \" + min.peek() + \", max top \" + max.peek());\n\n        // Top 3 largest with a size-3 MIN-heap\n        PriorityQueue<Integer> top = new PriorityQueue<>();\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) {\n            top.offer(x);\n            if (top.size() > 3) top.poll();      // drop the smallest of the 4\n        }\n        List<Integer> res = new ArrayList<>(top);\n        Collections.sort(res);\n        System.out.println(\"top 3 \" + res);\n    }\n}"
        },
        {
          "from": "heap",
          "to": "drop",
          "label": "9 → drop 3",
          "note": "9 gets in, 3 leaves.",
          "kind": "warn",
          "vars": {
            "heap": "{5,8,9}"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> min = new PriorityQueue<>();\n        PriorityQueue<Integer> max = new PriorityQueue<>(Collections.reverseOrder());\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) { min.offer(x); max.offer(x); }\n        System.out.println(\"min top \" + min.peek() + \", max top \" + max.peek());\n\n        // Top 3 largest with a size-3 MIN-heap\n        PriorityQueue<Integer> top = new PriorityQueue<>();\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) {\n            top.offer(x);\n            if (top.size() > 3) top.poll();      // drop the smallest of the 4\n        }\n        List<Integer> res = new ArrayList<>(top);\n        Collections.sort(res);\n        System.out.println(\"top 3 \" + res);\n    }\n}"
        },
        {
          "from": "heap",
          "to": "drop",
          "label": "2 → drop 2",
          "note": "2 is smaller than the top, it leaves at once.",
          "vars": {
            "heap": "{5,8,9}"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> min = new PriorityQueue<>();\n        PriorityQueue<Integer> max = new PriorityQueue<>(Collections.reverseOrder());\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) { min.offer(x); max.offer(x); }\n        System.out.println(\"min top \" + min.peek() + \", max top \" + max.peek());\n\n        // Top 3 largest with a size-3 MIN-heap\n        PriorityQueue<Integer> top = new PriorityQueue<>();\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) {\n            top.offer(x);\n            if (top.size() > 3) top.poll();      // drop the smallest of the 4\n        }\n        List<Integer> res = new ArrayList<>(top);\n        Collections.sort(res);\n        System.out.println(\"top 3 \" + res);\n    }\n}"
        },
        {
          "from": "heap",
          "to": "ans",
          "label": "[5, 8, 9]",
          "note": "O(n log k) instead of sorting everything.",
          "kind": "ok",
          "code": "public class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> min = new PriorityQueue<>();\n        PriorityQueue<Integer> max = new PriorityQueue<>(Collections.reverseOrder());\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) { min.offer(x); max.offer(x); }\n        System.out.println(\"min top \" + min.peek() + \", max top \" + max.peek());\n\n        // Top 3 largest with a size-3 MIN-heap\n        PriorityQueue<Integer> top = new PriorityQueue<>();\n        for (int x : new int[]{5, 1, 8, 3, 9, 2}) {\n            top.offer(x);\n            if (top.size() > 3) top.poll();      // drop the smallest of the 4\n        }\n        List<Integer> res = new ArrayList<>(top);\n        Collections.sort(res);\n        System.out.println(\"top 3 \" + res);\n    }\n}"
        }
      ]
    }
  ]
};
