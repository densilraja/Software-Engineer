FLOWS["dsa-tries"] = {
  "title": "Inserting car, card, cat into a trie",
  "nodes": [
    {
      "id": "root",
      "label": "root",
      "sub": "",
      "icon": "🌱",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "c",
      "label": "c",
      "sub": "",
      "icon": "🔤",
      "x": 500,
      "y": 130,
      "w": 140
    },
    {
      "id": "a",
      "label": "a",
      "sub": "shared prefix",
      "icon": "🔤",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "r",
      "label": "r (end)",
      "sub": "car",
      "icon": "✅",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "t",
      "label": "t (end)",
      "sub": "cat",
      "icon": "✅",
      "x": 500,
      "y": 390,
      "w": 140
    },
    {
      "id": "d",
      "label": "d (end)",
      "sub": "card",
      "icon": "✅",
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
          "from": "root",
          "to": "c",
          "label": "insert car",
          "note": "Create c, a, r and mark r as an end.",
          "vars": {
            "words": 1
          },
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; boolean end; }\n    static Node root = new Node();\n\n    static void insert(String w) {\n        Node n = root;\n        for (char c : w.toCharArray()) {\n            if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n            n = n.next[c - 'a'];\n        }\n        n.end = true;\n    }\n\n    static List<String> withPrefix(String p) {\n        Node n = root;\n        for (char c : p.toCharArray()) { n = n.next[c - 'a']; if (n == null) return List.of(); }\n        List<String> out = new ArrayList<>();\n        collect(n, new StringBuilder(p), out);\n        return out;\n    }\n\n    static void collect(Node n, StringBuilder sb, List<String> out) {\n        if (n.end) out.add(sb.toString());\n        for (int i = 0; i < 26; i++) if (n.next[i] != null) {\n            sb.append((char) ('a' + i)); collect(n.next[i], sb, out); sb.setLength(sb.length() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        for (String w : new String[]{\"car\", \"card\", \"care\", \"cat\", \"dog\"}) insert(w);\n        System.out.println(withPrefix(\"car\"));\n        System.out.println(withPrefix(\"ca\"));\n        System.out.println(withPrefix(\"x\"));\n    }\n}"
        },
        {
          "from": "a",
          "to": "r",
          "label": "r.end = true",
          "note": "\"car\" is a word.",
          "kind": "ok",
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; boolean end; }\n    static Node root = new Node();\n\n    static void insert(String w) {\n        Node n = root;\n        for (char c : w.toCharArray()) {\n            if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n            n = n.next[c - 'a'];\n        }\n        n.end = true;\n    }\n\n    static List<String> withPrefix(String p) {\n        Node n = root;\n        for (char c : p.toCharArray()) { n = n.next[c - 'a']; if (n == null) return List.of(); }\n        List<String> out = new ArrayList<>();\n        collect(n, new StringBuilder(p), out);\n        return out;\n    }\n\n    static void collect(Node n, StringBuilder sb, List<String> out) {\n        if (n.end) out.add(sb.toString());\n        for (int i = 0; i < 26; i++) if (n.next[i] != null) {\n            sb.append((char) ('a' + i)); collect(n.next[i], sb, out); sb.setLength(sb.length() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        for (String w : new String[]{\"car\", \"card\", \"care\", \"cat\", \"dog\"}) insert(w);\n        System.out.println(withPrefix(\"car\"));\n        System.out.println(withPrefix(\"ca\"));\n        System.out.println(withPrefix(\"x\"));\n    }\n}"
        },
        {
          "from": "r",
          "to": "d",
          "label": "insert card",
          "note": "Reuse c, a, r; add d.",
          "kind": "ok",
          "vars": {
            "words": 2
          },
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; boolean end; }\n    static Node root = new Node();\n\n    static void insert(String w) {\n        Node n = root;\n        for (char c : w.toCharArray()) {\n            if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n            n = n.next[c - 'a'];\n        }\n        n.end = true;\n    }\n\n    static List<String> withPrefix(String p) {\n        Node n = root;\n        for (char c : p.toCharArray()) { n = n.next[c - 'a']; if (n == null) return List.of(); }\n        List<String> out = new ArrayList<>();\n        collect(n, new StringBuilder(p), out);\n        return out;\n    }\n\n    static void collect(Node n, StringBuilder sb, List<String> out) {\n        if (n.end) out.add(sb.toString());\n        for (int i = 0; i < 26; i++) if (n.next[i] != null) {\n            sb.append((char) ('a' + i)); collect(n.next[i], sb, out); sb.setLength(sb.length() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        for (String w : new String[]{\"car\", \"card\", \"care\", \"cat\", \"dog\"}) insert(w);\n        System.out.println(withPrefix(\"car\"));\n        System.out.println(withPrefix(\"ca\"));\n        System.out.println(withPrefix(\"x\"));\n    }\n}"
        },
        {
          "from": "a",
          "to": "t",
          "label": "insert cat",
          "note": "Reuse c, a; branch to t.",
          "kind": "ok",
          "vars": {
            "words": 3
          },
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; boolean end; }\n    static Node root = new Node();\n\n    static void insert(String w) {\n        Node n = root;\n        for (char c : w.toCharArray()) {\n            if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n            n = n.next[c - 'a'];\n        }\n        n.end = true;\n    }\n\n    static List<String> withPrefix(String p) {\n        Node n = root;\n        for (char c : p.toCharArray()) { n = n.next[c - 'a']; if (n == null) return List.of(); }\n        List<String> out = new ArrayList<>();\n        collect(n, new StringBuilder(p), out);\n        return out;\n    }\n\n    static void collect(Node n, StringBuilder sb, List<String> out) {\n        if (n.end) out.add(sb.toString());\n        for (int i = 0; i < 26; i++) if (n.next[i] != null) {\n            sb.append((char) ('a' + i)); collect(n.next[i], sb, out); sb.setLength(sb.length() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        for (String w : new String[]{\"car\", \"card\", \"care\", \"cat\", \"dog\"}) insert(w);\n        System.out.println(withPrefix(\"car\"));\n        System.out.println(withPrefix(\"ca\"));\n        System.out.println(withPrefix(\"x\"));\n    }\n}"
        },
        {
          "from": "root",
          "to": "a",
          "label": "startsWith(\"ca\")",
          "note": "Two steps, then everything below is a match.",
          "kind": "ok",
          "code": "public class Main {\n    static class Node { Node[] next = new Node[26]; boolean end; }\n    static Node root = new Node();\n\n    static void insert(String w) {\n        Node n = root;\n        for (char c : w.toCharArray()) {\n            if (n.next[c - 'a'] == null) n.next[c - 'a'] = new Node();\n            n = n.next[c - 'a'];\n        }\n        n.end = true;\n    }\n\n    static List<String> withPrefix(String p) {\n        Node n = root;\n        for (char c : p.toCharArray()) { n = n.next[c - 'a']; if (n == null) return List.of(); }\n        List<String> out = new ArrayList<>();\n        collect(n, new StringBuilder(p), out);\n        return out;\n    }\n\n    static void collect(Node n, StringBuilder sb, List<String> out) {\n        if (n.end) out.add(sb.toString());\n        for (int i = 0; i < 26; i++) if (n.next[i] != null) {\n            sb.append((char) ('a' + i)); collect(n.next[i], sb, out); sb.setLength(sb.length() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        for (String w : new String[]{\"car\", \"card\", \"care\", \"cat\", \"dog\"}) insert(w);\n        System.out.println(withPrefix(\"car\"));\n        System.out.println(withPrefix(\"ca\"));\n        System.out.println(withPrefix(\"x\"));\n    }\n}"
        }
      ]
    }
  ]
};
