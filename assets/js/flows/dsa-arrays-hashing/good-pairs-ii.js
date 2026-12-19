FLOWS["dsa-arrays-hashing/good-pairs-ii"] = {
  "title": "Find the Number of Good Pairs II",
  "nodes": [
    {
      "id": "n1",
      "label": "nums1 / k",
      "sub": "keep 12 → 4",
      "icon": "📦",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "cnt",
      "label": "cnt1",
      "sub": "{4: 1}",
      "icon": "🧮",
      "x": 500,
      "y": 130,
      "w": 140
    },
    {
      "id": "b",
      "label": "each nums2 value b",
      "sub": "[2, 4]",
      "icon": "🧁",
      "x": 850,
      "y": 130,
      "w": 202
    },
    {
      "id": "mul",
      "label": "walk b, 2b, 3b ...",
      "sub": "up to max = 4",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 202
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
          "from": "n1",
          "to": "cnt",
          "label": "only 12 % 3 == 0",
          "note": "1, 2 and 4 are not divisible by k = 3, so only 12 / 3 = 4 is kept.",
          "vars": {
            "max": 4
          },
          "code": "public class Main {\n    static long numberOfPairs(int[] nums1, int[] nums2, int k) {\n        int max = 0;\n        Map<Integer, Integer> cnt1 = new HashMap<>();\n        for (int a : nums1)\n            if (a % k == 0) { cnt1.merge(a / k, 1, Integer::sum); max = Math.max(max, a / k); }\n        Map<Integer, Integer> cnt2 = new HashMap<>();\n        for (int b : nums2) cnt2.merge(b, 1, Integer::sum);\n\n        long total = 0;\n        for (Map.Entry<Integer, Integer> e : cnt2.entrySet()) {\n            int b = e.getKey();\n            long hits = 0;\n            for (int mult = b; mult <= max; mult += b) hits += cnt1.getOrDefault(mult, 0);\n            total += hits * e.getValue();\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numberOfPairs(new int[]{1, 3, 4}, new int[]{1, 3, 4}, 1));\n        System.out.println(numberOfPairs(new int[]{1, 2, 4, 12}, new int[]{2, 4}, 3));\n    }\n}"
        },
        {
          "from": "b",
          "to": "mul",
          "label": "b = 2: visit 2, 4",
          "note": "cnt1[4] = 1, so b = 2 makes one good pair.",
          "kind": "ok",
          "vars": {
            "total": 1
          },
          "code": "public class Main {\n    static long numberOfPairs(int[] nums1, int[] nums2, int k) {\n        int max = 0;\n        Map<Integer, Integer> cnt1 = new HashMap<>();\n        for (int a : nums1)\n            if (a % k == 0) { cnt1.merge(a / k, 1, Integer::sum); max = Math.max(max, a / k); }\n        Map<Integer, Integer> cnt2 = new HashMap<>();\n        for (int b : nums2) cnt2.merge(b, 1, Integer::sum);\n\n        long total = 0;\n        for (Map.Entry<Integer, Integer> e : cnt2.entrySet()) {\n            int b = e.getKey();\n            long hits = 0;\n            for (int mult = b; mult <= max; mult += b) hits += cnt1.getOrDefault(mult, 0);\n            total += hits * e.getValue();\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numberOfPairs(new int[]{1, 3, 4}, new int[]{1, 3, 4}, 1));\n        System.out.println(numberOfPairs(new int[]{1, 2, 4, 12}, new int[]{2, 4}, 3));\n    }\n}"
        },
        {
          "from": "b",
          "to": "mul",
          "label": "b = 4: visit 4",
          "note": "cnt1[4] = 1 again.",
          "kind": "ok",
          "vars": {
            "total": 2
          },
          "code": "public class Main {\n    static long numberOfPairs(int[] nums1, int[] nums2, int k) {\n        int max = 0;\n        Map<Integer, Integer> cnt1 = new HashMap<>();\n        for (int a : nums1)\n            if (a % k == 0) { cnt1.merge(a / k, 1, Integer::sum); max = Math.max(max, a / k); }\n        Map<Integer, Integer> cnt2 = new HashMap<>();\n        for (int b : nums2) cnt2.merge(b, 1, Integer::sum);\n\n        long total = 0;\n        for (Map.Entry<Integer, Integer> e : cnt2.entrySet()) {\n            int b = e.getKey();\n            long hits = 0;\n            for (int mult = b; mult <= max; mult += b) hits += cnt1.getOrDefault(mult, 0);\n            total += hits * e.getValue();\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numberOfPairs(new int[]{1, 3, 4}, new int[]{1, 3, 4}, 1));\n        System.out.println(numberOfPairs(new int[]{1, 2, 4, 12}, new int[]{2, 4}, 3));\n    }\n}"
        },
        {
          "from": "mul",
          "to": "ans",
          "label": "2",
          "note": "Same answer as the brute force, but scales to 10^5 inputs.",
          "kind": "ok",
          "code": "public class Main {\n    static long numberOfPairs(int[] nums1, int[] nums2, int k) {\n        int max = 0;\n        Map<Integer, Integer> cnt1 = new HashMap<>();\n        for (int a : nums1)\n            if (a % k == 0) { cnt1.merge(a / k, 1, Integer::sum); max = Math.max(max, a / k); }\n        Map<Integer, Integer> cnt2 = new HashMap<>();\n        for (int b : nums2) cnt2.merge(b, 1, Integer::sum);\n\n        long total = 0;\n        for (Map.Entry<Integer, Integer> e : cnt2.entrySet()) {\n            int b = e.getKey();\n            long hits = 0;\n            for (int mult = b; mult <= max; mult += b) hits += cnt1.getOrDefault(mult, 0);\n            total += hits * e.getValue();\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(numberOfPairs(new int[]{1, 3, 4}, new int[]{1, 3, 4}, 1));\n        System.out.println(numberOfPairs(new int[]{1, 2, 4, 12}, new int[]{2, 4}, 3));\n    }\n}"
        }
      ]
    }
  ]
};
