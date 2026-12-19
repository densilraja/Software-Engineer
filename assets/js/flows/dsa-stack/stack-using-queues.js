FLOWS["dsa-stack/stack-using-queues"] = {
  "title": "Implement Stack using Queues",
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
      "id": "q",
      "label": "queue (front → back)",
      "sub": "",
      "icon": "🚶",
      "x": 850,
      "y": 130,
      "w": 220
    },
    {
      "id": "rot",
      "label": "rotate size-1",
      "sub": "poll then offer",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "pop",
      "label": "pop() / top()",
      "sub": "",
      "icon": "📤",
      "x": 850,
      "y": 390,
      "w": 157
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "push",
          "to": "q",
          "label": "push 1",
          "note": "Queue is [1].",
          "vars": {
            "queue": "[1]"
          },
          "code": "public class Main {\n    static class MyStack {\n        private final Queue<Integer> q = new ArrayDeque<>();\n        void push(int x) {\n            q.offer(x);\n            for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll());\n        }\n        int pop() { return q.poll(); }\n        int top() { return q.peek(); }\n        boolean empty() { return q.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyStack s = new MyStack();\n        s.push(1); s.push(2); s.push(3);\n        System.out.println(s.top());\n        System.out.println(s.pop() + \" \" + s.pop());\n        System.out.println(s.empty());\n    }\n}"
        },
        {
          "from": "push",
          "to": "q",
          "label": "push 2",
          "note": "Queue is [1, 2]: 2 is at the back.",
          "vars": {
            "queue": "[1, 2]"
          },
          "code": "public class Main {\n    static class MyStack {\n        private final Queue<Integer> q = new ArrayDeque<>();\n        void push(int x) {\n            q.offer(x);\n            for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll());\n        }\n        int pop() { return q.poll(); }\n        int top() { return q.peek(); }\n        boolean empty() { return q.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyStack s = new MyStack();\n        s.push(1); s.push(2); s.push(3);\n        System.out.println(s.top());\n        System.out.println(s.pop() + \" \" + s.pop());\n        System.out.println(s.empty());\n    }\n}"
        },
        {
          "from": "q",
          "to": "rot",
          "label": "move 1 to back",
          "note": "Rotate once: [2, 1]. The newest is at the front.",
          "kind": "ok",
          "vars": {
            "queue": "[2, 1]"
          },
          "code": "public class Main {\n    static class MyStack {\n        private final Queue<Integer> q = new ArrayDeque<>();\n        void push(int x) {\n            q.offer(x);\n            for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll());\n        }\n        int pop() { return q.poll(); }\n        int top() { return q.peek(); }\n        boolean empty() { return q.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyStack s = new MyStack();\n        s.push(1); s.push(2); s.push(3);\n        System.out.println(s.top());\n        System.out.println(s.pop() + \" \" + s.pop());\n        System.out.println(s.empty());\n    }\n}"
        },
        {
          "from": "push",
          "to": "q",
          "label": "push 3 + rotate 2",
          "note": "[2,1,3] becomes [3,2,1].",
          "kind": "ok",
          "vars": {
            "queue": "[3, 2, 1]"
          },
          "code": "public class Main {\n    static class MyStack {\n        private final Queue<Integer> q = new ArrayDeque<>();\n        void push(int x) {\n            q.offer(x);\n            for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll());\n        }\n        int pop() { return q.poll(); }\n        int top() { return q.peek(); }\n        boolean empty() { return q.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyStack s = new MyStack();\n        s.push(1); s.push(2); s.push(3);\n        System.out.println(s.top());\n        System.out.println(s.pop() + \" \" + s.pop());\n        System.out.println(s.empty());\n    }\n}"
        },
        {
          "from": "q",
          "to": "pop",
          "label": "top → 3, pop → 3",
          "note": "The front is the most recent push.",
          "kind": "ok",
          "vars": {
            "queue": "[2, 1]"
          },
          "code": "public class Main {\n    static class MyStack {\n        private final Queue<Integer> q = new ArrayDeque<>();\n        void push(int x) {\n            q.offer(x);\n            for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll());\n        }\n        int pop() { return q.poll(); }\n        int top() { return q.peek(); }\n        boolean empty() { return q.isEmpty(); }\n    }\n\n    public static void main(String[] args) {\n        MyStack s = new MyStack();\n        s.push(1); s.push(2); s.push(3);\n        System.out.println(s.top());\n        System.out.println(s.pop() + \" \" + s.pop());\n        System.out.println(s.empty());\n    }\n}"
        }
      ]
    }
  ]
};
