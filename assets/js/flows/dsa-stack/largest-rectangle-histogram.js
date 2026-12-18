FLOWS["dsa-stack/largest-rectangle-histogram"] = {
  "title": "Largest Rectangle in Histogram",
  "nodes": [
    {
      "id": "bar",
      "label": "bar i",
      "sub": "",
      "icon": "📊",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "st",
      "label": "stack (increasing)",
      "sub": "",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "area",
      "label": "pop: height × width",
      "sub": "",
      "icon": "📐",
      "x": 150,
      "y": 390,
      "w": 211
    },
    {
      "id": "ans",
      "label": "best area",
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
          "from": "bar",
          "to": "area",
          "label": "1 pops 2",
          "note": "Height 2, width 1: area 2.",
          "kind": "ok",
          "vars": {
            "i": 1,
            "stack": "[1]",
            "best": 2
          },
          "code": "public class Main {\n    static int largestRectangleArea(int[] h) {\n        Deque<Integer> st = new ArrayDeque<>();\n        int best = 0;\n        for (int i = 0; i <= h.length; i++) {\n            int cur = i == h.length ? 0 : h[i];                // sentinel 0 at the end\n            while (!st.isEmpty() && h[st.peek()] > cur) {\n                int height = h[st.pop()];\n                int width = st.isEmpty() ? i : i - st.peek() - 1;\n                best = Math.max(best, height * width);\n            }\n            st.push(i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}));\n        System.out.println(largestRectangleArea(new int[]{2, 4}));\n    }\n}"
        },
        {
          "from": "bar",
          "to": "st",
          "label": "push 5, 6",
          "note": "Increasing, so they wait.",
          "vars": {
            "i": 3,
            "stack": "[1,5,6]"
          },
          "code": "public class Main {\n    static int largestRectangleArea(int[] h) {\n        Deque<Integer> st = new ArrayDeque<>();\n        int best = 0;\n        for (int i = 0; i <= h.length; i++) {\n            int cur = i == h.length ? 0 : h[i];                // sentinel 0 at the end\n            while (!st.isEmpty() && h[st.peek()] > cur) {\n                int height = h[st.pop()];\n                int width = st.isEmpty() ? i : i - st.peek() - 1;\n                best = Math.max(best, height * width);\n            }\n            st.push(i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}));\n        System.out.println(largestRectangleArea(new int[]{2, 4}));\n    }\n}"
        },
        {
          "from": "bar",
          "to": "area",
          "label": "2 pops 6",
          "note": "Height 6, width 4 - 2 - 1 = 1: area 6.",
          "kind": "ok",
          "vars": {
            "i": 4,
            "best": 6
          },
          "code": "public class Main {\n    static int largestRectangleArea(int[] h) {\n        Deque<Integer> st = new ArrayDeque<>();\n        int best = 0;\n        for (int i = 0; i <= h.length; i++) {\n            int cur = i == h.length ? 0 : h[i];                // sentinel 0 at the end\n            while (!st.isEmpty() && h[st.peek()] > cur) {\n                int height = h[st.pop()];\n                int width = st.isEmpty() ? i : i - st.peek() - 1;\n                best = Math.max(best, height * width);\n            }\n            st.push(i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}));\n        System.out.println(largestRectangleArea(new int[]{2, 4}));\n    }\n}"
        },
        {
          "from": "bar",
          "to": "area",
          "label": "2 pops 5",
          "note": "Height 5, width 4 - 1 - 1 = 2: area 10.",
          "kind": "ok",
          "vars": {
            "stack": "[1,2]",
            "best": 10
          },
          "code": "public class Main {\n    static int largestRectangleArea(int[] h) {\n        Deque<Integer> st = new ArrayDeque<>();\n        int best = 0;\n        for (int i = 0; i <= h.length; i++) {\n            int cur = i == h.length ? 0 : h[i];                // sentinel 0 at the end\n            while (!st.isEmpty() && h[st.peek()] > cur) {\n                int height = h[st.pop()];\n                int width = st.isEmpty() ? i : i - st.peek() - 1;\n                best = Math.max(best, height * width);\n            }\n            st.push(i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}));\n        System.out.println(largestRectangleArea(new int[]{2, 4}));\n    }\n}"
        },
        {
          "from": "bar",
          "to": "area",
          "label": "sentinel 0",
          "note": "Pops 3 (area 3), 2 (area 8), 1 (area 6).",
          "kind": "warn",
          "vars": {
            "i": 6,
            "stack": "[]"
          },
          "code": "public class Main {\n    static int largestRectangleArea(int[] h) {\n        Deque<Integer> st = new ArrayDeque<>();\n        int best = 0;\n        for (int i = 0; i <= h.length; i++) {\n            int cur = i == h.length ? 0 : h[i];                // sentinel 0 at the end\n            while (!st.isEmpty() && h[st.peek()] > cur) {\n                int height = h[st.pop()];\n                int width = st.isEmpty() ? i : i - st.peek() - 1;\n                best = Math.max(best, height * width);\n            }\n            st.push(i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}));\n        System.out.println(largestRectangleArea(new int[]{2, 4}));\n    }\n}"
        },
        {
          "from": "area",
          "to": "ans",
          "label": "10",
          "note": "Bars 5 and 6 at height 5.",
          "kind": "ok",
          "code": "public class Main {\n    static int largestRectangleArea(int[] h) {\n        Deque<Integer> st = new ArrayDeque<>();\n        int best = 0;\n        for (int i = 0; i <= h.length; i++) {\n            int cur = i == h.length ? 0 : h[i];                // sentinel 0 at the end\n            while (!st.isEmpty() && h[st.peek()] > cur) {\n                int height = h[st.pop()];\n                int width = st.isEmpty() ? i : i - st.peek() - 1;\n                best = Math.max(best, height * width);\n            }\n            st.push(i);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}));\n        System.out.println(largestRectangleArea(new int[]{2, 4}));\n    }\n}"
        }
      ]
    }
  ]
};
