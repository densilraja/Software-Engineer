FLOWS["dsa-linked-list/reorder-list"] = {
  "title": "Reorder List",
  "nodes": [
    {
      "id": "mid",
      "label": "find middle",
      "sub": "fast/slow",
      "icon": "🎯",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "rev",
      "label": "reverse 2nd half",
      "sub": "",
      "icon": "🔄",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "weave",
      "label": "weave halves",
      "sub": "",
      "icon": "🧵",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "result",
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
          "from": "mid",
          "to": "mid",
          "label": "slow at 3",
          "note": "[1,2,3,4,5]: middle is 3.",
          "vars": {
            "first": "[1,2,3]",
            "second": "[4,5]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static void reorder(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast.next != null && fast.next.next != null) { slow = slow.next; fast = fast.next.next; }\n        ListNode prev = null, cur = slow.next;\n        slow.next = null;                                   // cut\n        while (cur != null) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n        for (ListNode a = head, b = prev; b != null; ) {     // weave\n            ListNode an = a.next, bn = b.next;\n            a.next = b; b.next = an;\n            a = an; b = bn;\n        }\n    }\n\n    public static void main(String[] args) {\n        ListNode a = build(1, 2, 3, 4), b = build(1, 2, 3, 4, 5);\n        reorder(a); reorder(b);\n        System.out.println(show(a) + \" \" + show(b));\n    }\n}"
        },
        {
          "from": "mid",
          "to": "rev",
          "label": "cut after 3",
          "note": "First half ends at 3.",
          "kind": "warn",
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static void reorder(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast.next != null && fast.next.next != null) { slow = slow.next; fast = fast.next.next; }\n        ListNode prev = null, cur = slow.next;\n        slow.next = null;                                   // cut\n        while (cur != null) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n        for (ListNode a = head, b = prev; b != null; ) {     // weave\n            ListNode an = a.next, bn = b.next;\n            a.next = b; b.next = an;\n            a = an; b = bn;\n        }\n    }\n\n    public static void main(String[] args) {\n        ListNode a = build(1, 2, 3, 4), b = build(1, 2, 3, 4, 5);\n        reorder(a); reorder(b);\n        System.out.println(show(a) + \" \" + show(b));\n    }\n}"
        },
        {
          "from": "rev",
          "to": "weave",
          "label": "[5,4]",
          "note": "Reverse the second half.",
          "kind": "ok",
          "vars": {
            "second": "[5,4]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static void reorder(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast.next != null && fast.next.next != null) { slow = slow.next; fast = fast.next.next; }\n        ListNode prev = null, cur = slow.next;\n        slow.next = null;                                   // cut\n        while (cur != null) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n        for (ListNode a = head, b = prev; b != null; ) {     // weave\n            ListNode an = a.next, bn = b.next;\n            a.next = b; b.next = an;\n            a = an; b = bn;\n        }\n    }\n\n    public static void main(String[] args) {\n        ListNode a = build(1, 2, 3, 4), b = build(1, 2, 3, 4, 5);\n        reorder(a); reorder(b);\n        System.out.println(show(a) + \" \" + show(b));\n    }\n}"
        },
        {
          "from": "weave",
          "to": "weave",
          "label": "1,5,2,4,3",
          "note": "Take one from each half in turn.",
          "kind": "ok",
          "vars": {
            "result": "[1,5,2,4,3]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static void reorder(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast.next != null && fast.next.next != null) { slow = slow.next; fast = fast.next.next; }\n        ListNode prev = null, cur = slow.next;\n        slow.next = null;                                   // cut\n        while (cur != null) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n        for (ListNode a = head, b = prev; b != null; ) {     // weave\n            ListNode an = a.next, bn = b.next;\n            a.next = b; b.next = an;\n            a = an; b = bn;\n        }\n    }\n\n    public static void main(String[] args) {\n        ListNode a = build(1, 2, 3, 4), b = build(1, 2, 3, 4, 5);\n        reorder(a); reorder(b);\n        System.out.println(show(a) + \" \" + show(b));\n    }\n}"
        },
        {
          "from": "weave",
          "to": "ans",
          "label": "[1,5,2,4,3]",
          "note": "In place, O(1) extra memory.",
          "kind": "ok",
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static void reorder(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast.next != null && fast.next.next != null) { slow = slow.next; fast = fast.next.next; }\n        ListNode prev = null, cur = slow.next;\n        slow.next = null;                                   // cut\n        while (cur != null) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n        for (ListNode a = head, b = prev; b != null; ) {     // weave\n            ListNode an = a.next, bn = b.next;\n            a.next = b; b.next = an;\n            a = an; b = bn;\n        }\n    }\n\n    public static void main(String[] args) {\n        ListNode a = build(1, 2, 3, 4), b = build(1, 2, 3, 4, 5);\n        reorder(a); reorder(b);\n        System.out.println(show(a) + \" \" + show(b));\n    }\n}"
        }
      ]
    }
  ]
};
