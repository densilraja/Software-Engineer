FLOWS["dsa-linked-list/add-two-numbers"] = {
  "title": "Add Two Numbers",
  "nodes": [
    {
      "id": "a",
      "label": "digit of a",
      "sub": "",
      "icon": "🅰️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "b",
      "label": "digit of b",
      "sub": "",
      "icon": "🅱️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "sum",
      "label": "sum + carry",
      "sub": "",
      "icon": "➕",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "result list",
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
          "to": "sum",
          "label": "2 + 5 = 7",
          "note": "Units column.",
          "vars": {
            "sum": 7,
            "carry": 0,
            "out": "[7]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode add(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        int carry = 0;\n        while (a != null || b != null || carry != 0) {\n            int sum = carry + (a != null ? a.val : 0) + (b != null ? b.val : 0);\n            tail.next = new ListNode(sum % 10);\n            tail = tail.next;\n            carry = sum / 10;\n            if (a != null) a = a.next;\n            if (b != null) b = b.next;\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(add(build(2, 4, 3), build(5, 6, 4))));\n        System.out.println(show(add(build(9, 9, 9, 9), build(9, 9))));\n    }\n}"
        },
        {
          "from": "b",
          "to": "sum",
          "label": "4 + 6 = 10",
          "note": "Write 0, carry 1.",
          "kind": "warn",
          "vars": {
            "sum": 10,
            "carry": 1,
            "out": "[7,0]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode add(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        int carry = 0;\n        while (a != null || b != null || carry != 0) {\n            int sum = carry + (a != null ? a.val : 0) + (b != null ? b.val : 0);\n            tail.next = new ListNode(sum % 10);\n            tail = tail.next;\n            carry = sum / 10;\n            if (a != null) a = a.next;\n            if (b != null) b = b.next;\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(add(build(2, 4, 3), build(5, 6, 4))));\n        System.out.println(show(add(build(9, 9, 9, 9), build(9, 9))));\n    }\n}"
        },
        {
          "from": "a",
          "to": "sum",
          "label": "3 + 4 + 1 = 8",
          "note": "Hundreds column.",
          "kind": "ok",
          "vars": {
            "sum": 8,
            "carry": 0,
            "out": "[7,0,8]"
          },
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode add(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        int carry = 0;\n        while (a != null || b != null || carry != 0) {\n            int sum = carry + (a != null ? a.val : 0) + (b != null ? b.val : 0);\n            tail.next = new ListNode(sum % 10);\n            tail = tail.next;\n            carry = sum / 10;\n            if (a != null) a = a.next;\n            if (b != null) b = b.next;\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(add(build(2, 4, 3), build(5, 6, 4))));\n        System.out.println(show(add(build(9, 9, 9, 9), build(9, 9))));\n    }\n}"
        },
        {
          "from": "sum",
          "to": "ans",
          "label": "807",
          "note": "342 + 465 = 807.",
          "kind": "ok",
          "code": "public class Main {\n    static class ListNode {\n        int val; ListNode next;\n        ListNode(int v) { val = v; }\n    }\n\n    static ListNode build(int... vals) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }\n        return dummy.next;\n    }\n\n    static String show(ListNode h) {\n        StringBuilder sb = new StringBuilder(\"[\");\n        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\");\n        return sb.append(\"]\").toString();\n    }\n\n    static ListNode add(ListNode a, ListNode b) {\n        ListNode dummy = new ListNode(0), tail = dummy;\n        int carry = 0;\n        while (a != null || b != null || carry != 0) {\n            int sum = carry + (a != null ? a.val : 0) + (b != null ? b.val : 0);\n            tail.next = new ListNode(sum % 10);\n            tail = tail.next;\n            carry = sum / 10;\n            if (a != null) a = a.next;\n            if (b != null) b = b.next;\n        }\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(add(build(2, 4, 3), build(5, 6, 4))));\n        System.out.println(show(add(build(9, 9, 9, 9), build(9, 9))));\n    }\n}"
        }
      ]
    }
  ]
};
