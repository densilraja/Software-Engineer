FLOWS["dsa-linked-list/lru-cache"] = {
  "title": "LRU Cache",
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
      "id": "map",
      "label": "HashMap key → node",
      "sub": "",
      "icon": "🗂️",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "dll",
      "label": "recency list",
      "sub": "front = newest",
      "icon": "🔗",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ev",
      "label": "evict tail",
      "sub": "",
      "icon": "🗑️",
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
          "to": "dll",
          "label": "put 1, put 2",
          "note": "List: 2, 1 (newest first).",
          "vars": {
            "list": "[2,1]"
          },
          "code": "public class Main {\n    static class LRUCache {\n        static class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }\n        private final int cap;\n        private final Map<Integer, Node> map = new HashMap<>();\n        private final Node head = new Node(0, 0), tail = new Node(0, 0);\n\n        LRUCache(int cap) { this.cap = cap; head.next = tail; tail.prev = head; }\n\n        private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n        private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n\n        int get(int key) {\n            Node n = map.get(key);\n            if (n == null) return -1;\n            remove(n); addFront(n);\n            return n.val;\n        }\n\n        void put(int key, int val) {\n            Node n = map.get(key);\n            if (n != null) { n.val = val; remove(n); addFront(n); return; }\n            if (map.size() == cap) { Node lru = tail.prev; remove(lru); map.remove(lru.key); }\n            n = new Node(key, val);\n            map.put(key, n); addFront(n);\n        }\n    }\n\n    public static void main(String[] args) {\n        LRUCache c = new LRUCache(2);\n        c.put(1, 1); c.put(2, 2);\n        System.out.print(c.get(1) + \" \");\n        c.put(3, 3);\n        System.out.print(c.get(2) + \" \");\n        c.put(4, 4);\n        System.out.println(c.get(1) + \" \" + c.get(3) + \" \" + c.get(4));\n    }\n}"
        },
        {
          "from": "op",
          "to": "map",
          "label": "get(1) → 1",
          "note": "Found via the map, moved to the front.",
          "kind": "ok",
          "vars": {
            "list": "[1,2]"
          },
          "code": "public class Main {\n    static class LRUCache {\n        static class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }\n        private final int cap;\n        private final Map<Integer, Node> map = new HashMap<>();\n        private final Node head = new Node(0, 0), tail = new Node(0, 0);\n\n        LRUCache(int cap) { this.cap = cap; head.next = tail; tail.prev = head; }\n\n        private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n        private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n\n        int get(int key) {\n            Node n = map.get(key);\n            if (n == null) return -1;\n            remove(n); addFront(n);\n            return n.val;\n        }\n\n        void put(int key, int val) {\n            Node n = map.get(key);\n            if (n != null) { n.val = val; remove(n); addFront(n); return; }\n            if (map.size() == cap) { Node lru = tail.prev; remove(lru); map.remove(lru.key); }\n            n = new Node(key, val);\n            map.put(key, n); addFront(n);\n        }\n    }\n\n    public static void main(String[] args) {\n        LRUCache c = new LRUCache(2);\n        c.put(1, 1); c.put(2, 2);\n        System.out.print(c.get(1) + \" \");\n        c.put(3, 3);\n        System.out.print(c.get(2) + \" \");\n        c.put(4, 4);\n        System.out.println(c.get(1) + \" \" + c.get(3) + \" \" + c.get(4));\n    }\n}"
        },
        {
          "from": "dll",
          "to": "ev",
          "label": "put 3: evict 2",
          "note": "Full: drop the tail (2), add 3 in front.",
          "kind": "warn",
          "vars": {
            "list": "[3,1]"
          },
          "code": "public class Main {\n    static class LRUCache {\n        static class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }\n        private final int cap;\n        private final Map<Integer, Node> map = new HashMap<>();\n        private final Node head = new Node(0, 0), tail = new Node(0, 0);\n\n        LRUCache(int cap) { this.cap = cap; head.next = tail; tail.prev = head; }\n\n        private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n        private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n\n        int get(int key) {\n            Node n = map.get(key);\n            if (n == null) return -1;\n            remove(n); addFront(n);\n            return n.val;\n        }\n\n        void put(int key, int val) {\n            Node n = map.get(key);\n            if (n != null) { n.val = val; remove(n); addFront(n); return; }\n            if (map.size() == cap) { Node lru = tail.prev; remove(lru); map.remove(lru.key); }\n            n = new Node(key, val);\n            map.put(key, n); addFront(n);\n        }\n    }\n\n    public static void main(String[] args) {\n        LRUCache c = new LRUCache(2);\n        c.put(1, 1); c.put(2, 2);\n        System.out.print(c.get(1) + \" \");\n        c.put(3, 3);\n        System.out.print(c.get(2) + \" \");\n        c.put(4, 4);\n        System.out.println(c.get(1) + \" \" + c.get(3) + \" \" + c.get(4));\n    }\n}"
        },
        {
          "from": "op",
          "to": "map",
          "label": "get(2) → -1",
          "note": "2 was evicted.",
          "kind": "err",
          "code": "public class Main {\n    static class LRUCache {\n        static class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }\n        private final int cap;\n        private final Map<Integer, Node> map = new HashMap<>();\n        private final Node head = new Node(0, 0), tail = new Node(0, 0);\n\n        LRUCache(int cap) { this.cap = cap; head.next = tail; tail.prev = head; }\n\n        private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n        private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n\n        int get(int key) {\n            Node n = map.get(key);\n            if (n == null) return -1;\n            remove(n); addFront(n);\n            return n.val;\n        }\n\n        void put(int key, int val) {\n            Node n = map.get(key);\n            if (n != null) { n.val = val; remove(n); addFront(n); return; }\n            if (map.size() == cap) { Node lru = tail.prev; remove(lru); map.remove(lru.key); }\n            n = new Node(key, val);\n            map.put(key, n); addFront(n);\n        }\n    }\n\n    public static void main(String[] args) {\n        LRUCache c = new LRUCache(2);\n        c.put(1, 1); c.put(2, 2);\n        System.out.print(c.get(1) + \" \");\n        c.put(3, 3);\n        System.out.print(c.get(2) + \" \");\n        c.put(4, 4);\n        System.out.println(c.get(1) + \" \" + c.get(3) + \" \" + c.get(4));\n    }\n}"
        },
        {
          "from": "dll",
          "to": "ev",
          "label": "put 4: evict 1",
          "note": "1 is now least recent.",
          "kind": "warn",
          "vars": {
            "list": "[4,3]"
          },
          "code": "public class Main {\n    static class LRUCache {\n        static class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }\n        private final int cap;\n        private final Map<Integer, Node> map = new HashMap<>();\n        private final Node head = new Node(0, 0), tail = new Node(0, 0);\n\n        LRUCache(int cap) { this.cap = cap; head.next = tail; tail.prev = head; }\n\n        private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n        private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n\n        int get(int key) {\n            Node n = map.get(key);\n            if (n == null) return -1;\n            remove(n); addFront(n);\n            return n.val;\n        }\n\n        void put(int key, int val) {\n            Node n = map.get(key);\n            if (n != null) { n.val = val; remove(n); addFront(n); return; }\n            if (map.size() == cap) { Node lru = tail.prev; remove(lru); map.remove(lru.key); }\n            n = new Node(key, val);\n            map.put(key, n); addFront(n);\n        }\n    }\n\n    public static void main(String[] args) {\n        LRUCache c = new LRUCache(2);\n        c.put(1, 1); c.put(2, 2);\n        System.out.print(c.get(1) + \" \");\n        c.put(3, 3);\n        System.out.print(c.get(2) + \" \");\n        c.put(4, 4);\n        System.out.println(c.get(1) + \" \" + c.get(3) + \" \" + c.get(4));\n    }\n}"
        },
        {
          "from": "op",
          "to": "map",
          "label": "get 1, 3, 4",
          "note": "-1, 3, 4.",
          "kind": "ok",
          "vars": {
            "list": "[4,3]"
          },
          "code": "public class Main {\n    static class LRUCache {\n        static class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }\n        private final int cap;\n        private final Map<Integer, Node> map = new HashMap<>();\n        private final Node head = new Node(0, 0), tail = new Node(0, 0);\n\n        LRUCache(int cap) { this.cap = cap; head.next = tail; tail.prev = head; }\n\n        private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n        private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n\n        int get(int key) {\n            Node n = map.get(key);\n            if (n == null) return -1;\n            remove(n); addFront(n);\n            return n.val;\n        }\n\n        void put(int key, int val) {\n            Node n = map.get(key);\n            if (n != null) { n.val = val; remove(n); addFront(n); return; }\n            if (map.size() == cap) { Node lru = tail.prev; remove(lru); map.remove(lru.key); }\n            n = new Node(key, val);\n            map.put(key, n); addFront(n);\n        }\n    }\n\n    public static void main(String[] args) {\n        LRUCache c = new LRUCache(2);\n        c.put(1, 1); c.put(2, 2);\n        System.out.print(c.get(1) + \" \");\n        c.put(3, 3);\n        System.out.print(c.get(2) + \" \");\n        c.put(4, 4);\n        System.out.println(c.get(1) + \" \" + c.get(3) + \" \" + c.get(4));\n    }\n}"
        }
      ]
    }
  ]
};
