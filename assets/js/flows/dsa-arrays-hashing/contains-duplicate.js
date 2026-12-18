FLOWS["dsa-arrays-hashing/contains-duplicate"] = {
  "title": "Contains Duplicate",
  "nodes": [
    {
      "id": "arr",
      "label": "nums = [1, 2, 3, 1]",
      "sub": "",
      "icon": "📥",
      "x": 150,
      "y": 260,
      "w": 211
    },
    {
      "id": "set",
      "label": "HashSet seen",
      "sub": "",
      "icon": "🧺",
      "x": 500,
      "y": 260,
      "w": 148
    },
    {
      "id": "ans",
      "label": "Answer",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "arr",
          "to": "set",
          "label": "add 1 → true",
          "note": "1 is new.",
          "kind": "ok",
          "vars": {
            "i": 0,
            "seen": "{1}"
          },
          "code": "public class Main {\n    static boolean containsDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) if (!seen.add(x)) return true;\n        return false;\n    }\n\n    static boolean sortedVersion(int[] nums) {\n        int[] a = nums.clone();\n        Arrays.sort(a);\n        for (int i = 1; i < a.length; i++) if (a[i] == a[i - 1]) return true;\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 1}));\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 4}));\n        System.out.println(sortedVersion(new int[]{1, 1, 1, 3, 3, 4, 3, 2, 4, 2}));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "set",
          "label": "add 2 → true",
          "note": "2 is new.",
          "kind": "ok",
          "vars": {
            "i": 1,
            "seen": "{1,2}"
          },
          "code": "public class Main {\n    static boolean containsDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) if (!seen.add(x)) return true;\n        return false;\n    }\n\n    static boolean sortedVersion(int[] nums) {\n        int[] a = nums.clone();\n        Arrays.sort(a);\n        for (int i = 1; i < a.length; i++) if (a[i] == a[i - 1]) return true;\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 1}));\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 4}));\n        System.out.println(sortedVersion(new int[]{1, 1, 1, 3, 3, 4, 3, 2, 4, 2}));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "set",
          "label": "add 3 → true",
          "note": "3 is new.",
          "kind": "ok",
          "vars": {
            "i": 2,
            "seen": "{1,2,3}"
          },
          "code": "public class Main {\n    static boolean containsDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) if (!seen.add(x)) return true;\n        return false;\n    }\n\n    static boolean sortedVersion(int[] nums) {\n        int[] a = nums.clone();\n        Arrays.sort(a);\n        for (int i = 1; i < a.length; i++) if (a[i] == a[i - 1]) return true;\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 1}));\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 4}));\n        System.out.println(sortedVersion(new int[]{1, 1, 1, 3, 3, 4, 3, 2, 4, 2}));\n    }\n}"
        },
        {
          "from": "arr",
          "to": "set",
          "label": "add 1 → false",
          "note": "add() returns false: 1 is already in the set.",
          "kind": "err",
          "vars": {
            "i": 3
          },
          "code": "public class Main {\n    static boolean containsDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) if (!seen.add(x)) return true;\n        return false;\n    }\n\n    static boolean sortedVersion(int[] nums) {\n        int[] a = nums.clone();\n        Arrays.sort(a);\n        for (int i = 1; i < a.length; i++) if (a[i] == a[i - 1]) return true;\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 1}));\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 4}));\n        System.out.println(sortedVersion(new int[]{1, 1, 1, 3, 3, 4, 3, 2, 4, 2}));\n    }\n}"
        },
        {
          "from": "set",
          "to": "ans",
          "label": "true",
          "note": "Stop early and return true.",
          "kind": "ok",
          "vars": {
            "answer": "true"
          },
          "code": "public class Main {\n    static boolean containsDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) if (!seen.add(x)) return true;\n        return false;\n    }\n\n    static boolean sortedVersion(int[] nums) {\n        int[] a = nums.clone();\n        Arrays.sort(a);\n        for (int i = 1; i < a.length; i++) if (a[i] == a[i - 1]) return true;\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 1}));\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 4}));\n        System.out.println(sortedVersion(new int[]{1, 1, 1, 3, 3, 4, 3, 2, 4, 2}));\n    }\n}"
        }
      ]
    }
  ]
};
