FLOWS["dsa-linked-list/merge-k-sorted-lists"] = {
  "title": "Merge K Sorted Lists",
  "nodes": [
    {
      "id": "lists",
      "label": "k list heads",
      "sub": "",
      "icon": "📚",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "pq",
      "label": "min-heap",
      "sub": "size <= k",
      "icon": "⛰️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "tail",
      "label": "merged tail",
      "sub": "",
      "icon": "🔗",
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
          "from": "lists",
          "to": "pq",
          "label": "heap {1, 1, 2}",
          "note": "Push the three heads.",
          "vars": {
            "heap": "{1,1,2}",
            "out": "[]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode mergeKLists(ListNode[] lists) {\n        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);\n        for (ListNode l : lists) if (l != null) pq.add(l);\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (!pq.isEmpty()) {\n            ListNode n = pq.poll();\n            tail.next = n; tail = n;\n            if (n.next != null) pq.add(n.next);\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(mergeKLists(new ListNode[]{build(1, 4, 5), build(1, 3, 4), build(2, 6)})));\n        System.out.println(show(mergeKLists(new ListNode[0])));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "tail",
          "label": "pop 1, push 4",
          "note": "From list 1.",
          "kind": "ok",
          "vars": {
            "heap": "{1,2,4}",
            "out": "[1]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode mergeKLists(ListNode[] lists) {\n        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);\n        for (ListNode l : lists) if (l != null) pq.add(l);\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (!pq.isEmpty()) {\n            ListNode n = pq.poll();\n            tail.next = n; tail = n;\n            if (n.next != null) pq.add(n.next);\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(mergeKLists(new ListNode[]{build(1, 4, 5), build(1, 3, 4), build(2, 6)})));\n        System.out.println(show(mergeKLists(new ListNode[0])));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "tail",
          "label": "pop 1, push 3",
          "note": "From list 2.",
          "kind": "ok",
          "vars": {
            "heap": "{2,3,4}",
            "out": "[1,1]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode mergeKLists(ListNode[] lists) {\n        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);\n        for (ListNode l : lists) if (l != null) pq.add(l);\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (!pq.isEmpty()) {\n            ListNode n = pq.poll();\n            tail.next = n; tail = n;\n            if (n.next != null) pq.add(n.next);\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(mergeKLists(new ListNode[]{build(1, 4, 5), build(1, 3, 4), build(2, 6)})));\n        System.out.println(show(mergeKLists(new ListNode[0])));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "tail",
          "label": "pop 2, 3, 4, 4",
          "note": "Each pop pushes that list's next node.",
          "kind": "ok",
          "vars": {
            "heap": "{5,6}",
            "out": "[1,1,2,3,4,4]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode mergeKLists(ListNode[] lists) {\n        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);\n        for (ListNode l : lists) if (l != null) pq.add(l);\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (!pq.isEmpty()) {\n            ListNode n = pq.poll();\n            tail.next = n; tail = n;\n            if (n.next != null) pq.add(n.next);\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(mergeKLists(new ListNode[]{build(1, 4, 5), build(1, 3, 4), build(2, 6)})));\n        System.out.println(show(mergeKLists(new ListNode[0])));\n    }\n}"
        },
        {
          "from": "tail",
          "to": "ans",
          "label": "[1,1,2,3,4,4,5,6]",
          "note": "Heap empties.",
          "kind": "ok",
          "vars": {
            "heap": "{}"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode mergeKLists(ListNode[] lists) {\n        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);\n        for (ListNode l : lists) if (l != null) pq.add(l);\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (!pq.isEmpty()) {\n            ListNode n = pq.poll();\n            tail.next = n; tail = n;\n            if (n.next != null) pq.add(n.next);\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(mergeKLists(new ListNode[]{build(1, 4, 5), build(1, 3, 4), build(2, 6)})));\n        System.out.println(show(mergeKLists(new ListNode[0])));\n    }\n}"
        }
      ]
    }
  ]
};
