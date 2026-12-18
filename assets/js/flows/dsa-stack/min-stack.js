FLOWS["dsa-stack/min-stack"] = {
  "title": "Min Stack",
  "nodes": [
    {
      "id": "op",
      "label": "operation",
      "sub": "",
      "icon": "🕹️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "st",
      "label": "stack of [val, min]",
      "sub": "",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 211
    },
    {
      "id": "min",
      "label": "getMin",
      "sub": "reads top",
      "icon": "⬇️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "output",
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
          "from": "op",
          "to": "st",
          "label": "push -2",
          "note": "First item: min is -2.",
          "vars": {
            "top": -2,
            "min": -2
          },
          "code": "public class Main {\n    static class MinStack {\n        private final Deque<int[]> st = new ArrayDeque<>();   // {value, minSoFar}\n        void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }\n        void pop()       { st.pop(); }\n        int top()        { return st.peek()[0]; }\n        int getMin()     { return st.peek()[1]; }\n    }\n\n    public static void main(String[] args) {\n        MinStack ms = new MinStack();\n        ms.push(-2); ms.push(0); ms.push(-3);\n        System.out.println(ms.getMin());\n        ms.pop();\n        System.out.println(ms.top() + \" \" + ms.getMin());\n    }\n}"
        },
        {
          "from": "op",
          "to": "st",
          "label": "push 0",
          "note": "min(0, -2) = -2 stored with it.",
          "vars": {
            "top": 0,
            "min": -2
          },
          "code": "public class Main {\n    static class MinStack {\n        private final Deque<int[]> st = new ArrayDeque<>();   // {value, minSoFar}\n        void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }\n        void pop()       { st.pop(); }\n        int top()        { return st.peek()[0]; }\n        int getMin()     { return st.peek()[1]; }\n    }\n\n    public static void main(String[] args) {\n        MinStack ms = new MinStack();\n        ms.push(-2); ms.push(0); ms.push(-3);\n        System.out.println(ms.getMin());\n        ms.pop();\n        System.out.println(ms.top() + \" \" + ms.getMin());\n    }\n}"
        },
        {
          "from": "op",
          "to": "st",
          "label": "push -3",
          "note": "New minimum -3.",
          "vars": {
            "top": -3,
            "min": -3
          },
          "code": "public class Main {\n    static class MinStack {\n        private final Deque<int[]> st = new ArrayDeque<>();   // {value, minSoFar}\n        void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }\n        void pop()       { st.pop(); }\n        int top()        { return st.peek()[0]; }\n        int getMin()     { return st.peek()[1]; }\n    }\n\n    public static void main(String[] args) {\n        MinStack ms = new MinStack();\n        ms.push(-2); ms.push(0); ms.push(-3);\n        System.out.println(ms.getMin());\n        ms.pop();\n        System.out.println(ms.top() + \" \" + ms.getMin());\n    }\n}"
        },
        {
          "from": "st",
          "to": "min",
          "label": "getMin → -3",
          "note": "Read from the top pair.",
          "kind": "ok",
          "code": "public class Main {\n    static class MinStack {\n        private final Deque<int[]> st = new ArrayDeque<>();   // {value, minSoFar}\n        void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }\n        void pop()       { st.pop(); }\n        int top()        { return st.peek()[0]; }\n        int getMin()     { return st.peek()[1]; }\n    }\n\n    public static void main(String[] args) {\n        MinStack ms = new MinStack();\n        ms.push(-2); ms.push(0); ms.push(-3);\n        System.out.println(ms.getMin());\n        ms.pop();\n        System.out.println(ms.top() + \" \" + ms.getMin());\n    }\n}"
        },
        {
          "from": "op",
          "to": "st",
          "label": "pop",
          "note": "Top pair is now [0, -2], so the old min comes back.",
          "kind": "warn",
          "vars": {
            "top": 0,
            "min": -2
          },
          "code": "public class Main {\n    static class MinStack {\n        private final Deque<int[]> st = new ArrayDeque<>();   // {value, minSoFar}\n        void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }\n        void pop()       { st.pop(); }\n        int top()        { return st.peek()[0]; }\n        int getMin()     { return st.peek()[1]; }\n    }\n\n    public static void main(String[] args) {\n        MinStack ms = new MinStack();\n        ms.push(-2); ms.push(0); ms.push(-3);\n        System.out.println(ms.getMin());\n        ms.pop();\n        System.out.println(ms.top() + \" \" + ms.getMin());\n    }\n}"
        },
        {
          "from": "min",
          "to": "ans",
          "label": "0 -2",
          "note": "top and getMin in O(1).",
          "kind": "ok",
          "code": "public class Main {\n    static class MinStack {\n        private final Deque<int[]> st = new ArrayDeque<>();   // {value, minSoFar}\n        void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }\n        void pop()       { st.pop(); }\n        int top()        { return st.peek()[0]; }\n        int getMin()     { return st.peek()[1]; }\n    }\n\n    public static void main(String[] args) {\n        MinStack ms = new MinStack();\n        ms.push(-2); ms.push(0); ms.push(-3);\n        System.out.println(ms.getMin());\n        ms.pop();\n        System.out.println(ms.top() + \" \" + ms.getMin());\n    }\n}"
        }
      ]
    }
  ]
};
