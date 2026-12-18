FLOWS["dsa-graphs/word-ladder"] = {
  "title": "Word Ladder",
  "nodes": [
    {
      "id": "q",
      "label": "BFS level",
      "sub": "",
      "icon": "🚶",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "gen",
      "label": "change one letter",
      "sub": "a..z per position",
      "icon": "🔤",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "set",
      "label": "word set",
      "sub": "remove on visit",
      "icon": "📖",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "ladder length",
      "sub": "",
      "icon": "🎯",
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
          "from": "q",
          "to": "gen",
          "label": "hit",
          "note": "Level 1.",
          "vars": {
            "level": 1,
            "queue": "[hit]"
          },
          "code": "public class Main {\n    static int ladderLength(String begin, String end, List<String> list) {\n        Set<String> words = new HashSet<>(list);\n        if (!words.contains(end)) return 0;\n        Deque<String> q = new ArrayDeque<>(List.of(begin));\n        for (int steps = 1; !q.isEmpty(); steps++) {\n            for (int i = q.size(); i > 0; i--) {\n                char[] w = q.poll().toCharArray();\n                if (new String(w).equals(end)) return steps;\n                for (int p = 0; p < w.length; p++) {\n                    char orig = w[p];\n                    for (char c = 'a'; c <= 'z'; c++) {\n                        w[p] = c;\n                        String next = new String(w);\n                        if (words.remove(next)) q.add(next);\n                    }\n                    w[p] = orig;\n                }\n            }\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\")));\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\")));\n    }\n}"
        },
        {
          "from": "gen",
          "to": "set",
          "label": "hot",
          "note": "Only neighbour in the list.",
          "kind": "ok",
          "vars": {
            "level": 2,
            "queue": "[hot]"
          },
          "code": "public class Main {\n    static int ladderLength(String begin, String end, List<String> list) {\n        Set<String> words = new HashSet<>(list);\n        if (!words.contains(end)) return 0;\n        Deque<String> q = new ArrayDeque<>(List.of(begin));\n        for (int steps = 1; !q.isEmpty(); steps++) {\n            for (int i = q.size(); i > 0; i--) {\n                char[] w = q.poll().toCharArray();\n                if (new String(w).equals(end)) return steps;\n                for (int p = 0; p < w.length; p++) {\n                    char orig = w[p];\n                    for (char c = 'a'; c <= 'z'; c++) {\n                        w[p] = c;\n                        String next = new String(w);\n                        if (words.remove(next)) q.add(next);\n                    }\n                    w[p] = orig;\n                }\n            }\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\")));\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\")));\n    }\n}"
        },
        {
          "from": "gen",
          "to": "set",
          "label": "dot, lot",
          "note": "Level 3.",
          "kind": "ok",
          "vars": {
            "level": 3,
            "queue": "[dot,lot]"
          },
          "code": "public class Main {\n    static int ladderLength(String begin, String end, List<String> list) {\n        Set<String> words = new HashSet<>(list);\n        if (!words.contains(end)) return 0;\n        Deque<String> q = new ArrayDeque<>(List.of(begin));\n        for (int steps = 1; !q.isEmpty(); steps++) {\n            for (int i = q.size(); i > 0; i--) {\n                char[] w = q.poll().toCharArray();\n                if (new String(w).equals(end)) return steps;\n                for (int p = 0; p < w.length; p++) {\n                    char orig = w[p];\n                    for (char c = 'a'; c <= 'z'; c++) {\n                        w[p] = c;\n                        String next = new String(w);\n                        if (words.remove(next)) q.add(next);\n                    }\n                    w[p] = orig;\n                }\n            }\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\")));\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\")));\n    }\n}"
        },
        {
          "from": "gen",
          "to": "set",
          "label": "dog, log",
          "note": "Level 4.",
          "kind": "ok",
          "vars": {
            "level": 4,
            "queue": "[dog,log]"
          },
          "code": "public class Main {\n    static int ladderLength(String begin, String end, List<String> list) {\n        Set<String> words = new HashSet<>(list);\n        if (!words.contains(end)) return 0;\n        Deque<String> q = new ArrayDeque<>(List.of(begin));\n        for (int steps = 1; !q.isEmpty(); steps++) {\n            for (int i = q.size(); i > 0; i--) {\n                char[] w = q.poll().toCharArray();\n                if (new String(w).equals(end)) return steps;\n                for (int p = 0; p < w.length; p++) {\n                    char orig = w[p];\n                    for (char c = 'a'; c <= 'z'; c++) {\n                        w[p] = c;\n                        String next = new String(w);\n                        if (words.remove(next)) q.add(next);\n                    }\n                    w[p] = orig;\n                }\n            }\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\")));\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\")));\n    }\n}"
        },
        {
          "from": "gen",
          "to": "ans",
          "label": "cog at level 5",
          "note": "hit, hot, dot, dog, cog.",
          "kind": "ok",
          "vars": {
            "level": 5
          },
          "code": "public class Main {\n    static int ladderLength(String begin, String end, List<String> list) {\n        Set<String> words = new HashSet<>(list);\n        if (!words.contains(end)) return 0;\n        Deque<String> q = new ArrayDeque<>(List.of(begin));\n        for (int steps = 1; !q.isEmpty(); steps++) {\n            for (int i = q.size(); i > 0; i--) {\n                char[] w = q.poll().toCharArray();\n                if (new String(w).equals(end)) return steps;\n                for (int p = 0; p < w.length; p++) {\n                    char orig = w[p];\n                    for (char c = 'a'; c <= 'z'; c++) {\n                        w[p] = c;\n                        String next = new String(w);\n                        if (words.remove(next)) q.add(next);\n                    }\n                    w[p] = orig;\n                }\n            }\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\")));\n        System.out.println(ladderLength(\"hit\", \"cog\", List.of(\"hot\", \"dot\", \"dog\", \"lot\", \"log\")));\n    }\n}"
        }
      ]
    }
  ]
};
