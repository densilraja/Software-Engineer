FLOWS["dsa-two-pointers/move-zeroes"] = {
  "title": "Move Zeroes",
  "nodes": [
    {
      "id": "read",
      "label": "read",
      "sub": "",
      "icon": "👀",
      "x": 150,
      "y": 260,
      "w": 140
    },
    {
      "id": "write",
      "label": "write",
      "sub": "next non-zero slot",
      "icon": "✍️",
      "x": 500,
      "y": 260,
      "w": 169.6
    },
    {
      "id": "arr",
      "label": "array",
      "sub": "",
      "icon": "📥",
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
          "from": "read",
          "to": "arr",
          "label": "a[0] = 0",
          "note": "Zero: just move on.",
          "kind": "warn",
          "vars": {
            "read": 0,
            "write": 0,
            "arr": "[0,1,0,3,12]"
          },
          "code": "public class Main {\n    static void moveZeroes(int[] a) {\n        int write = 0;\n        for (int read = 0; read < a.length; read++)\n            if (a[read] != 0) {\n                int t = a[write]; a[write] = a[read]; a[read] = t;\n                write++;\n            }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {0, 1, 0, 3, 12};\n        moveZeroes(a);\n        System.out.println(Arrays.toString(a));\n    }\n}"
        },
        {
          "from": "read",
          "to": "write",
          "label": "swap 1 to index 0",
          "note": "Non-zero goes to the write slot.",
          "kind": "ok",
          "vars": {
            "read": 1,
            "write": 1,
            "arr": "[1,0,0,3,12]"
          },
          "code": "public class Main {\n    static void moveZeroes(int[] a) {\n        int write = 0;\n        for (int read = 0; read < a.length; read++)\n            if (a[read] != 0) {\n                int t = a[write]; a[write] = a[read]; a[read] = t;\n                write++;\n            }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {0, 1, 0, 3, 12};\n        moveZeroes(a);\n        System.out.println(Arrays.toString(a));\n    }\n}"
        },
        {
          "from": "read",
          "to": "write",
          "label": "swap 3 to index 1",
          "note": "Next non-zero.",
          "kind": "ok",
          "vars": {
            "read": 3,
            "write": 2,
            "arr": "[1,3,0,0,12]"
          },
          "code": "public class Main {\n    static void moveZeroes(int[] a) {\n        int write = 0;\n        for (int read = 0; read < a.length; read++)\n            if (a[read] != 0) {\n                int t = a[write]; a[write] = a[read]; a[read] = t;\n                write++;\n            }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {0, 1, 0, 3, 12};\n        moveZeroes(a);\n        System.out.println(Arrays.toString(a));\n    }\n}"
        },
        {
          "from": "read",
          "to": "write",
          "label": "swap 12 to index 2",
          "note": "Zeros drift to the back.",
          "kind": "ok",
          "vars": {
            "read": 4,
            "write": 3,
            "arr": "[1,3,12,0,0]"
          },
          "code": "public class Main {\n    static void moveZeroes(int[] a) {\n        int write = 0;\n        for (int read = 0; read < a.length; read++)\n            if (a[read] != 0) {\n                int t = a[write]; a[write] = a[read]; a[read] = t;\n                write++;\n            }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {0, 1, 0, 3, 12};\n        moveZeroes(a);\n        System.out.println(Arrays.toString(a));\n    }\n}"
        }
      ]
    }
  ]
};
