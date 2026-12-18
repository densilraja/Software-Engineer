FLOWS["dsa-stack"] = {
  "title": "Monotonic stack: next greater element in [2, 1, 2, 4, 3]",
  "nodes": [
    {
      "id": "in",
      "label": "next index i",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "st",
      "label": "stack (decreasing)",
      "sub": "holds waiting indices",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "pop",
      "label": "pop smaller",
      "sub": "they found their answer",
      "icon": "✅",
      "x": 150,
      "y": 390,
      "w": 205.60000000000002
    },
    {
      "id": "res",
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
          "from": "in",
          "to": "st",
          "label": "push 2, push 1",
          "note": "1 is smaller than 2, both wait.",
          "vars": {
            "i": 1,
            "stack": "[2, 1]",
            "res": "[-1,-1,-1,-1,-1]"
          },
          "code": "public class Main {\n    // Next greater element to the right for every index (-1 if none)\n    static int[] nextGreater(int[] a) {\n        int[] res = new int[a.length];\n        Arrays.fill(res, -1);\n        Deque<Integer> st = new ArrayDeque<>();     // indices, values decreasing\n        for (int i = 0; i < a.length; i++) {\n            while (!st.isEmpty() && a[st.peek()] < a[i]) res[st.pop()] = a[i];\n            st.push(i);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreater(new int[]{2, 1, 2, 4, 3})));\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : \"abc\".toCharArray()) st.push(c);\n        StringBuilder sb = new StringBuilder();\n        while (!st.isEmpty()) sb.append(st.pop());\n        System.out.println(sb);                   // reversed: LIFO\n    }\n}"
        },
        {
          "from": "st",
          "to": "pop",
          "label": "2 pops 1",
          "note": "a[2] = 2 is greater than 1, so res[1] = 2.",
          "kind": "ok",
          "vars": {
            "i": 2,
            "stack": "[2, 2]",
            "res": "[-1,2,-1,-1,-1]"
          },
          "code": "public class Main {\n    // Next greater element to the right for every index (-1 if none)\n    static int[] nextGreater(int[] a) {\n        int[] res = new int[a.length];\n        Arrays.fill(res, -1);\n        Deque<Integer> st = new ArrayDeque<>();     // indices, values decreasing\n        for (int i = 0; i < a.length; i++) {\n            while (!st.isEmpty() && a[st.peek()] < a[i]) res[st.pop()] = a[i];\n            st.push(i);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreater(new int[]{2, 1, 2, 4, 3})));\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : \"abc\".toCharArray()) st.push(c);\n        StringBuilder sb = new StringBuilder();\n        while (!st.isEmpty()) sb.append(st.pop());\n        System.out.println(sb);                   // reversed: LIFO\n    }\n}"
        },
        {
          "from": "st",
          "to": "pop",
          "label": "4 pops 2, 2",
          "note": "res[2] = 4 and res[0] = 4.",
          "kind": "ok",
          "vars": {
            "i": 3,
            "stack": "[4]",
            "res": "[4,2,4,-1,-1]"
          },
          "code": "public class Main {\n    // Next greater element to the right for every index (-1 if none)\n    static int[] nextGreater(int[] a) {\n        int[] res = new int[a.length];\n        Arrays.fill(res, -1);\n        Deque<Integer> st = new ArrayDeque<>();     // indices, values decreasing\n        for (int i = 0; i < a.length; i++) {\n            while (!st.isEmpty() && a[st.peek()] < a[i]) res[st.pop()] = a[i];\n            st.push(i);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreater(new int[]{2, 1, 2, 4, 3})));\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : \"abc\".toCharArray()) st.push(c);\n        StringBuilder sb = new StringBuilder();\n        while (!st.isEmpty()) sb.append(st.pop());\n        System.out.println(sb);                   // reversed: LIFO\n    }\n}"
        },
        {
          "from": "in",
          "to": "st",
          "label": "push 3",
          "note": "3 is smaller than 4, it waits.",
          "vars": {
            "i": 4,
            "stack": "[4, 3]"
          },
          "code": "public class Main {\n    // Next greater element to the right for every index (-1 if none)\n    static int[] nextGreater(int[] a) {\n        int[] res = new int[a.length];\n        Arrays.fill(res, -1);\n        Deque<Integer> st = new ArrayDeque<>();     // indices, values decreasing\n        for (int i = 0; i < a.length; i++) {\n            while (!st.isEmpty() && a[st.peek()] < a[i]) res[st.pop()] = a[i];\n            st.push(i);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreater(new int[]{2, 1, 2, 4, 3})));\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : \"abc\".toCharArray()) st.push(c);\n        StringBuilder sb = new StringBuilder();\n        while (!st.isEmpty()) sb.append(st.pop());\n        System.out.println(sb);                   // reversed: LIFO\n    }\n}"
        },
        {
          "from": "st",
          "to": "res",
          "label": "[4, 2, 4, -1, -1]",
          "note": "Whatever is left never found a bigger value.",
          "kind": "ok",
          "code": "public class Main {\n    // Next greater element to the right for every index (-1 if none)\n    static int[] nextGreater(int[] a) {\n        int[] res = new int[a.length];\n        Arrays.fill(res, -1);\n        Deque<Integer> st = new ArrayDeque<>();     // indices, values decreasing\n        for (int i = 0; i < a.length; i++) {\n            while (!st.isEmpty() && a[st.peek()] < a[i]) res[st.pop()] = a[i];\n            st.push(i);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(nextGreater(new int[]{2, 1, 2, 4, 3})));\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : \"abc\".toCharArray()) st.push(c);\n        StringBuilder sb = new StringBuilder();\n        while (!st.isEmpty()) sb.append(st.pop());\n        System.out.println(sb);                   // reversed: LIFO\n    }\n}"
        }
      ]
    }
  ]
};
