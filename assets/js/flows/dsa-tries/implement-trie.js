FLOWS["dsa-tries/implement-trie"] = {
  "title": "Implement Trie (Prefix Tree)",
  "nodes": [
    {
      "id": "op",
      "label": "operation",
      "sub": "",
      "icon": "🕹️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "walk",
      "label": "walk chars",
      "sub": "",
      "icon": "🚶",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "node",
      "label": "final node",
      "sub": "",
      "icon": "🔤",
      "x": 150,
      "y": 390,
      "w": 140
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
          "from": "op",
          "to": "walk",
          "label": "insert apple",
          "note": "Five new nodes; e.end = true.",
          "vars": {
            "nodes": 5
          },
          "code": "public class Main {\n    static class Trie {\n        private final Trie[] next = new Trie[26];\n        private boolean end;\n\n        void insert(String w) {\n            Trie n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Trie();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        private Trie walk(String s) {\n            Trie n = this;\n            for (char c : s.toCharArray()) { n = n.next[c - 'a']; if (n == null) return null; }\n            return n;\n        }\n        boolean search(String w)     { Trie n = walk(w); return n != null && n.end; }\n        boolean startsWith(String p) { return walk(p) != null; }\n    }\n\n    public static void main(String[] args) {\n        Trie t = new Trie();\n        t.insert(\"apple\");\n        System.out.println(t.search(\"apple\") + \" \" + t.search(\"app\") + \" \" + t.startsWith(\"app\"));\n        t.insert(\"app\");\n        System.out.println(t.search(\"app\"));\n    }\n}"
        },
        {
          "from": "walk",
          "to": "node",
          "label": "search app",
          "note": "Path exists, but p.end is false.",
          "kind": "err",
          "vars": {
            "result": "false"
          },
          "code": "public class Main {\n    static class Trie {\n        private final Trie[] next = new Trie[26];\n        private boolean end;\n\n        void insert(String w) {\n            Trie n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Trie();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        private Trie walk(String s) {\n            Trie n = this;\n            for (char c : s.toCharArray()) { n = n.next[c - 'a']; if (n == null) return null; }\n            return n;\n        }\n        boolean search(String w)     { Trie n = walk(w); return n != null && n.end; }\n        boolean startsWith(String p) { return walk(p) != null; }\n    }\n\n    public static void main(String[] args) {\n        Trie t = new Trie();\n        t.insert(\"apple\");\n        System.out.println(t.search(\"apple\") + \" \" + t.search(\"app\") + \" \" + t.startsWith(\"app\"));\n        t.insert(\"app\");\n        System.out.println(t.search(\"app\"));\n    }\n}"
        },
        {
          "from": "walk",
          "to": "node",
          "label": "startsWith app",
          "note": "Path exists: true.",
          "kind": "ok",
          "vars": {
            "result": "true"
          },
          "code": "public class Main {\n    static class Trie {\n        private final Trie[] next = new Trie[26];\n        private boolean end;\n\n        void insert(String w) {\n            Trie n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Trie();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        private Trie walk(String s) {\n            Trie n = this;\n            for (char c : s.toCharArray()) { n = n.next[c - 'a']; if (n == null) return null; }\n            return n;\n        }\n        boolean search(String w)     { Trie n = walk(w); return n != null && n.end; }\n        boolean startsWith(String p) { return walk(p) != null; }\n    }\n\n    public static void main(String[] args) {\n        Trie t = new Trie();\n        t.insert(\"apple\");\n        System.out.println(t.search(\"apple\") + \" \" + t.search(\"app\") + \" \" + t.startsWith(\"app\"));\n        t.insert(\"app\");\n        System.out.println(t.search(\"app\"));\n    }\n}"
        },
        {
          "from": "op",
          "to": "node",
          "label": "insert app",
          "note": "No new nodes; just set p.end = true.",
          "kind": "ok",
          "vars": {
            "nodes": 5
          },
          "code": "public class Main {\n    static class Trie {\n        private final Trie[] next = new Trie[26];\n        private boolean end;\n\n        void insert(String w) {\n            Trie n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Trie();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        private Trie walk(String s) {\n            Trie n = this;\n            for (char c : s.toCharArray()) { n = n.next[c - 'a']; if (n == null) return null; }\n            return n;\n        }\n        boolean search(String w)     { Trie n = walk(w); return n != null && n.end; }\n        boolean startsWith(String p) { return walk(p) != null; }\n    }\n\n    public static void main(String[] args) {\n        Trie t = new Trie();\n        t.insert(\"apple\");\n        System.out.println(t.search(\"apple\") + \" \" + t.search(\"app\") + \" \" + t.startsWith(\"app\"));\n        t.insert(\"app\");\n        System.out.println(t.search(\"app\"));\n    }\n}"
        },
        {
          "from": "node",
          "to": "ans",
          "label": "search app → true",
          "note": "Now it's a word.",
          "kind": "ok",
          "code": "public class Main {\n    static class Trie {\n        private final Trie[] next = new Trie[26];\n        private boolean end;\n\n        void insert(String w) {\n            Trie n = this;\n            for (char c : w.toCharArray()) {\n                if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Trie();\n                n = n.next[c - 'a'];\n            }\n            n.end = true;\n        }\n        private Trie walk(String s) {\n            Trie n = this;\n            for (char c : s.toCharArray()) { n = n.next[c - 'a']; if (n == null) return null; }\n            return n;\n        }\n        boolean search(String w)     { Trie n = walk(w); return n != null && n.end; }\n        boolean startsWith(String p) { return walk(p) != null; }\n    }\n\n    public static void main(String[] args) {\n        Trie t = new Trie();\n        t.insert(\"apple\");\n        System.out.println(t.search(\"apple\") + \" \" + t.search(\"app\") + \" \" + t.startsWith(\"app\"));\n        t.insert(\"app\");\n        System.out.println(t.search(\"app\"));\n    }\n}"
        }
      ]
    }
  ]
};
