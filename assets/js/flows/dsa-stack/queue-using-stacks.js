FLOWS["dsa-stack/queue-using-stacks"] = {
  "title": "Implement Queue using Stacks",
  "nodes": [
    {
      "id": "push",
      "label": "push(x)",
      "sub": "",
      "icon": "📥",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "in",
      "label": "in-stack",
      "sub": "",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "out",
      "label": "out-stack",
      "sub": "",
      "icon": "📚",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "pop",
      "label": "pop() / peek()",
      "sub": "",
      "icon": "📤",
      "x": 850,
      "y": 390,
      "w": 166
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "push",
          "to": "in",
          "label": "push 1, push 2",
          "note": "Both go on the in-stack; 2 is on top.",
          "vars": {
            "in": "[1, 2]",
            "out": "[]"
          },
          "code": "public class Main {\n    static class MyQueue {\n        private final Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();\n        void push(int x) { in.push(x); }\n        int pop() { peek(); return out.pop(); }\n        int peek() {\n            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());\n            return out.peek();\n        }\n        boolean empty() { return in.isEmpty() && out.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyQueue q = new MyQueue();\n        q.push(1); q.push(2);\n        System.out.println(q.peek());\n        System.out.println(q.pop());\n        q.push(3);\n        System.out.println(q.pop() + \" \" + q.pop() + \" \" + q.empty());\n    }\n}"
        },
        {
          "from": "in",
          "to": "out",
          "label": "move all",
          "note": "peek(): out is empty, so pour in into out. Now 1 is on top.",
          "kind": "ok",
          "vars": {
            "in": "[]",
            "out": "[2, 1]"
          },
          "code": "public class Main {\n    static class MyQueue {\n        private final Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();\n        void push(int x) { in.push(x); }\n        int pop() { peek(); return out.pop(); }\n        int peek() {\n            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());\n            return out.peek();\n        }\n        boolean empty() { return in.isEmpty() && out.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyQueue q = new MyQueue();\n        q.push(1); q.push(2);\n        System.out.println(q.peek());\n        System.out.println(q.pop());\n        q.push(3);\n        System.out.println(q.pop() + \" \" + q.pop() + \" \" + q.empty());\n    }\n}"
        },
        {
          "from": "out",
          "to": "pop",
          "label": "peek → 1, pop → 1",
          "note": "The oldest element comes out first.",
          "kind": "ok",
          "vars": {
            "out": "[2]"
          },
          "code": "public class Main {\n    static class MyQueue {\n        private final Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();\n        void push(int x) { in.push(x); }\n        int pop() { peek(); return out.pop(); }\n        int peek() {\n            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());\n            return out.peek();\n        }\n        boolean empty() { return in.isEmpty() && out.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyQueue q = new MyQueue();\n        q.push(1); q.push(2);\n        System.out.println(q.peek());\n        System.out.println(q.pop());\n        q.push(3);\n        System.out.println(q.pop() + \" \" + q.pop() + \" \" + q.empty());\n    }\n}"
        },
        {
          "from": "push",
          "to": "in",
          "label": "push 3",
          "note": "New items still go to in.",
          "vars": {
            "in": "[3]",
            "out": "[2]"
          },
          "code": "public class Main {\n    static class MyQueue {\n        private final Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();\n        void push(int x) { in.push(x); }\n        int pop() { peek(); return out.pop(); }\n        int peek() {\n            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());\n            return out.peek();\n        }\n        boolean empty() { return in.isEmpty() && out.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyQueue q = new MyQueue();\n        q.push(1); q.push(2);\n        System.out.println(q.peek());\n        System.out.println(q.pop());\n        q.push(3);\n        System.out.println(q.pop() + \" \" + q.pop() + \" \" + q.empty());\n    }\n}"
        },
        {
          "from": "out",
          "to": "pop",
          "label": "pop → 2",
          "note": "out is not empty, so no refill.",
          "kind": "ok",
          "vars": {
            "out": "[]"
          },
          "code": "public class Main {\n    static class MyQueue {\n        private final Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();\n        void push(int x) { in.push(x); }\n        int pop() { peek(); return out.pop(); }\n        int peek() {\n            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());\n            return out.peek();\n        }\n        boolean empty() { return in.isEmpty() && out.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyQueue q = new MyQueue();\n        q.push(1); q.push(2);\n        System.out.println(q.peek());\n        System.out.println(q.pop());\n        q.push(3);\n        System.out.println(q.pop() + \" \" + q.pop() + \" \" + q.empty());\n    }\n}"
        },
        {
          "from": "in",
          "to": "out",
          "label": "move 3, pop → 3",
          "note": "out is empty again: refill, then pop.",
          "kind": "ok",
          "vars": {
            "in": "[]",
            "out": "[]"
          },
          "code": "public class Main {\n    static class MyQueue {\n        private final Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();\n        void push(int x) { in.push(x); }\n        int pop() { peek(); return out.pop(); }\n        int peek() {\n            if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());\n            return out.peek();\n        }\n        boolean empty() { return in.isEmpty() && out.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyQueue q = new MyQueue();\n        q.push(1); q.push(2);\n        System.out.println(q.peek());\n        System.out.println(q.pop());\n        q.push(3);\n        System.out.println(q.pop() + \" \" + q.pop() + \" \" + q.empty());\n    }\n}"
        }
      ]
    }
  ]
};
