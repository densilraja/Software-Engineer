FLOWS["dsa-two-pointers/remove-duplicates-sorted"] = {
  "title": "Remove Duplicates from Sorted Array",
  "nodes": [
    {
      "id": "read",
      "label": "read pointer",
      "sub": "fast",
      "icon": "👀",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "last",
      "label": "last kept value",
      "sub": "nums[write-1]",
      "icon": "📌",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "write",
      "label": "write pointer",
      "sub": "slow",
      "icon": "✍️",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "out",
      "label": "front of array",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 166
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "read",
          "to": "last",
          "label": "0 == 0",
          "note": "Duplicate: skip.",
          "kind": "warn",
          "vars": {
            "read": 1,
            "write": 1
          },
          "code": "public class Main {\n    static int removeDuplicates(int[] nums) {\n        if (nums.length == 0) return 0;\n        int write = 1;\n        for (int read = 1; read < nums.length; read++)\n            if (nums[read] != nums[write - 1]) nums[write++] = nums[read];\n        return write;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};\n        int k = removeDuplicates(a);\n        System.out.println(k + \" \" + Arrays.toString(Arrays.copyOf(a, k)));\n    }\n}"
        },
        {
          "from": "read",
          "to": "write",
          "label": "1 != 0 → write",
          "note": "New value: write it at index 1.",
          "kind": "ok",
          "vars": {
            "read": 2,
            "write": 2
          },
          "code": "public class Main {\n    static int removeDuplicates(int[] nums) {\n        if (nums.length == 0) return 0;\n        int write = 1;\n        for (int read = 1; read < nums.length; read++)\n            if (nums[read] != nums[write - 1]) nums[write++] = nums[read];\n        return write;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};\n        int k = removeDuplicates(a);\n        System.out.println(k + \" \" + Arrays.toString(Arrays.copyOf(a, k)));\n    }\n}"
        },
        {
          "from": "read",
          "to": "last",
          "label": "1, 1 duplicates",
          "note": "Skip both.",
          "kind": "warn",
          "vars": {
            "read": 4
          },
          "code": "public class Main {\n    static int removeDuplicates(int[] nums) {\n        if (nums.length == 0) return 0;\n        int write = 1;\n        for (int read = 1; read < nums.length; read++)\n            if (nums[read] != nums[write - 1]) nums[write++] = nums[read];\n        return write;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};\n        int k = removeDuplicates(a);\n        System.out.println(k + \" \" + Arrays.toString(Arrays.copyOf(a, k)));\n    }\n}"
        },
        {
          "from": "read",
          "to": "write",
          "label": "2, 3, 4 written",
          "note": "Each new value is written once.",
          "kind": "ok",
          "vars": {
            "write": 5
          },
          "code": "public class Main {\n    static int removeDuplicates(int[] nums) {\n        if (nums.length == 0) return 0;\n        int write = 1;\n        for (int read = 1; read < nums.length; read++)\n            if (nums[read] != nums[write - 1]) nums[write++] = nums[read];\n        return write;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};\n        int k = removeDuplicates(a);\n        System.out.println(k + \" \" + Arrays.toString(Arrays.copyOf(a, k)));\n    }\n}"
        },
        {
          "from": "write",
          "to": "out",
          "label": "k = 5",
          "note": "[0,1,2,3,4] at the front.",
          "kind": "ok",
          "code": "public class Main {\n    static int removeDuplicates(int[] nums) {\n        if (nums.length == 0) return 0;\n        int write = 1;\n        for (int read = 1; read < nums.length; read++)\n            if (nums[read] != nums[write - 1]) nums[write++] = nums[read];\n        return write;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};\n        int k = removeDuplicates(a);\n        System.out.println(k + \" \" + Arrays.toString(Arrays.copyOf(a, k)));\n    }\n}"
        }
      ]
    }
  ]
};
