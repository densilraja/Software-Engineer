FLOWS["dsa-stack/daily-temperatures"] = {
  "title": "Daily Temperatures",
  "nodes": [
    {
      "id": "day",
      "label": "day i",
      "sub": "",
      "icon": "📅",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "st",
      "label": "waiting days",
      "sub": "colder ones",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "pop",
      "label": "warmer: pop",
      "sub": "ans[j] = i - j",
      "icon": "🌡️",
      "x": 150,
      "y": 390,
      "w": 140.8
    },
    {
      "id": "ans",
      "label": "answer",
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
          "from": "day",
          "to": "pop",
          "label": "74 pops 73, 75 pops 74",
          "note": "Each waited one day.",
          "kind": "ok",
          "vars": {
            "i": 2,
            "stack": "[75]",
            "ans": "[1,1,0,0,0,0,0,0]"
          },
          "code": "public class Main {\n    static int[] dailyTemperatures(int[] t) {\n        int[] ans = new int[t.length];\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = 0; i < t.length; i++) {\n            while (!st.isEmpty() && t[st.peek()] < t[i]) {\n                int j = st.pop();\n                ans[j] = i - j;\n            }\n            st.push(i);\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(dailyTemperatures(new int[]{73, 74, 75, 71, 69, 72, 76, 73})));\n    }\n}"
        },
        {
          "from": "day",
          "to": "st",
          "label": "push 71, 69",
          "note": "Colder days wait on top of 75.",
          "vars": {
            "i": 4,
            "stack": "[75,71,69]"
          },
          "code": "public class Main {\n    static int[] dailyTemperatures(int[] t) {\n        int[] ans = new int[t.length];\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = 0; i < t.length; i++) {\n            while (!st.isEmpty() && t[st.peek()] < t[i]) {\n                int j = st.pop();\n                ans[j] = i - j;\n            }\n            st.push(i);\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(dailyTemperatures(new int[]{73, 74, 75, 71, 69, 72, 76, 73})));\n    }\n}"
        },
        {
          "from": "day",
          "to": "pop",
          "label": "72 pops 69, 71",
          "note": "ans[4] = 1, ans[3] = 2.",
          "kind": "ok",
          "vars": {
            "i": 5,
            "stack": "[75,72]",
            "ans": "[1,1,0,2,1,0,0,0]"
          },
          "code": "public class Main {\n    static int[] dailyTemperatures(int[] t) {\n        int[] ans = new int[t.length];\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = 0; i < t.length; i++) {\n            while (!st.isEmpty() && t[st.peek()] < t[i]) {\n                int j = st.pop();\n                ans[j] = i - j;\n            }\n            st.push(i);\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(dailyTemperatures(new int[]{73, 74, 75, 71, 69, 72, 76, 73})));\n    }\n}"
        },
        {
          "from": "day",
          "to": "pop",
          "label": "76 pops 72, 75",
          "note": "ans[5] = 1, ans[2] = 6 - 2 = 4.",
          "kind": "ok",
          "vars": {
            "i": 6,
            "stack": "[76]",
            "ans": "[1,1,4,2,1,1,0,0]"
          },
          "code": "public class Main {\n    static int[] dailyTemperatures(int[] t) {\n        int[] ans = new int[t.length];\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = 0; i < t.length; i++) {\n            while (!st.isEmpty() && t[st.peek()] < t[i]) {\n                int j = st.pop();\n                ans[j] = i - j;\n            }\n            st.push(i);\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(dailyTemperatures(new int[]{73, 74, 75, 71, 69, 72, 76, 73})));\n    }\n}"
        },
        {
          "from": "st",
          "to": "ans",
          "label": "[1,1,4,2,1,1,0,0]",
          "note": "76 and 73 never see a warmer day.",
          "kind": "ok",
          "code": "public class Main {\n    static int[] dailyTemperatures(int[] t) {\n        int[] ans = new int[t.length];\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = 0; i < t.length; i++) {\n            while (!st.isEmpty() && t[st.peek()] < t[i]) {\n                int j = st.pop();\n                ans[j] = i - j;\n            }\n            st.push(i);\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(dailyTemperatures(new int[]{73, 74, 75, 71, 69, 72, 76, 73})));\n    }\n}"
        }
      ]
    }
  ]
};
