FLOWS["dsa-greedy/hand-of-straights"] = {
  "title": "Hand of Straights",
  "nodes": [
    {
      "id": "min",
      "label": "smallest card",
      "sub": "",
      "icon": "🃏",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "grp",
      "label": "take x..x+k-1",
      "sub": "",
      "icon": "🧩",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "cnt",
      "label": "counts",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "all grouped?",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 148
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "min",
          "to": "grp",
          "label": "start 1: 1,2,3",
          "note": "Counts {1:1,2:2,3:2,4:1,6:1,7:1,8:1}.",
          "kind": "ok",
          "vars": {
            "groups": 1
          },
          "code": "public class Main {\n    static boolean isNStraightHand(int[] hand, int k) {\n        if (hand.length % k != 0) return false;\n        TreeMap<Integer, Integer> cnt = new TreeMap<>();\n        for (int h : hand) cnt.merge(h, 1, Integer::sum);\n        while (!cnt.isEmpty()) {\n            int start = cnt.firstKey();\n            for (int x = start; x < start + k; x++) {\n                Integer c = cnt.get(x);\n                if (c == null) return false;\n                if (c == 1) cnt.remove(x); else cnt.put(x, c - 1);\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isNStraightHand(new int[]{1, 2, 3, 6, 2, 3, 4, 7, 8}, 3) + \" \" + isNStraightHand(new int[]{1, 2, 3, 4, 5}, 4));\n    }\n}"
        },
        {
          "from": "min",
          "to": "grp",
          "label": "start 2: 2,3,4",
          "note": "2 is now the smallest card left.",
          "kind": "ok",
          "vars": {
            "groups": 2
          },
          "code": "public class Main {\n    static boolean isNStraightHand(int[] hand, int k) {\n        if (hand.length % k != 0) return false;\n        TreeMap<Integer, Integer> cnt = new TreeMap<>();\n        for (int h : hand) cnt.merge(h, 1, Integer::sum);\n        while (!cnt.isEmpty()) {\n            int start = cnt.firstKey();\n            for (int x = start; x < start + k; x++) {\n                Integer c = cnt.get(x);\n                if (c == null) return false;\n                if (c == 1) cnt.remove(x); else cnt.put(x, c - 1);\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isNStraightHand(new int[]{1, 2, 3, 6, 2, 3, 4, 7, 8}, 3) + \" \" + isNStraightHand(new int[]{1, 2, 3, 4, 5}, 4));\n    }\n}"
        },
        {
          "from": "min",
          "to": "grp",
          "label": "start 6: 6,7,8",
          "note": "6 is the smallest card left.",
          "kind": "ok",
          "vars": {
            "groups": 3
          },
          "code": "public class Main {\n    static boolean isNStraightHand(int[] hand, int k) {\n        if (hand.length % k != 0) return false;\n        TreeMap<Integer, Integer> cnt = new TreeMap<>();\n        for (int h : hand) cnt.merge(h, 1, Integer::sum);\n        while (!cnt.isEmpty()) {\n            int start = cnt.firstKey();\n            for (int x = start; x < start + k; x++) {\n                Integer c = cnt.get(x);\n                if (c == null) return false;\n                if (c == 1) cnt.remove(x); else cnt.put(x, c - 1);\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isNStraightHand(new int[]{1, 2, 3, 6, 2, 3, 4, 7, 8}, 3) + \" \" + isNStraightHand(new int[]{1, 2, 3, 4, 5}, 4));\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "ans",
          "label": "true",
          "note": "Every card used.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean isNStraightHand(int[] hand, int k) {\n        if (hand.length % k != 0) return false;\n        TreeMap<Integer, Integer> cnt = new TreeMap<>();\n        for (int h : hand) cnt.merge(h, 1, Integer::sum);\n        while (!cnt.isEmpty()) {\n            int start = cnt.firstKey();\n            for (int x = start; x < start + k; x++) {\n                Integer c = cnt.get(x);\n                if (c == null) return false;\n                if (c == 1) cnt.remove(x); else cnt.put(x, c - 1);\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isNStraightHand(new int[]{1, 2, 3, 6, 2, 3, 4, 7, 8}, 3) + \" \" + isNStraightHand(new int[]{1, 2, 3, 4, 5}, 4));\n    }\n}"
        }
      ]
    }
  ]
};
