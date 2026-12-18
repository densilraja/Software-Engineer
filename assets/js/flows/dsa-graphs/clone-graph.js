FLOWS["dsa-graphs/clone-graph"] = {
  "title": "Clone Graph",
  "nodes": [
    {
      "id": "orig",
      "label": "original node",
      "sub": "",
      "icon": "📄",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "map",
      "label": "old → copy map",
      "sub": "",
      "icon": "🗂️",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "nb",
      "label": "clone neighbours",
      "sub": "",
      "icon": "🔗",
      "x": 150,
      "y": 390,
      "w": 184
    },
    {
      "id": "ans",
      "label": "copied graph",
      "sub": "",
      "icon": "✅",
      "x": 850,
      "y": 390,
      "w": 148
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "orig",
          "to": "map",
          "label": "copy 1",
          "note": "Store 1' before neighbours.",
          "vars": {
            "copies": 1
          },
          "code": "public class Main {\n    static class Node {\n        int val; List<Node> nb = new ArrayList<>();\n        Node(int v) { val = v; }\n    }\n\n    static Node clone(Node n, Map<Node, Node> map) {\n        if (n == null) return null;\n        if (map.containsKey(n)) return map.get(n);\n        Node copy = new Node(n.val);\n        map.put(n, copy);                       // before neighbours: stops cycles\n        for (Node x : n.nb) copy.nb.add(clone(x, map));\n        return copy;\n    }\n\n    public static void main(String[] args) {\n        Node[] g = new Node[5];\n        for (int i = 1; i <= 4; i++) g[i] = new Node(i);\n        int[][] adj = {{}, {2, 4}, {1, 3}, {2, 4}, {1, 3}};\n        for (int i = 1; i <= 4; i++) for (int j : adj[i]) g[i].nb.add(g[j]);\n        Map<Node, Node> map = new HashMap<>();\n        Node c = clone(g[1], map);\n        List<String> out = new ArrayList<>();\n        for (int i = 1; i <= 4; i++) {\n            Node copy = map.get(g[i]);\n            out.add(copy.val + \":\" + copy.nb.stream().map(x -> x.val).toList() + (copy == g[i] ? \"(same!)\" : \"\"));\n        }\n        System.out.println(out + \" copies=\" + map.size() + \" start=\" + c.val);\n    }\n}"
        },
        {
          "from": "map",
          "to": "nb",
          "label": "1 → 2: copy 2",
          "note": "Recurse into 2.",
          "vars": {
            "copies": 2
          },
          "code": "public class Main {\n    static class Node {\n        int val; List<Node> nb = new ArrayList<>();\n        Node(int v) { val = v; }\n    }\n\n    static Node clone(Node n, Map<Node, Node> map) {\n        if (n == null) return null;\n        if (map.containsKey(n)) return map.get(n);\n        Node copy = new Node(n.val);\n        map.put(n, copy);                       // before neighbours: stops cycles\n        for (Node x : n.nb) copy.nb.add(clone(x, map));\n        return copy;\n    }\n\n    public static void main(String[] args) {\n        Node[] g = new Node[5];\n        for (int i = 1; i <= 4; i++) g[i] = new Node(i);\n        int[][] adj = {{}, {2, 4}, {1, 3}, {2, 4}, {1, 3}};\n        for (int i = 1; i <= 4; i++) for (int j : adj[i]) g[i].nb.add(g[j]);\n        Map<Node, Node> map = new HashMap<>();\n        Node c = clone(g[1], map);\n        List<String> out = new ArrayList<>();\n        for (int i = 1; i <= 4; i++) {\n            Node copy = map.get(g[i]);\n            out.add(copy.val + \":\" + copy.nb.stream().map(x -> x.val).toList() + (copy == g[i] ? \"(same!)\" : \"\"));\n        }\n        System.out.println(out + \" copies=\" + map.size() + \" start=\" + c.val);\n    }\n}"
        },
        {
          "from": "nb",
          "to": "map",
          "label": "2 → 1 already copied",
          "note": "Return 1' from the map: the cycle stops.",
          "kind": "warn",
          "code": "public class Main {\n    static class Node {\n        int val; List<Node> nb = new ArrayList<>();\n        Node(int v) { val = v; }\n    }\n\n    static Node clone(Node n, Map<Node, Node> map) {\n        if (n == null) return null;\n        if (map.containsKey(n)) return map.get(n);\n        Node copy = new Node(n.val);\n        map.put(n, copy);                       // before neighbours: stops cycles\n        for (Node x : n.nb) copy.nb.add(clone(x, map));\n        return copy;\n    }\n\n    public static void main(String[] args) {\n        Node[] g = new Node[5];\n        for (int i = 1; i <= 4; i++) g[i] = new Node(i);\n        int[][] adj = {{}, {2, 4}, {1, 3}, {2, 4}, {1, 3}};\n        for (int i = 1; i <= 4; i++) for (int j : adj[i]) g[i].nb.add(g[j]);\n        Map<Node, Node> map = new HashMap<>();\n        Node c = clone(g[1], map);\n        List<String> out = new ArrayList<>();\n        for (int i = 1; i <= 4; i++) {\n            Node copy = map.get(g[i]);\n            out.add(copy.val + \":\" + copy.nb.stream().map(x -> x.val).toList() + (copy == g[i] ? \"(same!)\" : \"\"));\n        }\n        System.out.println(out + \" copies=\" + map.size() + \" start=\" + c.val);\n    }\n}"
        },
        {
          "from": "nb",
          "to": "map",
          "label": "2 → 3, 3 → 4",
          "note": "4 → 1 and 4 → 3 found in the map.",
          "kind": "ok",
          "vars": {
            "copies": 4
          },
          "code": "public class Main {\n    static class Node {\n        int val; List<Node> nb = new ArrayList<>();\n        Node(int v) { val = v; }\n    }\n\n    static Node clone(Node n, Map<Node, Node> map) {\n        if (n == null) return null;\n        if (map.containsKey(n)) return map.get(n);\n        Node copy = new Node(n.val);\n        map.put(n, copy);                       // before neighbours: stops cycles\n        for (Node x : n.nb) copy.nb.add(clone(x, map));\n        return copy;\n    }\n\n    public static void main(String[] args) {\n        Node[] g = new Node[5];\n        for (int i = 1; i <= 4; i++) g[i] = new Node(i);\n        int[][] adj = {{}, {2, 4}, {1, 3}, {2, 4}, {1, 3}};\n        for (int i = 1; i <= 4; i++) for (int j : adj[i]) g[i].nb.add(g[j]);\n        Map<Node, Node> map = new HashMap<>();\n        Node c = clone(g[1], map);\n        List<String> out = new ArrayList<>();\n        for (int i = 1; i <= 4; i++) {\n            Node copy = map.get(g[i]);\n            out.add(copy.val + \":\" + copy.nb.stream().map(x -> x.val).toList() + (copy == g[i] ? \"(same!)\" : \"\"));\n        }\n        System.out.println(out + \" copies=\" + map.size() + \" start=\" + c.val);\n    }\n}"
        },
        {
          "from": "map",
          "to": "ans",
          "label": "4 new nodes",
          "note": "Same edges, no shared nodes.",
          "kind": "ok",
          "code": "public class Main {\n    static class Node {\n        int val; List<Node> nb = new ArrayList<>();\n        Node(int v) { val = v; }\n    }\n\n    static Node clone(Node n, Map<Node, Node> map) {\n        if (n == null) return null;\n        if (map.containsKey(n)) return map.get(n);\n        Node copy = new Node(n.val);\n        map.put(n, copy);                       // before neighbours: stops cycles\n        for (Node x : n.nb) copy.nb.add(clone(x, map));\n        return copy;\n    }\n\n    public static void main(String[] args) {\n        Node[] g = new Node[5];\n        for (int i = 1; i <= 4; i++) g[i] = new Node(i);\n        int[][] adj = {{}, {2, 4}, {1, 3}, {2, 4}, {1, 3}};\n        for (int i = 1; i <= 4; i++) for (int j : adj[i]) g[i].nb.add(g[j]);\n        Map<Node, Node> map = new HashMap<>();\n        Node c = clone(g[1], map);\n        List<String> out = new ArrayList<>();\n        for (int i = 1; i <= 4; i++) {\n            Node copy = map.get(g[i]);\n            out.add(copy.val + \":\" + copy.nb.stream().map(x -> x.val).toList() + (copy == g[i] ? \"(same!)\" : \"\"));\n        }\n        System.out.println(out + \" copies=\" + map.size() + \" start=\" + c.val);\n    }\n}"
        }
      ]
    }
  ]
};
