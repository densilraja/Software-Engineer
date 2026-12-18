FLOWS["dsa-arrays-hashing/longest-consecutive"] = {
  "title": "Longest Consecutive Sequence",
  "nodes": [
    {
      "id": "set",
      "label": "set {100,4,200,1,3,2}",
      "sub": "",
      "icon": "🧺",
      "x": 150,
      "y": 130,
      "w": 229
    },
    {
      "id": "start",
      "label": "x - 1 in set?",
      "sub": "is x a start?",
      "icon": "🚩",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "walk",
      "label": "extend x+1, x+2…",
      "sub": "",
      "icon": "🚶",
      "x": 150,
      "y": 390,
      "w": 184
    },
    {
      "id": "best",
      "label": "best",
      "sub": "",
      "icon": "🏆",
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
          "to": "start",
          "label": "x = 4: 3 exists",
          "note": "4 is not a start, skip it.",
          "kind": "warn",
          "vars": {
            "x": 4
          },
          "code": "public class Main {\n    static int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int best = 0;\n        for (int x : set) {\n            if (set.contains(x - 1)) continue;        // not a sequence start\n            int len = 1;\n            while (set.contains(x + len)) len++;\n            best = Math.max(best, len);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestConsecutive(new int[]{100, 4, 200, 1, 3, 2}));\n        System.out.println(longestConsecutive(new int[]{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}));\n    }\n}"
        },
        {
          "from": "set",
          "to": "start",
          "label": "x = 100: 99 missing",
          "note": "100 starts a run.",
          "vars": {
            "x": 100
          },
          "code": "public class Main {\n    static int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int best = 0;\n        for (int x : set) {\n            if (set.contains(x - 1)) continue;        // not a sequence start\n            int len = 1;\n            while (set.contains(x + len)) len++;\n            best = Math.max(best, len);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestConsecutive(new int[]{100, 4, 200, 1, 3, 2}));\n        System.out.println(longestConsecutive(new int[]{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}));\n    }\n}"
        },
        {
          "from": "start",
          "to": "walk",
          "label": "101? no → len 1",
          "note": "Run of length 1.",
          "vars": {
            "len": 1,
            "best": 1
          },
          "code": "public class Main {\n    static int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int best = 0;\n        for (int x : set) {\n            if (set.contains(x - 1)) continue;        // not a sequence start\n            int len = 1;\n            while (set.contains(x + len)) len++;\n            best = Math.max(best, len);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestConsecutive(new int[]{100, 4, 200, 1, 3, 2}));\n        System.out.println(longestConsecutive(new int[]{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}));\n    }\n}"
        },
        {
          "from": "set",
          "to": "start",
          "label": "x = 1: 0 missing",
          "note": "1 starts a run.",
          "vars": {
            "x": 1
          },
          "code": "public class Main {\n    static int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int best = 0;\n        for (int x : set) {\n            if (set.contains(x - 1)) continue;        // not a sequence start\n            int len = 1;\n            while (set.contains(x + len)) len++;\n            best = Math.max(best, len);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestConsecutive(new int[]{100, 4, 200, 1, 3, 2}));\n        System.out.println(longestConsecutive(new int[]{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}));\n    }\n}"
        },
        {
          "from": "start",
          "to": "walk",
          "label": "2, 3, 4 exist → len 4",
          "note": "Extend while the next number exists.",
          "kind": "ok",
          "vars": {
            "len": 4
          },
          "code": "public class Main {\n    static int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int best = 0;\n        for (int x : set) {\n            if (set.contains(x - 1)) continue;        // not a sequence start\n            int len = 1;\n            while (set.contains(x + len)) len++;\n            best = Math.max(best, len);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestConsecutive(new int[]{100, 4, 200, 1, 3, 2}));\n        System.out.println(longestConsecutive(new int[]{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}));\n    }\n}"
        },
        {
          "from": "walk",
          "to": "best",
          "label": "best = 4",
          "note": "Each number is touched about twice: O(n).",
          "kind": "ok",
          "vars": {
            "best": 4
          },
          "code": "public class Main {\n    static int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int best = 0;\n        for (int x : set) {\n            if (set.contains(x - 1)) continue;        // not a sequence start\n            int len = 1;\n            while (set.contains(x + len)) len++;\n            best = Math.max(best, len);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestConsecutive(new int[]{100, 4, 200, 1, 3, 2}));\n        System.out.println(longestConsecutive(new int[]{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}));\n    }\n}"
        }
      ]
    }
  ]
};
