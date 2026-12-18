FLOWS["dsa-heap/task-scheduler"] = {
  "title": "Task Scheduler",
  "nodes": [
    {
      "id": "cnt",
      "label": "count tasks",
      "sub": "",
      "icon": "📊",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "frame",
      "label": "frames of n + 1",
      "sub": "",
      "icon": "🧱",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "fill",
      "label": "fill gaps",
      "sub": "",
      "icon": "🧩",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "time units",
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
          "from": "cnt",
          "to": "frame",
          "label": "A 3, B 3",
          "note": "n = 2, maxF = 3, cnt = 2.",
          "vars": {
            "maxF": 3,
            "cnt": 2
          },
          "code": "public class Main {\n    static int leastInterval(char[] tasks, int n) {\n        int[] f = new int[26];\n        for (char t : tasks) f[t - 'A']++;\n        int maxF = Arrays.stream(f).max().getAsInt();\n        int cnt = (int) Arrays.stream(f).filter(x -> x == maxF).count();\n        return Math.max(tasks.length, (maxF - 1) * (n + 1) + cnt);\n    }\n\n    public static void main(String[] args) {\n        char[] t = {'A', 'A', 'A', 'B', 'B', 'B'};\n        System.out.println(leastInterval(t, 2) + \" \" + leastInterval(t, 0));\n        System.out.println(leastInterval(\"AAABBCDEFG\".toCharArray(), 2));\n    }\n}"
        },
        {
          "from": "frame",
          "to": "fill",
          "label": "A _ _ A _ _ A",
          "note": "maxF - 1 = 2 frames of size 3.",
          "vars": {
            "slots": 6
          },
          "code": "public class Main {\n    static int leastInterval(char[] tasks, int n) {\n        int[] f = new int[26];\n        for (char t : tasks) f[t - 'A']++;\n        int maxF = Arrays.stream(f).max().getAsInt();\n        int cnt = (int) Arrays.stream(f).filter(x -> x == maxF).count();\n        return Math.max(tasks.length, (maxF - 1) * (n + 1) + cnt);\n    }\n\n    public static void main(String[] args) {\n        char[] t = {'A', 'A', 'A', 'B', 'B', 'B'};\n        System.out.println(leastInterval(t, 2) + \" \" + leastInterval(t, 0));\n        System.out.println(leastInterval(\"AAABBCDEFG\".toCharArray(), 2));\n    }\n}"
        },
        {
          "from": "fill",
          "to": "fill",
          "label": "A B _ A B _ A B",
          "note": "B fills one gap per frame and joins the last.",
          "kind": "ok",
          "code": "public class Main {\n    static int leastInterval(char[] tasks, int n) {\n        int[] f = new int[26];\n        for (char t : tasks) f[t - 'A']++;\n        int maxF = Arrays.stream(f).max().getAsInt();\n        int cnt = (int) Arrays.stream(f).filter(x -> x == maxF).count();\n        return Math.max(tasks.length, (maxF - 1) * (n + 1) + cnt);\n    }\n\n    public static void main(String[] args) {\n        char[] t = {'A', 'A', 'A', 'B', 'B', 'B'};\n        System.out.println(leastInterval(t, 2) + \" \" + leastInterval(t, 0));\n        System.out.println(leastInterval(\"AAABBCDEFG\".toCharArray(), 2));\n    }\n}"
        },
        {
          "from": "fill",
          "to": "ans",
          "label": "2 · 3 + 2 = 8",
          "note": "Two idles needed.",
          "kind": "ok",
          "vars": {
            "answer": 8
          },
          "code": "public class Main {\n    static int leastInterval(char[] tasks, int n) {\n        int[] f = new int[26];\n        for (char t : tasks) f[t - 'A']++;\n        int maxF = Arrays.stream(f).max().getAsInt();\n        int cnt = (int) Arrays.stream(f).filter(x -> x == maxF).count();\n        return Math.max(tasks.length, (maxF - 1) * (n + 1) + cnt);\n    }\n\n    public static void main(String[] args) {\n        char[] t = {'A', 'A', 'A', 'B', 'B', 'B'};\n        System.out.println(leastInterval(t, 2) + \" \" + leastInterval(t, 0));\n        System.out.println(leastInterval(\"AAABBCDEFG\".toCharArray(), 2));\n    }\n}"
        }
      ]
    }
  ]
};
