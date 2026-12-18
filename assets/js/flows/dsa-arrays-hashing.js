FLOWS["dsa-arrays-hashing"] = {
  "title": "One pass with a HashMap: Two Sum on [2, 7, 11, 15], target 9",
  "nodes": [
    {
      "id": "arr",
      "label": "nums[i]",
      "sub": "scan left to right",
      "icon": "📥",
      "x": 150,
      "y": 130,
      "w": 169.6
    },
    {
      "id": "q",
      "label": "need = target - x",
      "sub": "the complement",
      "icon": "❓",
      "x": 850,
      "y": 130,
      "w": 193
    },
    {
      "id": "map",
      "label": "HashMap seen",
      "sub": "value → index",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "Answer",
      "sub": "pair of indices",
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
          "from": "arr",
          "to": "q",
          "label": "x = 2",
          "note": "Take the first number. We need 9 - 2 = 7.",
          "vars": {
            "i": 0,
            "need": 7
          },
          "code": "public class Main {\n    // \"Have I seen this before?\" template\n    static boolean hasDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) {\n            if (!seen.add(x)) return true;   // add() returns false if x was already there\n        }\n        return false;\n    }\n\n    // \"Count things\" template\n    static Map<Character, Integer> counts(String s) {\n        Map<Character, Integer> freq = new TreeMap<>();\n        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);\n        return freq;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hasDuplicate(new int[]{3, 1, 4, 1, 5}));\n        System.out.println(hasDuplicate(new int[]{3, 1, 4}));\n        System.out.println(counts(\"banana\"));\n    }\n}"
        },
        {
          "from": "q",
          "to": "map",
          "label": "7 in map?",
          "note": "The map is empty, so 7 has not been seen yet.",
          "kind": "warn",
          "vars": {
            "map": "{}"
          },
          "code": "public class Main {\n    // \"Have I seen this before?\" template\n    static boolean hasDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) {\n            if (!seen.add(x)) return true;   // add() returns false if x was already there\n        }\n        return false;\n    }\n\n    // \"Count things\" template\n    static Map<Character, Integer> counts(String s) {\n        Map<Character, Integer> freq = new TreeMap<>();\n        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);\n        return freq;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hasDuplicate(new int[]{3, 1, 4, 1, 5}));\n        System.out.println(hasDuplicate(new int[]{3, 1, 4}));\n        System.out.println(counts(\"banana\"));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "map",
          "label": "put 2 → 0",
          "note": "Remember 2 at index 0 for later numbers.",
          "kind": "ok",
          "vars": {
            "map": "{2:0}"
          },
          "code": "public class Main {\n    // \"Have I seen this before?\" template\n    static boolean hasDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) {\n            if (!seen.add(x)) return true;   // add() returns false if x was already there\n        }\n        return false;\n    }\n\n    // \"Count things\" template\n    static Map<Character, Integer> counts(String s) {\n        Map<Character, Integer> freq = new TreeMap<>();\n        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);\n        return freq;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hasDuplicate(new int[]{3, 1, 4, 1, 5}));\n        System.out.println(hasDuplicate(new int[]{3, 1, 4}));\n        System.out.println(counts(\"banana\"));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "q",
          "label": "x = 7",
          "note": "Next number 7 needs 9 - 7 = 2.",
          "vars": {
            "i": 1,
            "need": 2
          },
          "code": "public class Main {\n    // \"Have I seen this before?\" template\n    static boolean hasDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) {\n            if (!seen.add(x)) return true;   // add() returns false if x was already there\n        }\n        return false;\n    }\n\n    // \"Count things\" template\n    static Map<Character, Integer> counts(String s) {\n        Map<Character, Integer> freq = new TreeMap<>();\n        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);\n        return freq;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hasDuplicate(new int[]{3, 1, 4, 1, 5}));\n        System.out.println(hasDuplicate(new int[]{3, 1, 4}));\n        System.out.println(counts(\"banana\"));\n    }\n}"
        },
        {
          "from": "q",
          "to": "map",
          "label": "2 in map? yes",
          "note": "2 was seen at index 0: one O(1) lookup instead of a second loop.",
          "kind": "ok",
          "code": "public class Main {\n    // \"Have I seen this before?\" template\n    static boolean hasDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) {\n            if (!seen.add(x)) return true;   // add() returns false if x was already there\n        }\n        return false;\n    }\n\n    // \"Count things\" template\n    static Map<Character, Integer> counts(String s) {\n        Map<Character, Integer> freq = new TreeMap<>();\n        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);\n        return freq;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hasDuplicate(new int[]{3, 1, 4, 1, 5}));\n        System.out.println(hasDuplicate(new int[]{3, 1, 4}));\n        System.out.println(counts(\"banana\"));\n    }\n}"
        },
        {
          "from": "map",
          "to": "ans",
          "label": "[0, 1]",
          "note": "Return the stored index and the current index.",
          "kind": "ok",
          "vars": {
            "answer": "[0, 1]"
          },
          "code": "public class Main {\n    // \"Have I seen this before?\" template\n    static boolean hasDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) {\n            if (!seen.add(x)) return true;   // add() returns false if x was already there\n        }\n        return false;\n    }\n\n    // \"Count things\" template\n    static Map<Character, Integer> counts(String s) {\n        Map<Character, Integer> freq = new TreeMap<>();\n        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);\n        return freq;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(hasDuplicate(new int[]{3, 1, 4, 1, 5}));\n        System.out.println(hasDuplicate(new int[]{3, 1, 4}));\n        System.out.println(counts(\"banana\"));\n    }\n}"
        }
      ]
    }
  ]
};
