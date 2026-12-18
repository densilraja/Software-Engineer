FLOWS["dsa-linked-list/linked-list-cycle"] = {
  "title": "Linked List Cycle",
  "nodes": [
    {
      "id": "slow",
      "label": "slow (1 step)",
      "sub": "",
      "icon": "🐢",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "loop",
      "label": "list with loop",
      "sub": "3 → 2 → 0 → -4 → 2",
      "icon": "🔁",
      "x": 850,
      "y": 130,
      "w": 169.6
    },
    {
      "id": "fast",
      "label": "fast (2 steps)",
      "sub": "",
      "icon": "🐇",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "ans",
      "label": "cycle?",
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
          "to": "loop",
          "label": "slow 2, fast 0",
          "note": "After one move.",
          "vars": {
            "slow": 2,
            "fast": 0
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static boolean hasCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        ListNode h = build(3, 2, 0, -4);\n        h.next.next.next.next = h.next;            // -4 points back to 2\n        System.out.println(hasCycle(h) + \" \" + hasCycle(build(1)) + \" \" + hasCycle(build(1, 2, 3)));\n    }\n}"
        },
        {
          "from": "fast",
          "to": "loop",
          "label": "slow 0, fast 2",
          "note": "fast went -4 → 2 through the back link.",
          "kind": "warn",
          "vars": {
            "slow": 0,
            "fast": 2
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static boolean hasCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        ListNode h = build(3, 2, 0, -4);\n        h.next.next.next.next = h.next;            // -4 points back to 2\n        System.out.println(hasCycle(h) + \" \" + hasCycle(build(1)) + \" \" + hasCycle(build(1, 2, 3)));\n    }\n}"
        },
        {
          "from": "fast",
          "to": "loop",
          "label": "slow -4, fast -4",
          "note": "Same node.",
          "kind": "ok",
          "vars": {
            "slow": -4,
            "fast": -4
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static boolean hasCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        ListNode h = build(3, 2, 0, -4);\n        h.next.next.next.next = h.next;            // -4 points back to 2\n        System.out.println(hasCycle(h) + \" \" + hasCycle(build(1)) + \" \" + hasCycle(build(1, 2, 3)));\n    }\n}"
        },
        {
          "from": "loop",
          "to": "ans",
          "label": "true",
          "note": "They met, so there is a cycle.",
          "kind": "ok",
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static boolean hasCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        ListNode h = build(3, 2, 0, -4);\n        h.next.next.next.next = h.next;            // -4 points back to 2\n        System.out.println(hasCycle(h) + \" \" + hasCycle(build(1)) + \" \" + hasCycle(build(1, 2, 3)));\n    }\n}"
        }
      ]
    }
  ]
};
