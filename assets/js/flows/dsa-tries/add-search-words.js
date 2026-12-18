FLOWS["dsa-tries/add-search-words"] = {
  "title": "Design Add and Search Words",
  "nodes": [
    {
      "id": "pat",
      "label": "pattern char",
      "sub": "",
      "icon": "🔤",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "one",
      "label": "letter: one child",
      "sub": "",
      "icon": "➡️",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "all",
      "label": "'.': try all children",
      "sub": "",
      "icon": "🔀",
      "x": 150,
      "y": 390,
      "w": 229
    },
    {
      "id": "ans",
      "label": "match?",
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
          "from": "pat",
          "to": "one",
          "label": "\"pad\": p",
          "note": "No child p at the root.",
          "kind": "err",
          "vars": {
            "pattern": "pad",
            "result": "false"
          },
          "code": "public class Main {\n    static class WordDictionary {\n        private final WordDictionary[] next = new WordDictionary[26];\n        private boolean end;\n\n        void addWord(String w) {\n            WordDictionary n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new WordDictionary();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        boolean search(String w) { return dfs(w, 0, this); }\n\n        private static boolean dfs(String w, int i, WordDictionary n) {\n            if (i == w.length()) return n.end;\n            char c = w.charAt(i);\n            if (c == '.') {\n                for (WordDictionary child : n.next)\n                    if (child != null && dfs(w, i + 1, child)) return true;\n                return false;\n            }\n            WordDictionary child = n.next[c - 'a'];\n            return child != null && dfs(w, i + 1, child);\n        }\n    }\n\n    public static void main(String[] args) {\n        WordDictionary d = new WordDictionary();\n        d.addWord(\"bad\"); d.addWord(\"dad\"); d.addWord(\"mad\");\n        System.out.println(d.search(\"pad\") + \" \" + d.search(\"bad\") + \" \" + d.search(\".ad\") + \" \" + d.search(\"b..\"));\n    }\n}"
        },
        {
          "from": "pat",
          "to": "all",
          "label": "\".ad\": '.'",
          "note": "Try b, d, m.",
          "vars": {
            "pattern": ".ad"
          },
          "code": "public class Main {\n    static class WordDictionary {\n        private final WordDictionary[] next = new WordDictionary[26];\n        private boolean end;\n\n        void addWord(String w) {\n            WordDictionary n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new WordDictionary();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        boolean search(String w) { return dfs(w, 0, this); }\n\n        private static boolean dfs(String w, int i, WordDictionary n) {\n            if (i == w.length()) return n.end;\n            char c = w.charAt(i);\n            if (c == '.') {\n                for (WordDictionary child : n.next)\n                    if (child != null && dfs(w, i + 1, child)) return true;\n                return false;\n            }\n            WordDictionary child = n.next[c - 'a'];\n            return child != null && dfs(w, i + 1, child);\n        }\n    }\n\n    public static void main(String[] args) {\n        WordDictionary d = new WordDictionary();\n        d.addWord(\"bad\"); d.addWord(\"dad\"); d.addWord(\"mad\");\n        System.out.println(d.search(\"pad\") + \" \" + d.search(\"bad\") + \" \" + d.search(\".ad\") + \" \" + d.search(\"b..\"));\n    }\n}"
        },
        {
          "from": "all",
          "to": "one",
          "label": "b → a → d",
          "note": "First branch matches and d.end is true.",
          "kind": "ok",
          "vars": {
            "result": "true"
          },
          "code": "public class Main {\n    static class WordDictionary {\n        private final WordDictionary[] next = new WordDictionary[26];\n        private boolean end;\n\n        void addWord(String w) {\n            WordDictionary n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new WordDictionary();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        boolean search(String w) { return dfs(w, 0, this); }\n\n        private static boolean dfs(String w, int i, WordDictionary n) {\n            if (i == w.length()) return n.end;\n            char c = w.charAt(i);\n            if (c == '.') {\n                for (WordDictionary child : n.next)\n                    if (child != null && dfs(w, i + 1, child)) return true;\n                return false;\n            }\n            WordDictionary child = n.next[c - 'a'];\n            return child != null && dfs(w, i + 1, child);\n        }\n    }\n\n    public static void main(String[] args) {\n        WordDictionary d = new WordDictionary();\n        d.addWord(\"bad\"); d.addWord(\"dad\"); d.addWord(\"mad\");\n        System.out.println(d.search(\"pad\") + \" \" + d.search(\"bad\") + \" \" + d.search(\".ad\") + \" \" + d.search(\"b..\"));\n    }\n}"
        },
        {
          "from": "pat",
          "to": "all",
          "label": "\"b..\"",
          "note": "b, then any, then any: bad.",
          "kind": "ok",
          "vars": {
            "pattern": "b..",
            "result": "true"
          },
          "code": "public class Main {\n    static class WordDictionary {\n        private final WordDictionary[] next = new WordDictionary[26];\n        private boolean end;\n\n        void addWord(String w) {\n            WordDictionary n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new WordDictionary();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        boolean search(String w) { return dfs(w, 0, this); }\n\n        private static boolean dfs(String w, int i, WordDictionary n) {\n            if (i == w.length()) return n.end;\n            char c = w.charAt(i);\n            if (c == '.') {\n                for (WordDictionary child : n.next)\n                    if (child != null && dfs(w, i + 1, child)) return true;\n                return false;\n            }\n            WordDictionary child = n.next[c - 'a'];\n            return child != null && dfs(w, i + 1, child);\n        }\n    }\n\n    public static void main(String[] args) {\n        WordDictionary d = new WordDictionary();\n        d.addWord(\"bad\"); d.addWord(\"dad\"); d.addWord(\"mad\");\n        System.out.println(d.search(\"pad\") + \" \" + d.search(\"bad\") + \" \" + d.search(\".ad\") + \" \" + d.search(\"b..\"));\n    }\n}"
        },
        {
          "from": "one",
          "to": "ans",
          "label": "false true true true",
          "note": "Branching only at dots.",
          "kind": "ok",
          "code": "public class Main {\n    static class WordDictionary {\n        private final WordDictionary[] next = new WordDictionary[26];\n        private boolean end;\n\n        void addWord(String w) {\n            WordDictionary n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new WordDictionary();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        boolean search(String w) { return dfs(w, 0, this); }\n\n        private static boolean dfs(String w, int i, WordDictionary n) {\n            if (i == w.length()) return n.end;\n            char c = w.charAt(i);\n            if (c == '.') {\n                for (WordDictionary child : n.next)\n                    if (child != null && dfs(w, i + 1, child)) return true;\n                return false;\n            }\n            WordDictionary child = n.next[c - 'a'];\n            return child != null && dfs(w, i + 1, child);\n        }\n    }\n\n    public static void main(String[] args) {\n        WordDictionary d = new WordDictionary();\n        d.addWord(\"bad\"); d.addWord(\"dad\"); d.addWord(\"mad\");\n        System.out.println(d.search(\"pad\") + \" \" + d.search(\"bad\") + \" \" + d.search(\".ad\") + \" \" + d.search(\"b..\"));\n    }\n}"
        }
      ]
    }
  ]
};
