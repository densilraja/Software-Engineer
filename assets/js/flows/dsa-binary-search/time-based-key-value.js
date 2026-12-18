FLOWS["dsa-binary-search/time-based-key-value"] = {
  "title": "Time Based Key-Value Store",
  "nodes": [
    {
      "id": "set",
      "label": "set(key, v, t)",
      "sub": "append",
      "icon": "📝",
      "x": 150,
      "y": 130,
      "w": 166
    },
    {
      "id": "list",
      "label": "sorted list per key",
      "sub": "",
      "icon": "🗂️",
      "x": 850,
      "y": 130,
      "w": 211
    },
    {
      "id": "bs",
      "label": "last time <= t",
      "sub": "",
      "icon": "🔍",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "ans",
      "label": "value",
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
          "from": "set",
          "to": "list",
          "label": "foo: [(1,bar)]",
          "note": "Append.",
          "vars": {
            "foo": "[(1,bar)]"
          },
          "code": "public class Main {\n    static class TimeMap {\n        private final Map<String, List<Object[]>> map = new HashMap<>();\n        void set(String key, String value, int t) {\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(new Object[]{t, value});\n        }\n        String get(String key, int t) {\n            List<Object[]> list = map.getOrDefault(key, List.of());\n            int lo = 0, hi = list.size() - 1, best = -1;\n            while (lo <= hi) {\n                int mid = lo + (hi - lo) / 2;\n                if ((int) list.get(mid)[0] <= t) { best = mid; lo = mid + 1; } else hi = mid - 1;\n            }\n            return best == -1 ? \"\" : (String) list.get(best)[1];\n        }\n    }\n\n    public static void main(String[] args) {\n        TimeMap tm = new TimeMap();\n        tm.set(\"foo\", \"bar\", 1);\n        System.out.println(tm.get(\"foo\", 1) + \" \" + tm.get(\"foo\", 3));\n        tm.set(\"foo\", \"bar2\", 4);\n        System.out.println(tm.get(\"foo\", 4) + \" \" + tm.get(\"foo\", 5) + \" [\" + tm.get(\"foo\", 0) + \"]\");\n    }\n}"
        },
        {
          "from": "bs",
          "to": "list",
          "label": "get(foo, 3)",
          "note": "1 <= 3: best = 0.",
          "kind": "ok",
          "vars": {
            "t": 3,
            "best": 0
          },
          "code": "public class Main {\n    static class TimeMap {\n        private final Map<String, List<Object[]>> map = new HashMap<>();\n        void set(String key, String value, int t) {\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(new Object[]{t, value});\n        }\n        String get(String key, int t) {\n            List<Object[]> list = map.getOrDefault(key, List.of());\n            int lo = 0, hi = list.size() - 1, best = -1;\n            while (lo <= hi) {\n                int mid = lo + (hi - lo) / 2;\n                if ((int) list.get(mid)[0] <= t) { best = mid; lo = mid + 1; } else hi = mid - 1;\n            }\n            return best == -1 ? \"\" : (String) list.get(best)[1];\n        }\n    }\n\n    public static void main(String[] args) {\n        TimeMap tm = new TimeMap();\n        tm.set(\"foo\", \"bar\", 1);\n        System.out.println(tm.get(\"foo\", 1) + \" \" + tm.get(\"foo\", 3));\n        tm.set(\"foo\", \"bar2\", 4);\n        System.out.println(tm.get(\"foo\", 4) + \" \" + tm.get(\"foo\", 5) + \" [\" + tm.get(\"foo\", 0) + \"]\");\n    }\n}"
        },
        {
          "from": "set",
          "to": "list",
          "label": "foo: [(1,bar),(4,bar2)]",
          "note": "Append keeps it sorted.",
          "vars": {
            "foo": "[(1,bar),(4,bar2)]"
          },
          "code": "public class Main {\n    static class TimeMap {\n        private final Map<String, List<Object[]>> map = new HashMap<>();\n        void set(String key, String value, int t) {\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(new Object[]{t, value});\n        }\n        String get(String key, int t) {\n            List<Object[]> list = map.getOrDefault(key, List.of());\n            int lo = 0, hi = list.size() - 1, best = -1;\n            while (lo <= hi) {\n                int mid = lo + (hi - lo) / 2;\n                if ((int) list.get(mid)[0] <= t) { best = mid; lo = mid + 1; } else hi = mid - 1;\n            }\n            return best == -1 ? \"\" : (String) list.get(best)[1];\n        }\n    }\n\n    public static void main(String[] args) {\n        TimeMap tm = new TimeMap();\n        tm.set(\"foo\", \"bar\", 1);\n        System.out.println(tm.get(\"foo\", 1) + \" \" + tm.get(\"foo\", 3));\n        tm.set(\"foo\", \"bar2\", 4);\n        System.out.println(tm.get(\"foo\", 4) + \" \" + tm.get(\"foo\", 5) + \" [\" + tm.get(\"foo\", 0) + \"]\");\n    }\n}"
        },
        {
          "from": "bs",
          "to": "list",
          "label": "get(foo, 5)",
          "note": "Both times <= 5, best = 1.",
          "kind": "ok",
          "vars": {
            "t": 5,
            "best": 1
          },
          "code": "public class Main {\n    static class TimeMap {\n        private final Map<String, List<Object[]>> map = new HashMap<>();\n        void set(String key, String value, int t) {\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(new Object[]{t, value});\n        }\n        String get(String key, int t) {\n            List<Object[]> list = map.getOrDefault(key, List.of());\n            int lo = 0, hi = list.size() - 1, best = -1;\n            while (lo <= hi) {\n                int mid = lo + (hi - lo) / 2;\n                if ((int) list.get(mid)[0] <= t) { best = mid; lo = mid + 1; } else hi = mid - 1;\n            }\n            return best == -1 ? \"\" : (String) list.get(best)[1];\n        }\n    }\n\n    public static void main(String[] args) {\n        TimeMap tm = new TimeMap();\n        tm.set(\"foo\", \"bar\", 1);\n        System.out.println(tm.get(\"foo\", 1) + \" \" + tm.get(\"foo\", 3));\n        tm.set(\"foo\", \"bar2\", 4);\n        System.out.println(tm.get(\"foo\", 4) + \" \" + tm.get(\"foo\", 5) + \" [\" + tm.get(\"foo\", 0) + \"]\");\n    }\n}"
        },
        {
          "from": "bs",
          "to": "ans",
          "label": "get(foo, 0) → \"\"",
          "note": "No time <= 0.",
          "kind": "err",
          "vars": {
            "t": 0,
            "best": -1
          },
          "code": "public class Main {\n    static class TimeMap {\n        private final Map<String, List<Object[]>> map = new HashMap<>();\n        void set(String key, String value, int t) {\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(new Object[]{t, value});\n        }\n        String get(String key, int t) {\n            List<Object[]> list = map.getOrDefault(key, List.of());\n            int lo = 0, hi = list.size() - 1, best = -1;\n            while (lo <= hi) {\n                int mid = lo + (hi - lo) / 2;\n                if ((int) list.get(mid)[0] <= t) { best = mid; lo = mid + 1; } else hi = mid - 1;\n            }\n            return best == -1 ? \"\" : (String) list.get(best)[1];\n        }\n    }\n\n    public static void main(String[] args) {\n        TimeMap tm = new TimeMap();\n        tm.set(\"foo\", \"bar\", 1);\n        System.out.println(tm.get(\"foo\", 1) + \" \" + tm.get(\"foo\", 3));\n        tm.set(\"foo\", \"bar2\", 4);\n        System.out.println(tm.get(\"foo\", 4) + \" \" + tm.get(\"foo\", 5) + \" [\" + tm.get(\"foo\", 0) + \"]\");\n    }\n}"
        }
      ]
    }
  ]
};
