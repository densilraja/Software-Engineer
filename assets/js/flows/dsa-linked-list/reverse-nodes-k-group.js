FLOWS["dsa-linked-list/reverse-nodes-k-group"] = {
  "title": "Reverse Nodes in k-Group",
  "nodes": [
    {
      "id": "gp",
      "label": "groupPrev",
      "sub": "",
      "icon": "🧷",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "kth",
      "label": "find k-th node",
      "sub": "",
      "icon": "🔍",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "rev",
      "label": "reverse block",
      "sub": "",
      "icon": "🔄",
      "x": 150,
      "y": 390,
      "w": 157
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
          "from": "gp",
          "to": "kth",
          "label": "k-th = 3",
          "note": "[1,2,3,4,5], k = 3: a full block exists.",
          "vars": {
            "block": "[1,2,3]",
            "list": "[1,2,3,4,5]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverseKGroup(ListNode head, int k) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode groupPrev = dummy;\n        while (true) {\n            ListNode kth = groupPrev;\n            for (int i = 0; i < k && kth != null; i++) kth = kth.next;\n            if (kth == null) break;                         // fewer than k left\n            ListNode groupNext = kth.next, prev = groupNext, cur = groupPrev.next;\n            while (cur != groupNext) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n            ListNode oldFirst = groupPrev.next;\n            groupPrev.next = kth;\n            groupPrev = oldFirst;\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 2)));\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 3)));\n    }\n}"
        },
        {
          "from": "kth",
          "to": "rev",
          "label": "reverse 1,2,3",
          "note": "prev starts at 4, so 1 ends up pointing to 4.",
          "kind": "ok",
          "vars": {
            "list": "[3,2,1,4,5]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverseKGroup(ListNode head, int k) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode groupPrev = dummy;\n        while (true) {\n            ListNode kth = groupPrev;\n            for (int i = 0; i < k && kth != null; i++) kth = kth.next;\n            if (kth == null) break;                         // fewer than k left\n            ListNode groupNext = kth.next, prev = groupNext, cur = groupPrev.next;\n            while (cur != groupNext) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n            ListNode oldFirst = groupPrev.next;\n            groupPrev.next = kth;\n            groupPrev = oldFirst;\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 2)));\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 3)));\n    }\n}"
        },
        {
          "from": "rev",
          "to": "gp",
          "label": "groupPrev = 1",
          "note": "The old first is now the block's tail.",
          "vars": {
            "block": "[4,5]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverseKGroup(ListNode head, int k) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode groupPrev = dummy;\n        while (true) {\n            ListNode kth = groupPrev;\n            for (int i = 0; i < k && kth != null; i++) kth = kth.next;\n            if (kth == null) break;                         // fewer than k left\n            ListNode groupNext = kth.next, prev = groupNext, cur = groupPrev.next;\n            while (cur != groupNext) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n            ListNode oldFirst = groupPrev.next;\n            groupPrev.next = kth;\n            groupPrev = oldFirst;\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 2)));\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 3)));\n    }\n}"
        },
        {
          "from": "gp",
          "to": "kth",
          "label": "only 2 left",
          "note": "No k-th node: stop.",
          "kind": "warn",
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverseKGroup(ListNode head, int k) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode groupPrev = dummy;\n        while (true) {\n            ListNode kth = groupPrev;\n            for (int i = 0; i < k && kth != null; i++) kth = kth.next;\n            if (kth == null) break;                         // fewer than k left\n            ListNode groupNext = kth.next, prev = groupNext, cur = groupPrev.next;\n            while (cur != groupNext) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n            ListNode oldFirst = groupPrev.next;\n            groupPrev.next = kth;\n            groupPrev = oldFirst;\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 2)));\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 3)));\n    }\n}"
        },
        {
          "from": "kth",
          "to": "ans",
          "label": "[3,2,1,4,5]",
          "note": "Leftover 4, 5 unchanged.",
          "kind": "ok",
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode reverseKGroup(ListNode head, int k) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode groupPrev = dummy;\n        while (true) {\n            ListNode kth = groupPrev;\n            for (int i = 0; i < k && kth != null; i++) kth = kth.next;\n            if (kth == null) break;                         // fewer than k left\n            ListNode groupNext = kth.next, prev = groupNext, cur = groupPrev.next;\n            while (cur != groupNext) { ListNode n = cur.next; cur.next = prev; prev = cur; cur = n; }\n            ListNode oldFirst = groupPrev.next;\n            groupPrev.next = kth;\n            groupPrev = oldFirst;\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 2)));\n        System.out.println(show(reverseKGroup(build(1, 2, 3, 4, 5), 3)));\n    }\n}"
        }
      ]
    }
  ]
};
