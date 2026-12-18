FLOWS["dsa-linked-list"] = {
  "title": "Fast and slow pointers find the middle of 1 → 2 → 3 → 4 → 5",
  "nodes": [
    {
      "id": "slow",
      "label": "slow",
      "sub": "1 step",
      "icon": "🐢",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "list",
      "label": "list",
      "sub": "1 → 2 → 3 → 4 → 5",
      "icon": "🔗",
      "x": 850,
      "y": 130,
      "w": 162.4
    },
    {
      "id": "fast",
      "label": "fast",
      "sub": "2 steps",
      "icon": "🐇",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "middle",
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
          "from": "slow",
          "to": "list",
          "label": "both at 1",
          "note": "Start together at the head.",
          "vars": {
            "slow": 1,
            "fast": 1
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode middle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        return slow;\n    }\n\n    static ListNode removeValue(ListNode head, int val) {\n        ListNode dummy = new ListNode(0);       // dummy head: no special case for the first node\n        dummy.next = head;\n        for (ListNode cur = dummy; cur.next != null; )\n            if (cur.next.val == val) cur.next = cur.next.next; else cur = cur.next;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(middle(build(1, 2, 3, 4, 5)).val);\n        System.out.println(show(removeValue(build(6, 1, 6, 2, 6), 6)));\n    }\n}"
        },
        {
          "from": "fast",
          "to": "list",
          "label": "slow 2, fast 3",
          "note": "Fast moves twice as far.",
          "vars": {
            "slow": 2,
            "fast": 3
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode middle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        return slow;\n    }\n\n    static ListNode removeValue(ListNode head, int val) {\n        ListNode dummy = new ListNode(0);       // dummy head: no special case for the first node\n        dummy.next = head;\n        for (ListNode cur = dummy; cur.next != null; )\n            if (cur.next.val == val) cur.next = cur.next.next; else cur = cur.next;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(middle(build(1, 2, 3, 4, 5)).val);\n        System.out.println(show(removeValue(build(6, 1, 6, 2, 6), 6)));\n    }\n}"
        },
        {
          "from": "fast",
          "to": "list",
          "label": "slow 3, fast 5",
          "note": "fast.next is null now.",
          "kind": "warn",
          "vars": {
            "slow": 3,
            "fast": 5
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode middle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        return slow;\n    }\n\n    static ListNode removeValue(ListNode head, int val) {\n        ListNode dummy = new ListNode(0);       // dummy head: no special case for the first node\n        dummy.next = head;\n        for (ListNode cur = dummy; cur.next != null; )\n            if (cur.next.val == val) cur.next = cur.next.next; else cur = cur.next;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(middle(build(1, 2, 3, 4, 5)).val);\n        System.out.println(show(removeValue(build(6, 1, 6, 2, 6), 6)));\n    }\n}"
        },
        {
          "from": "slow",
          "to": "ans",
          "label": "3",
          "note": "When fast reaches the end, slow is halfway.",
          "kind": "ok",
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode middle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        return slow;\n    }\n\n    static ListNode removeValue(ListNode head, int val) {\n        ListNode dummy = new ListNode(0);       // dummy head: no special case for the first node\n        dummy.next = head;\n        for (ListNode cur = dummy; cur.next != null; )\n            if (cur.next.val == val) cur.next = cur.next.next; else cur = cur.next;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(middle(build(1, 2, 3, 4, 5)).val);\n        System.out.println(show(removeValue(build(6, 1, 6, 2, 6), 6)));\n    }\n}"
        }
      ]
    }
  ]
};
