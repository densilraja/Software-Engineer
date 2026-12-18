FLOWS["dsa-heap/median-data-stream"] = {
  "title": "Find Median from Data Stream",
  "nodes": [
    {
      "id": "x",
      "label": "new number",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "lo",
      "label": "lo: max-heap",
      "sub": "lower half",
      "icon": "⬇️",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "hi",
      "label": "hi: min-heap",
      "sub": "upper half",
      "icon": "⬆️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "med",
      "label": "median",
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
          "from": "x",
          "to": "lo",
          "label": "add 1",
          "note": "lo → hi → back to lo (sizes 1, 0).",
          "vars": {
            "lo": "{1}",
            "hi": "{}"
          },
          "code": "public class Main {\n    static class MedianFinder {\n        private final PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());\n        private final PriorityQueue<Integer> hi = new PriorityQueue<>();\n        void addNum(int x) {\n            lo.offer(x);\n            hi.offer(lo.poll());\n            if (hi.size() > lo.size()) lo.offer(hi.poll());\n        }\n        double findMedian() {\n            return lo.size() > hi.size() ? lo.peek() : (lo.peek() + hi.peek()) / 2.0;\n        }\n    }\n\n    public static void main(String[] args) {\n        MedianFinder mf = new MedianFinder();\n        mf.addNum(1); mf.addNum(2);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(3);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(10); mf.addNum(-4);\n        System.out.println(mf.findMedian());\n    }\n}"
        },
        {
          "from": "x",
          "to": "hi",
          "label": "add 2",
          "note": "Through lo to hi: lo {1}, hi {2}.",
          "vars": {
            "lo": "{1}",
            "hi": "{2}"
          },
          "code": "public class Main {\n    static class MedianFinder {\n        private final PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());\n        private final PriorityQueue<Integer> hi = new PriorityQueue<>();\n        void addNum(int x) {\n            lo.offer(x);\n            hi.offer(lo.poll());\n            if (hi.size() > lo.size()) lo.offer(hi.poll());\n        }\n        double findMedian() {\n            return lo.size() > hi.size() ? lo.peek() : (lo.peek() + hi.peek()) / 2.0;\n        }\n    }\n\n    public static void main(String[] args) {\n        MedianFinder mf = new MedianFinder();\n        mf.addNum(1); mf.addNum(2);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(3);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(10); mf.addNum(-4);\n        System.out.println(mf.findMedian());\n    }\n}"
        },
        {
          "from": "lo",
          "to": "med",
          "label": "(1 + 2) / 2 = 1.5",
          "note": "Equal sizes: average the tops.",
          "kind": "ok",
          "vars": {
            "median": 1.5
          },
          "code": "public class Main {\n    static class MedianFinder {\n        private final PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());\n        private final PriorityQueue<Integer> hi = new PriorityQueue<>();\n        void addNum(int x) {\n            lo.offer(x);\n            hi.offer(lo.poll());\n            if (hi.size() > lo.size()) lo.offer(hi.poll());\n        }\n        double findMedian() {\n            return lo.size() > hi.size() ? lo.peek() : (lo.peek() + hi.peek()) / 2.0;\n        }\n    }\n\n    public static void main(String[] args) {\n        MedianFinder mf = new MedianFinder();\n        mf.addNum(1); mf.addNum(2);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(3);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(10); mf.addNum(-4);\n        System.out.println(mf.findMedian());\n    }\n}"
        },
        {
          "from": "x",
          "to": "lo",
          "label": "add 3",
          "note": "3 goes to hi, hi is bigger, so 2 moves to lo.",
          "kind": "warn",
          "vars": {
            "lo": "{2,1}",
            "hi": "{3}"
          },
          "code": "public class Main {\n    static class MedianFinder {\n        private final PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());\n        private final PriorityQueue<Integer> hi = new PriorityQueue<>();\n        void addNum(int x) {\n            lo.offer(x);\n            hi.offer(lo.poll());\n            if (hi.size() > lo.size()) lo.offer(hi.poll());\n        }\n        double findMedian() {\n            return lo.size() > hi.size() ? lo.peek() : (lo.peek() + hi.peek()) / 2.0;\n        }\n    }\n\n    public static void main(String[] args) {\n        MedianFinder mf = new MedianFinder();\n        mf.addNum(1); mf.addNum(2);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(3);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(10); mf.addNum(-4);\n        System.out.println(mf.findMedian());\n    }\n}"
        },
        {
          "from": "lo",
          "to": "med",
          "label": "2.0",
          "note": "lo has one extra: its top is the median.",
          "kind": "ok",
          "vars": {
            "median": 2
          },
          "code": "public class Main {\n    static class MedianFinder {\n        private final PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());\n        private final PriorityQueue<Integer> hi = new PriorityQueue<>();\n        void addNum(int x) {\n            lo.offer(x);\n            hi.offer(lo.poll());\n            if (hi.size() > lo.size()) lo.offer(hi.poll());\n        }\n        double findMedian() {\n            return lo.size() > hi.size() ? lo.peek() : (lo.peek() + hi.peek()) / 2.0;\n        }\n    }\n\n    public static void main(String[] args) {\n        MedianFinder mf = new MedianFinder();\n        mf.addNum(1); mf.addNum(2);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(3);\n        System.out.print(mf.findMedian() + \" \");\n        mf.addNum(10); mf.addNum(-4);\n        System.out.println(mf.findMedian());\n    }\n}"
        }
      ]
    }
  ]
};
