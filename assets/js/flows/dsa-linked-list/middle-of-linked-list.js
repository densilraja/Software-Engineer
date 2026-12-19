FLOWS["dsa-linked-list/middle-of-linked-list"] = {
  "title": "Middle of the Linked List",
  "nodes": [
    {
      "id": "slow",
      "label": "slow (1 step)",
      "sub": "",
      "icon": "🚶",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "list",
      "label": "1→2→3→4→5",
      "sub": "",
      "icon": "🔗",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "fast",
      "label": "fast (2 steps)",
      "sub": "",
      "icon": "🏃",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "ans",
      "label": "Answer",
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
          "at": "list",
          "label": "both at 1",
          "note": "Start at the head.",
          "vars": {
            "slow": 1,
            "fast": 1
          },
          "code": "public class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static ListNode middleNode(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(middleNode(build(1, 2, 3, 4, 5)).val);\n        System.out.println(middleNode(build(1, 2, 3, 4, 5, 6)).val);\n    }\n}"
        },
        {
          "from": "slow",
          "to": "list",
          "label": "slow → 2, fast → 3",
          "note": "First move.",
          "kind": "ok",
          "vars": {
            "slow": 2,
            "fast": 3
          },
          "code": "public class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static ListNode middleNode(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(middleNode(build(1, 2, 3, 4, 5)).val);\n        System.out.println(middleNode(build(1, 2, 3, 4, 5, 6)).val);\n    }\n}"
        },
        {
          "from": "fast",
          "to": "list",
          "label": "slow → 3, fast → 5",
          "note": "Second move.",
          "kind": "ok",
          "vars": {
            "slow": 3,
            "fast": 5
          },
          "code": "public class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static ListNode middleNode(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(middleNode(build(1, 2, 3, 4, 5)).val);\n        System.out.println(middleNode(build(1, 2, 3, 4, 5, 6)).val);\n    }\n}"
        },
        {
          "at": "fast",
          "label": "fast.next == null",
          "note": "Fast is on the last node, so stop.",
          "kind": "warn",
          "code": "public class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static ListNode middleNode(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(middleNode(build(1, 2, 3, 4, 5)).val);\n        System.out.println(middleNode(build(1, 2, 3, 4, 5, 6)).val);\n    }\n}"
        },
        {
          "from": "slow",
          "to": "ans",
          "label": "3",
          "note": "Slow is on the middle node.",
          "kind": "ok",
          "code": "public class Main {\n    static class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static ListNode middleNode(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(middleNode(build(1, 2, 3, 4, 5)).val);\n        System.out.println(middleNode(build(1, 2, 3, 4, 5, 6)).val);\n    }\n}"
        }
      ]
    }
  ]
};
