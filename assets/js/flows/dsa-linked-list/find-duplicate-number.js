FLOWS["dsa-linked-list/find-duplicate-number"] = {
  "title": "Find the Duplicate Number",
  "nodes": [
    {
      "id": "slow",
      "label": "slow = nums[slow]",
      "sub": "",
      "icon": "🐢",
      "x": 150,
      "y": 130,
      "w": 193
    },
    {
      "id": "chain",
      "label": "0→1→3→2→4→2...",
      "sub": "",
      "icon": "🔁",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "fast",
      "label": "fast = nums[nums[fast]]",
      "sub": "",
      "icon": "🐇",
      "x": 150,
      "y": 390,
      "w": 230
    },
    {
      "id": "ans",
      "label": "duplicate",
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
          "to": "chain",
          "label": "slow 1, fast 3",
          "note": "[1,3,4,2,2]: phase 1 starts at index 0.",
          "vars": {
            "phase": 1,
            "slow": 1,
            "fast": 3
          },
          "code": "public class Main {\n    static int findDuplicate(int[] nums) {\n        int slow = 0, fast = 0;\n        do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast);\n        slow = 0;\n        while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findDuplicate(new int[]{1, 3, 4, 2, 2}));\n        System.out.println(findDuplicate(new int[]{3, 1, 3, 4, 2}));\n    }\n}"
        },
        {
          "from": "fast",
          "to": "chain",
          "label": "slow 3, fast 4",
          "note": "fast: 3 → 2 → 4.",
          "vars": {
            "slow": 3,
            "fast": 4
          },
          "code": "public class Main {\n    static int findDuplicate(int[] nums) {\n        int slow = 0, fast = 0;\n        do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast);\n        slow = 0;\n        while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findDuplicate(new int[]{1, 3, 4, 2, 2}));\n        System.out.println(findDuplicate(new int[]{3, 1, 3, 4, 2}));\n    }\n}"
        },
        {
          "from": "fast",
          "to": "chain",
          "label": "slow 2, fast 4",
          "note": "fast: 4 → 2 → 4.",
          "vars": {
            "slow": 2,
            "fast": 4
          },
          "code": "public class Main {\n    static int findDuplicate(int[] nums) {\n        int slow = 0, fast = 0;\n        do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast);\n        slow = 0;\n        while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findDuplicate(new int[]{1, 3, 4, 2, 2}));\n        System.out.println(findDuplicate(new int[]{3, 1, 3, 4, 2}));\n    }\n}"
        },
        {
          "from": "fast",
          "to": "chain",
          "label": "slow 4, fast 4",
          "note": "They meet inside the cycle.",
          "kind": "ok",
          "vars": {
            "slow": 4,
            "fast": 4
          },
          "code": "public class Main {\n    static int findDuplicate(int[] nums) {\n        int slow = 0, fast = 0;\n        do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast);\n        slow = 0;\n        while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findDuplicate(new int[]{1, 3, 4, 2, 2}));\n        System.out.println(findDuplicate(new int[]{3, 1, 3, 4, 2}));\n    }\n}"
        },
        {
          "from": "slow",
          "to": "chain",
          "label": "phase 2",
          "note": "slow from 0: 1, 3, 2. fast from 4: 2, 4, 2. Meet at 2.",
          "kind": "ok",
          "vars": {
            "phase": 2,
            "slow": 2,
            "fast": 2
          },
          "code": "public class Main {\n    static int findDuplicate(int[] nums) {\n        int slow = 0, fast = 0;\n        do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast);\n        slow = 0;\n        while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findDuplicate(new int[]{1, 3, 4, 2, 2}));\n        System.out.println(findDuplicate(new int[]{3, 1, 3, 4, 2}));\n    }\n}"
        },
        {
          "from": "chain",
          "to": "ans",
          "label": "2",
          "note": "The cycle entrance is the duplicate.",
          "kind": "ok",
          "code": "public class Main {\n    static int findDuplicate(int[] nums) {\n        int slow = 0, fast = 0;\n        do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast);\n        slow = 0;\n        while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }\n        return slow;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findDuplicate(new int[]{1, 3, 4, 2, 2}));\n        System.out.println(findDuplicate(new int[]{3, 1, 3, 4, 2}));\n    }\n}"
        }
      ]
    }
  ]
};
