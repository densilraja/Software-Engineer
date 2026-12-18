FLOWS["dsa-linked-list/merge-two-sorted-lists"] = {
  "title": "Merge Two Sorted Lists",
  "nodes": [
    {
      "id": "a",
      "label": "list a",
      "sub": "",
      "icon": "🅰️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "b",
      "label": "list b",
      "sub": "",
      "icon": "🅱️",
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
      "label": "dummy.next",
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
          "from": "a",
          "to": "tail",
          "label": "1 (a)",
          "note": "1 <= 1: take from a on ties.",
          "vars": {
            "a": 2,
            "b": 1,
            "merged": "[1]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode merge(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (a != null && b != null) {\n            if (a.val <= b.val) { tail.next = a; a = a.next; }\n            else { tail.next = b; b = b.next; }\n            tail = tail.next;\n        }\n        tail.next = a != null ? a : b;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(merge(build(1, 2, 4), build(1, 3, 4))));\n        System.out.println(show(merge(null, build(0))));\n    }\n}"
        },
        {
          "from": "b",
          "to": "tail",
          "label": "1 (b)",
          "note": "2 > 1: take from b.",
          "vars": {
            "b": 3,
            "merged": "[1,1]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode merge(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (a != null && b != null) {\n            if (a.val <= b.val) { tail.next = a; a = a.next; }\n            else { tail.next = b; b = b.next; }\n            tail = tail.next;\n        }\n        tail.next = a != null ? a : b;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(merge(build(1, 2, 4), build(1, 3, 4))));\n        System.out.println(show(merge(null, build(0))));\n    }\n}"
        },
        {
          "from": "a",
          "to": "tail",
          "label": "2, then b 3",
          "note": "Alternate by smaller value.",
          "vars": {
            "a": 4,
            "b": 4,
            "merged": "[1,1,2,3]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode merge(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (a != null && b != null) {\n            if (a.val <= b.val) { tail.next = a; a = a.next; }\n            else { tail.next = b; b = b.next; }\n            tail = tail.next;\n        }\n        tail.next = a != null ? a : b;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(merge(build(1, 2, 4), build(1, 3, 4))));\n        System.out.println(show(merge(null, build(0))));\n    }\n}"
        },
        {
          "from": "a",
          "to": "tail",
          "label": "4 (a)",
          "note": "a is empty now.",
          "vars": {
            "a": "null",
            "merged": "[1,1,2,3,4]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode merge(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (a != null && b != null) {\n            if (a.val <= b.val) { tail.next = a; a = a.next; }\n            else { tail.next = b; b = b.next; }\n            tail = tail.next;\n        }\n        tail.next = a != null ? a : b;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(merge(build(1, 2, 4), build(1, 3, 4))));\n        System.out.println(show(merge(null, build(0))));\n    }\n}"
        },
        {
          "from": "b",
          "to": "ans",
          "label": "attach [4]",
          "note": "Leftover b is linked in one step.",
          "kind": "ok",
          "vars": {
            "merged": "[1,1,2,3,4,4]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode merge(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        while (a != null && b != null) {\n            if (a.val <= b.val) { tail.next = a; a = a.next; }\n            else { tail.next = b; b = b.next; }\n            tail = tail.next;\n        }\n        tail.next = a != null ? a : b;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(merge(build(1, 2, 4), build(1, 3, 4))));\n        System.out.println(show(merge(null, build(0))));\n    }\n}"
        }
      ]
    }
  ]
};
