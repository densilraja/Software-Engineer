FLOWS["dsa-advanced-graphs/alien-dictionary"] = {
  "title": "Alien Dictionary",
  "nodes": [
    {
      "id": "pair",
      "label": "adjacent words",
      "sub": "",
      "icon": "📖",
      "x": 150,
      "y": 130,
      "w": 166
    },
    {
      "id": "edge",
      "label": "first difference",
      "sub": "a → b",
      "icon": "➡️",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "topo",
      "label": "topological sort",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 390,
      "w": 184
    },
    {
      "id": "ans",
      "label": "alphabet",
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
          "from": "pair",
          "to": "edge",
          "label": "wrt / wrf",
          "note": "t → f.",
          "vars": {
            "edges": "t→f"
          },
          "code": "public class Main {\n    static String alienOrder(String[] words) {\n        Map<Character, Set<Character>> adj = new TreeMap<>();\n        Map<Character, Integer> indeg = new TreeMap<>();\n        for (String w : words) for (char c : w.toCharArray()) { adj.putIfAbsent(c, new TreeSet<>()); indeg.putIfAbsent(c, 0); }\n        for (int i = 0; i + 1 < words.length; i++) {\n            String a = words[i], b = words[i + 1];\n            if (a.length() > b.length() && a.startsWith(b)) return \"\";\n            for (int j = 0; j < Math.min(a.length(), b.length()); j++) {\n                char x = a.charAt(j), y = b.charAt(j);\n                if (x != y) {\n                    if (adj.get(x).add(y)) indeg.merge(y, 1, Integer::sum);\n                    break;\n                }\n            }\n        }\n        Deque<Character> q = new ArrayDeque<>();\n        for (var e : indeg.entrySet()) if (e.getValue() == 0) q.add(e.getKey());\n        StringBuilder sb = new StringBuilder();\n        while (!q.isEmpty()) {\n            char c = q.poll();\n            sb.append(c);\n            for (char nx : adj.get(c)) if (indeg.merge(nx, -1, Integer::sum) == 0) q.add(nx);\n        }\n        return sb.length() == indeg.size() ? sb.toString() : \"\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(alienOrder(new String[]{\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"}));\n        System.out.println(\"[\" + alienOrder(new String[]{\"z\", \"x\", \"z\"}) + \"] [\" + alienOrder(new String[]{\"abc\", \"ab\"}) + \"]\");\n    }\n}"
        },
        {
          "from": "pair",
          "to": "edge",
          "label": "wrf / er",
          "note": "w → e.",
          "vars": {
            "edges": "t→f, w→e"
          },
          "code": "public class Main {\n    static String alienOrder(String[] words) {\n        Map<Character, Set<Character>> adj = new TreeMap<>();\n        Map<Character, Integer> indeg = new TreeMap<>();\n        for (String w : words) for (char c : w.toCharArray()) { adj.putIfAbsent(c, new TreeSet<>()); indeg.putIfAbsent(c, 0); }\n        for (int i = 0; i + 1 < words.length; i++) {\n            String a = words[i], b = words[i + 1];\n            if (a.length() > b.length() && a.startsWith(b)) return \"\";\n            for (int j = 0; j < Math.min(a.length(), b.length()); j++) {\n                char x = a.charAt(j), y = b.charAt(j);\n                if (x != y) {\n                    if (adj.get(x).add(y)) indeg.merge(y, 1, Integer::sum);\n                    break;\n                }\n            }\n        }\n        Deque<Character> q = new ArrayDeque<>();\n        for (var e : indeg.entrySet()) if (e.getValue() == 0) q.add(e.getKey());\n        StringBuilder sb = new StringBuilder();\n        while (!q.isEmpty()) {\n            char c = q.poll();\n            sb.append(c);\n            for (char nx : adj.get(c)) if (indeg.merge(nx, -1, Integer::sum) == 0) q.add(nx);\n        }\n        return sb.length() == indeg.size() ? sb.toString() : \"\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(alienOrder(new String[]{\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"}));\n        System.out.println(\"[\" + alienOrder(new String[]{\"z\", \"x\", \"z\"}) + \"] [\" + alienOrder(new String[]{\"abc\", \"ab\"}) + \"]\");\n    }\n}"
        },
        {
          "from": "pair",
          "to": "edge",
          "label": "er / ett, ett / rftt",
          "note": "r → t and e → r.",
          "kind": "ok",
          "vars": {
            "edges": "t→f, w→e, r→t, e→r"
          },
          "code": "public class Main {\n    static String alienOrder(String[] words) {\n        Map<Character, Set<Character>> adj = new TreeMap<>();\n        Map<Character, Integer> indeg = new TreeMap<>();\n        for (String w : words) for (char c : w.toCharArray()) { adj.putIfAbsent(c, new TreeSet<>()); indeg.putIfAbsent(c, 0); }\n        for (int i = 0; i + 1 < words.length; i++) {\n            String a = words[i], b = words[i + 1];\n            if (a.length() > b.length() && a.startsWith(b)) return \"\";\n            for (int j = 0; j < Math.min(a.length(), b.length()); j++) {\n                char x = a.charAt(j), y = b.charAt(j);\n                if (x != y) {\n                    if (adj.get(x).add(y)) indeg.merge(y, 1, Integer::sum);\n                    break;\n                }\n            }\n        }\n        Deque<Character> q = new ArrayDeque<>();\n        for (var e : indeg.entrySet()) if (e.getValue() == 0) q.add(e.getKey());\n        StringBuilder sb = new StringBuilder();\n        while (!q.isEmpty()) {\n            char c = q.poll();\n            sb.append(c);\n            for (char nx : adj.get(c)) if (indeg.merge(nx, -1, Integer::sum) == 0) q.add(nx);\n        }\n        return sb.length() == indeg.size() ? sb.toString() : \"\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(alienOrder(new String[]{\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"}));\n        System.out.println(\"[\" + alienOrder(new String[]{\"z\", \"x\", \"z\"}) + \"] [\" + alienOrder(new String[]{\"abc\", \"ab\"}) + \"]\");\n    }\n}"
        },
        {
          "from": "edge",
          "to": "topo",
          "label": "start with w",
          "note": "Only w has in-degree 0.",
          "vars": {
            "order": "w"
          },
          "code": "public class Main {\n    static String alienOrder(String[] words) {\n        Map<Character, Set<Character>> adj = new TreeMap<>();\n        Map<Character, Integer> indeg = new TreeMap<>();\n        for (String w : words) for (char c : w.toCharArray()) { adj.putIfAbsent(c, new TreeSet<>()); indeg.putIfAbsent(c, 0); }\n        for (int i = 0; i + 1 < words.length; i++) {\n            String a = words[i], b = words[i + 1];\n            if (a.length() > b.length() && a.startsWith(b)) return \"\";\n            for (int j = 0; j < Math.min(a.length(), b.length()); j++) {\n                char x = a.charAt(j), y = b.charAt(j);\n                if (x != y) {\n                    if (adj.get(x).add(y)) indeg.merge(y, 1, Integer::sum);\n                    break;\n                }\n            }\n        }\n        Deque<Character> q = new ArrayDeque<>();\n        for (var e : indeg.entrySet()) if (e.getValue() == 0) q.add(e.getKey());\n        StringBuilder sb = new StringBuilder();\n        while (!q.isEmpty()) {\n            char c = q.poll();\n            sb.append(c);\n            for (char nx : adj.get(c)) if (indeg.merge(nx, -1, Integer::sum) == 0) q.add(nx);\n        }\n        return sb.length() == indeg.size() ? sb.toString() : \"\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(alienOrder(new String[]{\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"}));\n        System.out.println(\"[\" + alienOrder(new String[]{\"z\", \"x\", \"z\"}) + \"] [\" + alienOrder(new String[]{\"abc\", \"ab\"}) + \"]\");\n    }\n}"
        },
        {
          "from": "topo",
          "to": "ans",
          "label": "w e r t f",
          "note": "Each letter frees the next.",
          "kind": "ok",
          "vars": {
            "order": "wertf"
          },
          "code": "public class Main {\n    static String alienOrder(String[] words) {\n        Map<Character, Set<Character>> adj = new TreeMap<>();\n        Map<Character, Integer> indeg = new TreeMap<>();\n        for (String w : words) for (char c : w.toCharArray()) { adj.putIfAbsent(c, new TreeSet<>()); indeg.putIfAbsent(c, 0); }\n        for (int i = 0; i + 1 < words.length; i++) {\n            String a = words[i], b = words[i + 1];\n            if (a.length() > b.length() && a.startsWith(b)) return \"\";\n            for (int j = 0; j < Math.min(a.length(), b.length()); j++) {\n                char x = a.charAt(j), y = b.charAt(j);\n                if (x != y) {\n                    if (adj.get(x).add(y)) indeg.merge(y, 1, Integer::sum);\n                    break;\n                }\n            }\n        }\n        Deque<Character> q = new ArrayDeque<>();\n        for (var e : indeg.entrySet()) if (e.getValue() == 0) q.add(e.getKey());\n        StringBuilder sb = new StringBuilder();\n        while (!q.isEmpty()) {\n            char c = q.poll();\n            sb.append(c);\n            for (char nx : adj.get(c)) if (indeg.merge(nx, -1, Integer::sum) == 0) q.add(nx);\n        }\n        return sb.length() == indeg.size() ? sb.toString() : \"\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(alienOrder(new String[]{\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"}));\n        System.out.println(\"[\" + alienOrder(new String[]{\"z\", \"x\", \"z\"}) + \"] [\" + alienOrder(new String[]{\"abc\", \"ab\"}) + \"]\");\n    }\n}"
        }
      ]
    }
  ]
};
