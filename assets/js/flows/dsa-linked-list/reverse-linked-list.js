FLOWS["dsa-linked-list/reverse-linked-list"] = {
  "title": "Reverse Linked List",
  "nodes": [
    {
      "id": "prev",
      "label": "prev",
      "sub": "reversed part",
      "icon": "⬅️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "cur",
      "label": "cur",
      "sub": "node being flipped",
      "icon": "🔄",
      "x": 850,
      "y": 130,
      "w": 169.6
    },
    {
      "id": "next",
      "label": "next",
      "sub": "saved rest",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "new head",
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
          "from": "cur",
          "to": "next",
          "label": "save 2",
          "note": "[1,2,3]: next = 2 before changing 1.next.",
          "vars": {
            "prev": "null",
            "cur": 1,
            "next": 2
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverse(ListNode head) {\n        ListNode prev = null, cur = head;\n        while (cur != null) {\n            ListNode next = cur.next;\n            cur.next = prev;\n            prev = cur;\n            cur = next;\n        }\n        return prev;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverse(build(1, 2, 3, 4, 5))));\n        System.out.println(show(reverse(build(1, 2))) + \" \" + show(reverse(null)));\n    }\n}"
        },
        {
          "from": "cur",
          "to": "prev",
          "label": "1 → null",
          "note": "Flip, then prev = 1, cur = 2.",
          "kind": "ok",
          "vars": {
            "prev": 1,
            "cur": 2,
            "next": 3
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverse(ListNode head) {\n        ListNode prev = null, cur = head;\n        while (cur != null) {\n            ListNode next = cur.next;\n            cur.next = prev;\n            prev = cur;\n            cur = next;\n        }\n        return prev;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverse(build(1, 2, 3, 4, 5))));\n        System.out.println(show(reverse(build(1, 2))) + \" \" + show(reverse(null)));\n    }\n}"
        },
        {
          "from": "cur",
          "to": "prev",
          "label": "2 → 1",
          "note": "prev = 2, cur = 3.",
          "kind": "ok",
          "vars": {
            "prev": 2,
            "cur": 3,
            "next": "null"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverse(ListNode head) {\n        ListNode prev = null, cur = head;\n        while (cur != null) {\n            ListNode next = cur.next;\n            cur.next = prev;\n            prev = cur;\n            cur = next;\n        }\n        return prev;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverse(build(1, 2, 3, 4, 5))));\n        System.out.println(show(reverse(build(1, 2))) + \" \" + show(reverse(null)));\n    }\n}"
        },
        {
          "from": "cur",
          "to": "prev",
          "label": "3 → 2",
          "note": "prev = 3, cur = null: done.",
          "kind": "ok",
          "vars": {
            "prev": 3,
            "cur": "null"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverse(ListNode head) {\n        ListNode prev = null, cur = head;\n        while (cur != null) {\n            ListNode next = cur.next;\n            cur.next = prev;\n            prev = cur;\n            cur = next;\n        }\n        return prev;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverse(build(1, 2, 3, 4, 5))));\n        System.out.println(show(reverse(build(1, 2))) + \" \" + show(reverse(null)));\n    }\n}"
        },
        {
          "from": "prev",
          "to": "ans",
          "label": "3 → 2 → 1",
          "note": "prev is the new head.",
          "kind": "ok",
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverse(ListNode head) {\n        ListNode prev = null, cur = head;\n        while (cur != null) {\n            ListNode next = cur.next;\n            cur.next = prev;\n            prev = cur;\n            cur = next;\n        }\n        return prev;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverse(build(1, 2, 3, 4, 5))));\n        System.out.println(show(reverse(build(1, 2))) + \" \" + show(reverse(null)));\n    }\n}"
        }
      ]
    }
  ]
};
