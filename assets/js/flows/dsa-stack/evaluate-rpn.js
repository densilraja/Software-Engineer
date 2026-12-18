FLOWS["dsa-stack/evaluate-rpn"] = {
  "title": "Evaluate Reverse Polish Notation",
  "nodes": [
    {
      "id": "tok",
      "label": "token",
      "sub": "",
      "icon": "🔤",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "st",
      "label": "operand stack",
      "sub": "",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "op",
      "label": "apply operator",
      "sub": "a op b",
      "icon": "🧮",
      "x": 150,
      "y": 390,
      "w": 166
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
          "from": "tok",
          "to": "st",
          "label": "push 4, 13, 5",
          "note": "[\"4\",\"13\",\"5\",\"/\",\"+\"]",
          "vars": {
            "token": "5",
            "stack": "[4, 13, 5]"
          },
          "code": "public class Main {\n    static int evalRPN(String[] tokens) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (String t : tokens) {\n            switch (t) {\n                case \"+\" -> st.push(st.pop() + st.pop());\n                case \"*\" -> st.push(st.pop() * st.pop());\n                case \"-\" -> { int b = st.pop(), a = st.pop(); st.push(a - b); }\n                case \"/\" -> { int b = st.pop(), a = st.pop(); st.push(a / b); }\n                default  -> st.push(Integer.parseInt(t));\n            }\n        }\n        return st.pop();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(evalRPN(new String[]{\"2\", \"1\", \"+\", \"3\", \"*\"}));\n        System.out.println(evalRPN(new String[]{\"4\", \"13\", \"5\", \"/\", \"+\"}));\n    }\n}"
        },
        {
          "from": "st",
          "to": "op",
          "label": "13 / 5 = 2",
          "note": "b = 5, a = 13, integer division.",
          "kind": "ok",
          "vars": {
            "token": "/",
            "stack": "[4, 2]"
          },
          "code": "public class Main {\n    static int evalRPN(String[] tokens) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (String t : tokens) {\n            switch (t) {\n                case \"+\" -> st.push(st.pop() + st.pop());\n                case \"*\" -> st.push(st.pop() * st.pop());\n                case \"-\" -> { int b = st.pop(), a = st.pop(); st.push(a - b); }\n                case \"/\" -> { int b = st.pop(), a = st.pop(); st.push(a / b); }\n                default  -> st.push(Integer.parseInt(t));\n            }\n        }\n        return st.pop();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(evalRPN(new String[]{\"2\", \"1\", \"+\", \"3\", \"*\"}));\n        System.out.println(evalRPN(new String[]{\"4\", \"13\", \"5\", \"/\", \"+\"}));\n    }\n}"
        },
        {
          "from": "st",
          "to": "op",
          "label": "4 + 2 = 6",
          "note": "Pop 2 and 4, push 6.",
          "kind": "ok",
          "vars": {
            "token": "+",
            "stack": "[6]"
          },
          "code": "public class Main {\n    static int evalRPN(String[] tokens) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (String t : tokens) {\n            switch (t) {\n                case \"+\" -> st.push(st.pop() + st.pop());\n                case \"*\" -> st.push(st.pop() * st.pop());\n                case \"-\" -> { int b = st.pop(), a = st.pop(); st.push(a - b); }\n                case \"/\" -> { int b = st.pop(), a = st.pop(); st.push(a / b); }\n                default  -> st.push(Integer.parseInt(t));\n            }\n        }\n        return st.pop();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(evalRPN(new String[]{\"2\", \"1\", \"+\", \"3\", \"*\"}));\n        System.out.println(evalRPN(new String[]{\"4\", \"13\", \"5\", \"/\", \"+\"}));\n    }\n}"
        },
        {
          "from": "st",
          "to": "ans",
          "label": "6",
          "note": "One value left: the answer.",
          "kind": "ok",
          "code": "public class Main {\n    static int evalRPN(String[] tokens) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (String t : tokens) {\n            switch (t) {\n                case \"+\" -> st.push(st.pop() + st.pop());\n                case \"*\" -> st.push(st.pop() * st.pop());\n                case \"-\" -> { int b = st.pop(), a = st.pop(); st.push(a - b); }\n                case \"/\" -> { int b = st.pop(), a = st.pop(); st.push(a / b); }\n                default  -> st.push(Integer.parseInt(t));\n            }\n        }\n        return st.pop();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(evalRPN(new String[]{\"2\", \"1\", \"+\", \"3\", \"*\"}));\n        System.out.println(evalRPN(new String[]{\"4\", \"13\", \"5\", \"/\", \"+\"}));\n    }\n}"
        }
      ]
    }
  ]
};
