FLOWS["dsa-arrays-hashing/majority-element"] = {
  "title": "Majority Element",
  "nodes": [
    {
      "id": "arr",
      "label": "[2, 2, 1, 1, 1, 2, 2]",
      "sub": "",
      "icon": "📥",
      "x": 150,
      "y": 130,
      "w": 229
    },
    {
      "id": "cand",
      "label": "candidate",
      "sub": "",
      "icon": "🗳️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cnt",
      "label": "count",
      "sub": "",
      "icon": "🧮",
      "x": 150,
      "y": 390,
      "w": 140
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
          "from": "arr",
          "to": "cand",
          "label": "2, 2",
          "note": "Start with 2 as the candidate; the second 2 raises the count.",
          "vars": {
            "candidate": 2,
            "count": 2
          },
          "code": "public class Main {\n    static int majorityElement(int[] nums) {\n        int candidate = 0, count = 0;\n        for (int x : nums) {\n            if (count == 0) candidate = x;\n            count += (x == candidate) ? 1 : -1;\n        }\n        return candidate;\n    }\n\n    static int withMap(int[] nums) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) if (freq.merge(x, 1, Integer::sum) > nums.length / 2) return x;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(majorityElement(new int[]{3, 2, 3}));\n        System.out.println(majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2}));\n        System.out.println(withMap(new int[]{2, 2, 1, 1, 1, 2, 2}));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "cnt",
          "label": "1, 1",
          "note": "Two 1s cancel both 2s.",
          "kind": "warn",
          "vars": {
            "candidate": 2,
            "count": 0
          },
          "code": "public class Main {\n    static int majorityElement(int[] nums) {\n        int candidate = 0, count = 0;\n        for (int x : nums) {\n            if (count == 0) candidate = x;\n            count += (x == candidate) ? 1 : -1;\n        }\n        return candidate;\n    }\n\n    static int withMap(int[] nums) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) if (freq.merge(x, 1, Integer::sum) > nums.length / 2) return x;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(majorityElement(new int[]{3, 2, 3}));\n        System.out.println(majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2}));\n        System.out.println(withMap(new int[]{2, 2, 1, 1, 1, 2, 2}));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "cand",
          "label": "1 → new candidate",
          "note": "Count is 0, so the next value (1) becomes the candidate.",
          "vars": {
            "candidate": 1,
            "count": 1
          },
          "code": "public class Main {\n    static int majorityElement(int[] nums) {\n        int candidate = 0, count = 0;\n        for (int x : nums) {\n            if (count == 0) candidate = x;\n            count += (x == candidate) ? 1 : -1;\n        }\n        return candidate;\n    }\n\n    static int withMap(int[] nums) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) if (freq.merge(x, 1, Integer::sum) > nums.length / 2) return x;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(majorityElement(new int[]{3, 2, 3}));\n        System.out.println(majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2}));\n        System.out.println(withMap(new int[]{2, 2, 1, 1, 1, 2, 2}));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "cnt",
          "label": "2, 2",
          "note": "First 2 cancels the 1; count hits 0 and the last 2 becomes the candidate.",
          "kind": "warn",
          "vars": {
            "candidate": 2,
            "count": 1
          },
          "code": "public class Main {\n    static int majorityElement(int[] nums) {\n        int candidate = 0, count = 0;\n        for (int x : nums) {\n            if (count == 0) candidate = x;\n            count += (x == candidate) ? 1 : -1;\n        }\n        return candidate;\n    }\n\n    static int withMap(int[] nums) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) if (freq.merge(x, 1, Integer::sum) > nums.length / 2) return x;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(majorityElement(new int[]{3, 2, 3}));\n        System.out.println(majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2}));\n        System.out.println(withMap(new int[]{2, 2, 1, 1, 1, 2, 2}));\n    }\n}"
        },
        {
          "from": "cand",
          "to": "ans",
          "label": "2",
          "note": "The majority survives the cancelling.",
          "kind": "ok",
          "vars": {
            "answer": 2
          },
          "code": "public class Main {\n    static int majorityElement(int[] nums) {\n        int candidate = 0, count = 0;\n        for (int x : nums) {\n            if (count == 0) candidate = x;\n            count += (x == candidate) ? 1 : -1;\n        }\n        return candidate;\n    }\n\n    static int withMap(int[] nums) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) if (freq.merge(x, 1, Integer::sum) > nums.length / 2) return x;\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(majorityElement(new int[]{3, 2, 3}));\n        System.out.println(majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2}));\n        System.out.println(withMap(new int[]{2, 2, 1, 1, 1, 2, 2}));\n    }\n}"
        }
      ]
    }
  ]
};
