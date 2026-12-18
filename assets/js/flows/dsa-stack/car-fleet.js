FLOWS["dsa-stack/car-fleet"] = {
  "title": "Car Fleet",
  "nodes": [
    {
      "id": "car",
      "label": "next car (front first)",
      "sub": "",
      "icon": "🚗",
      "x": 150,
      "y": 130,
      "w": 230
    },
    {
      "id": "time",
      "label": "time to target",
      "sub": "",
      "icon": "⏱️",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "st",
      "label": "fleet times",
      "sub": "",
      "icon": "📚",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "fleets",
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
          "from": "car",
          "to": "time",
          "label": "pos 10: 1.0",
          "note": "(12 - 10) / 2 = 1. First fleet.",
          "kind": "ok",
          "vars": {
            "pos": 10,
            "time": 1,
            "fleets": 1
          },
          "code": "public class Main {\n    static int carFleet(int target, int[] position, int[] speed) {\n        int n = position.length;\n        Integer[] idx = new Integer[n];\n        for (int i = 0; i < n; i++) idx[i] = i;\n        Arrays.sort(idx, (a, b) -> position[b] - position[a]);    // closest to target first\n        Deque<Double> st = new ArrayDeque<>();\n        for (int i : idx) {\n            double time = (double) (target - position[i]) / speed[i];\n            if (st.isEmpty() || time > st.peek()) st.push(time);  // can't catch the fleet ahead\n        }\n        return st.size();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(carFleet(12, new int[]{10, 8, 0, 5, 3}, new int[]{2, 4, 1, 1, 3}));\n        System.out.println(carFleet(100, new int[]{0, 2, 4}, new int[]{4, 2, 1}));\n    }\n}"
        },
        {
          "from": "car",
          "to": "time",
          "label": "pos 8: 1.0",
          "note": "Arrives at the same time, joins the fleet.",
          "kind": "warn",
          "vars": {
            "pos": 8,
            "time": 1
          },
          "code": "public class Main {\n    static int carFleet(int target, int[] position, int[] speed) {\n        int n = position.length;\n        Integer[] idx = new Integer[n];\n        for (int i = 0; i < n; i++) idx[i] = i;\n        Arrays.sort(idx, (a, b) -> position[b] - position[a]);    // closest to target first\n        Deque<Double> st = new ArrayDeque<>();\n        for (int i : idx) {\n            double time = (double) (target - position[i]) / speed[i];\n            if (st.isEmpty() || time > st.peek()) st.push(time);  // can't catch the fleet ahead\n        }\n        return st.size();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(carFleet(12, new int[]{10, 8, 0, 5, 3}, new int[]{2, 4, 1, 1, 3}));\n        System.out.println(carFleet(100, new int[]{0, 2, 4}, new int[]{4, 2, 1}));\n    }\n}"
        },
        {
          "from": "car",
          "to": "st",
          "label": "pos 5: 7.0",
          "note": "Slower: new fleet.",
          "kind": "ok",
          "vars": {
            "pos": 5,
            "time": 7,
            "fleets": 2
          },
          "code": "public class Main {\n    static int carFleet(int target, int[] position, int[] speed) {\n        int n = position.length;\n        Integer[] idx = new Integer[n];\n        for (int i = 0; i < n; i++) idx[i] = i;\n        Arrays.sort(idx, (a, b) -> position[b] - position[a]);    // closest to target first\n        Deque<Double> st = new ArrayDeque<>();\n        for (int i : idx) {\n            double time = (double) (target - position[i]) / speed[i];\n            if (st.isEmpty() || time > st.peek()) st.push(time);  // can't catch the fleet ahead\n        }\n        return st.size();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(carFleet(12, new int[]{10, 8, 0, 5, 3}, new int[]{2, 4, 1, 1, 3}));\n        System.out.println(carFleet(100, new int[]{0, 2, 4}, new int[]{4, 2, 1}));\n    }\n}"
        },
        {
          "from": "car",
          "to": "time",
          "label": "pos 3: 3.0",
          "note": "Would arrive before 7.0, so it catches up and joins.",
          "kind": "warn",
          "vars": {
            "pos": 3,
            "time": 3
          },
          "code": "public class Main {\n    static int carFleet(int target, int[] position, int[] speed) {\n        int n = position.length;\n        Integer[] idx = new Integer[n];\n        for (int i = 0; i < n; i++) idx[i] = i;\n        Arrays.sort(idx, (a, b) -> position[b] - position[a]);    // closest to target first\n        Deque<Double> st = new ArrayDeque<>();\n        for (int i : idx) {\n            double time = (double) (target - position[i]) / speed[i];\n            if (st.isEmpty() || time > st.peek()) st.push(time);  // can't catch the fleet ahead\n        }\n        return st.size();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(carFleet(12, new int[]{10, 8, 0, 5, 3}, new int[]{2, 4, 1, 1, 3}));\n        System.out.println(carFleet(100, new int[]{0, 2, 4}, new int[]{4, 2, 1}));\n    }\n}"
        },
        {
          "from": "car",
          "to": "st",
          "label": "pos 0: 12.0",
          "note": "Slowest of all: new fleet.",
          "kind": "ok",
          "vars": {
            "pos": 0,
            "time": 12,
            "fleets": 3
          },
          "code": "public class Main {\n    static int carFleet(int target, int[] position, int[] speed) {\n        int n = position.length;\n        Integer[] idx = new Integer[n];\n        for (int i = 0; i < n; i++) idx[i] = i;\n        Arrays.sort(idx, (a, b) -> position[b] - position[a]);    // closest to target first\n        Deque<Double> st = new ArrayDeque<>();\n        for (int i : idx) {\n            double time = (double) (target - position[i]) / speed[i];\n            if (st.isEmpty() || time > st.peek()) st.push(time);  // can't catch the fleet ahead\n        }\n        return st.size();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(carFleet(12, new int[]{10, 8, 0, 5, 3}, new int[]{2, 4, 1, 1, 3}));\n        System.out.println(carFleet(100, new int[]{0, 2, 4}, new int[]{4, 2, 1}));\n    }\n}"
        },
        {
          "from": "st",
          "to": "ans",
          "label": "3",
          "note": "Three fleets reach the target.",
          "kind": "ok",
          "code": "public class Main {\n    static int carFleet(int target, int[] position, int[] speed) {\n        int n = position.length;\n        Integer[] idx = new Integer[n];\n        for (int i = 0; i < n; i++) idx[i] = i;\n        Arrays.sort(idx, (a, b) -> position[b] - position[a]);    // closest to target first\n        Deque<Double> st = new ArrayDeque<>();\n        for (int i : idx) {\n            double time = (double) (target - position[i]) / speed[i];\n            if (st.isEmpty() || time > st.peek()) st.push(time);  // can't catch the fleet ahead\n        }\n        return st.size();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(carFleet(12, new int[]{10, 8, 0, 5, 3}, new int[]{2, 4, 1, 1, 3}));\n        System.out.println(carFleet(100, new int[]{0, 2, 4}, new int[]{4, 2, 1}));\n    }\n}"
        }
      ]
    }
  ]
};
