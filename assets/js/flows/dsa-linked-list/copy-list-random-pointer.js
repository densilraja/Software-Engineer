FLOWS["dsa-linked-list/copy-list-random-pointer"] = {
  "title": "Copy List with Random Pointer",
  "nodes": [
    {
      "id": "old",
      "label": "original nodes",
      "sub": "",
      "icon": "📄",
      "x": 150,
      "y": 130,
      "w": 166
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
      "id": "wire",
      "label": "wire next & random",
      "sub": "",
      "icon": "🔌",
      "x": 150,
      "y": 390,
      "w": 202
    },
    {
      "id": "ans",
      "label": "deep copy",
      "sub": "",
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
          "from": "old",
          "to": "map",
          "label": "create 5 copies",
          "note": "7', 13', 11', 10', 1' with no links yet.",
          "vars": {
            "pass": 1,
            "copies": 5
          },
          "code": "public class Main {\n    static class Node {\n        int val; Node next, random;\n        Node(int v) { val = v; }\n    }\n\n    static Node copyRandomList(Node head) {\n        Map<Node, Node> map = new HashMap<>();\n        for (Node n = head; n != null; n = n.next) map.put(n, new Node(n.val));\n        for (Node n = head; n != null; n = n.next) {\n            map.get(n).next = map.get(n.next);\n            map.get(n).random = map.get(n.random);\n        }\n        return map.get(head);\n    }\n\n    public static void main(String[] args) {\n        int[] vals = {7, 13, 11, 10, 1};\n        Integer[] rnd = {null, 0, 4, 2, 0};\n        Node[] nodes = new Node[vals.length];\n        for (int i = 0; i < vals.length; i++) nodes[i] = new Node(vals[i]);\n        for (int i = 0; i < vals.length; i++) {\n            if (i + 1 < vals.length) nodes[i].next = nodes[i + 1];\n            if (rnd[i] != null) nodes[i].random = nodes[rnd[i]];\n        }\n        Node copy = copyRandomList(nodes[0]);\n        StringBuilder sb = new StringBuilder();\n        boolean shared = false;\n        for (Node c = copy, o = nodes[0]; c != null; c = c.next, o = o.next) {\n            sb.append(\"[\").append(c.val).append(\",\").append(c.random == null ? \"null\" : c.random.val).append(\"]\");\n            shared |= c == o;\n        }\n        System.out.println(sb + \" sharesNodes=\" + shared);\n    }\n}"
        },
        {
          "from": "map",
          "to": "wire",
          "label": "13'.random = map(7)",
          "note": "13's random is node 7, so the copy points to 7'.",
          "kind": "ok",
          "vars": {
            "pass": 2,
            "node": 13
          },
          "code": "public class Main {\n    static class Node {\n        int val; Node next, random;\n        Node(int v) { val = v; }\n    }\n\n    static Node copyRandomList(Node head) {\n        Map<Node, Node> map = new HashMap<>();\n        for (Node n = head; n != null; n = n.next) map.put(n, new Node(n.val));\n        for (Node n = head; n != null; n = n.next) {\n            map.get(n).next = map.get(n.next);\n            map.get(n).random = map.get(n.random);\n        }\n        return map.get(head);\n    }\n\n    public static void main(String[] args) {\n        int[] vals = {7, 13, 11, 10, 1};\n        Integer[] rnd = {null, 0, 4, 2, 0};\n        Node[] nodes = new Node[vals.length];\n        for (int i = 0; i < vals.length; i++) nodes[i] = new Node(vals[i]);\n        for (int i = 0; i < vals.length; i++) {\n            if (i + 1 < vals.length) nodes[i].next = nodes[i + 1];\n            if (rnd[i] != null) nodes[i].random = nodes[rnd[i]];\n        }\n        Node copy = copyRandomList(nodes[0]);\n        StringBuilder sb = new StringBuilder();\n        boolean shared = false;\n        for (Node c = copy, o = nodes[0]; c != null; c = c.next, o = o.next) {\n            sb.append(\"[\").append(c.val).append(\",\").append(c.random == null ? \"null\" : c.random.val).append(\"]\");\n            shared |= c == o;\n        }\n        System.out.println(sb + \" sharesNodes=\" + shared);\n    }\n}"
        },
        {
          "from": "map",
          "to": "wire",
          "label": "11'.random = map(1)",
          "note": "Forward random works because 1' already exists.",
          "kind": "ok",
          "vars": {
            "node": 11
          },
          "code": "public class Main {\n    static class Node {\n        int val; Node next, random;\n        Node(int v) { val = v; }\n    }\n\n    static Node copyRandomList(Node head) {\n        Map<Node, Node> map = new HashMap<>();\n        for (Node n = head; n != null; n = n.next) map.put(n, new Node(n.val));\n        for (Node n = head; n != null; n = n.next) {\n            map.get(n).next = map.get(n.next);\n            map.get(n).random = map.get(n.random);\n        }\n        return map.get(head);\n    }\n\n    public static void main(String[] args) {\n        int[] vals = {7, 13, 11, 10, 1};\n        Integer[] rnd = {null, 0, 4, 2, 0};\n        Node[] nodes = new Node[vals.length];\n        for (int i = 0; i < vals.length; i++) nodes[i] = new Node(vals[i]);\n        for (int i = 0; i < vals.length; i++) {\n            if (i + 1 < vals.length) nodes[i].next = nodes[i + 1];\n            if (rnd[i] != null) nodes[i].random = nodes[rnd[i]];\n        }\n        Node copy = copyRandomList(nodes[0]);\n        StringBuilder sb = new StringBuilder();\n        boolean shared = false;\n        for (Node c = copy, o = nodes[0]; c != null; c = c.next, o = o.next) {\n            sb.append(\"[\").append(c.val).append(\",\").append(c.random == null ? \"null\" : c.random.val).append(\"]\");\n            shared |= c == o;\n        }\n        System.out.println(sb + \" sharesNodes=\" + shared);\n    }\n}"
        },
        {
          "from": "wire",
          "to": "ans",
          "label": "no shared nodes",
          "note": "Every pointer goes to a copy.",
          "kind": "ok",
          "code": "public class Main {\n    static class Node {\n        int val; Node next, random;\n        Node(int v) { val = v; }\n    }\n\n    static Node copyRandomList(Node head) {\n        Map<Node, Node> map = new HashMap<>();\n        for (Node n = head; n != null; n = n.next) map.put(n, new Node(n.val));\n        for (Node n = head; n != null; n = n.next) {\n            map.get(n).next = map.get(n.next);\n            map.get(n).random = map.get(n.random);\n        }\n        return map.get(head);\n    }\n\n    public static void main(String[] args) {\n        int[] vals = {7, 13, 11, 10, 1};\n        Integer[] rnd = {null, 0, 4, 2, 0};\n        Node[] nodes = new Node[vals.length];\n        for (int i = 0; i < vals.length; i++) nodes[i] = new Node(vals[i]);\n        for (int i = 0; i < vals.length; i++) {\n            if (i + 1 < vals.length) nodes[i].next = nodes[i + 1];\n            if (rnd[i] != null) nodes[i].random = nodes[rnd[i]];\n        }\n        Node copy = copyRandomList(nodes[0]);\n        StringBuilder sb = new StringBuilder();\n        boolean shared = false;\n        for (Node c = copy, o = nodes[0]; c != null; c = c.next, o = o.next) {\n            sb.append(\"[\").append(c.val).append(\",\").append(c.random == null ? \"null\" : c.random.val).append(\"]\");\n            shared |= c == o;\n        }\n        System.out.println(sb + \" sharesNodes=\" + shared);\n    }\n}"
        }
      ]
    }
  ]
};
