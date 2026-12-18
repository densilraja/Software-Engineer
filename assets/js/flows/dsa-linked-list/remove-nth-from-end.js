FLOWS["dsa-linked-list/remove-nth-from-end"] = {
  "title": "Remove Nth Node From End of List",
  "nodes": [
    {
      "id": "dummy",
      "label": "dummy → head",
      "sub": "",
      "icon": "🧷",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "fast",
      "label": "fast",
      "sub": "n + 1 ahead",
      "icon": "🐇",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "slow",
      "label": "slow",
      "sub": "",
      "icon": "🐢",
      "x": 150,
      "y": 390,
      "w": 140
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
          "from": "dummy",
          "to": "fast",
          "label": "fast moves 3",
          "note": "[1,2,3,4,5], n = 2: fast at node 3.",
          "vars": {
            "fast": 3,
            "slow": "dummy"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode fast = dummy, slow = dummy;\n        for (int i = 0; i <= n; i++) fast = fast.next;\n        while (fast != null) { fast = fast.next; slow = slow.next; }\n        slow.next = slow.next.next;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(removeNthFromEnd(build(1, 2, 3, 4, 5), 2)));\n        System.out.println(show(removeNthFromEnd(build(1), 1)) + \" \" + show(removeNthFromEnd(build(1, 2), 2)));\n    }\n}"
        },
        {
          "from": "fast",
          "to": "slow",
          "label": "move together",
          "note": "fast 4, slow 1; fast 5, slow 2; fast null, slow 3.",
          "kind": "ok",
          "vars": {
            "fast": "null",
            "slow": 3
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode fast = dummy, slow = dummy;\n        for (int i = 0; i <= n; i++) fast = fast.next;\n        while (fast != null) { fast = fast.next; slow = slow.next; }\n        slow.next = slow.next.next;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(removeNthFromEnd(build(1, 2, 3, 4, 5), 2)));\n        System.out.println(show(removeNthFromEnd(build(1), 1)) + \" \" + show(removeNthFromEnd(build(1, 2), 2)));\n    }\n}"
        },
        {
          "from": "slow",
          "to": "ans",
          "label": "3.next = 5",
          "note": "Skip node 4.",
          "kind": "ok",
          "vars": {
            "removed": 4
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode fast = dummy, slow = dummy;\n        for (int i = 0; i <= n; i++) fast = fast.next;\n        while (fast != null) { fast = fast.next; slow = slow.next; }\n        slow.next = slow.next.next;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(removeNthFromEnd(build(1, 2, 3, 4, 5), 2)));\n        System.out.println(show(removeNthFromEnd(build(1), 1)) + \" \" + show(removeNthFromEnd(build(1, 2), 2)));\n    }\n}"
        },
        {
          "from": "dummy",
          "to": "ans",
          "label": "[1,2,3,5]",
          "note": "dummy.next is the head.",
          "kind": "ok",
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode fast = dummy, slow = dummy;\n        for (int i = 0; i <= n; i++) fast = fast.next;\n        while (fast != null) { fast = fast.next; slow = slow.next; }\n        slow.next = slow.next.next;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(removeNthFromEnd(build(1, 2, 3, 4, 5), 2)));\n        System.out.println(show(removeNthFromEnd(build(1), 1)) + \" \" + show(removeNthFromEnd(build(1, 2), 2)));\n    }\n}"
        }
      ]
    }
  ]
};
