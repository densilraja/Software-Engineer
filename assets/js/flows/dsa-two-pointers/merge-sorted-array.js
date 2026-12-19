FLOWS["dsa-two-pointers/merge-sorted-array"] = {
  "title": "Merge Sorted Array",
  "nodes": [
    {
      "id": "i",
      "label": "i in nums1",
      "sub": "[1,2,3]",
      "icon": "1️⃣",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "j",
      "label": "j in nums2",
      "sub": "[2,5,6]",
      "icon": "2️⃣",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "w",
      "label": "write slot w",
      "sub": "from the back",
      "icon": "✏️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "Result",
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
          "from": "j",
          "to": "w",
          "label": "6 > 3",
          "note": "nums2's 6 is bigger: write it at index 5.",
          "kind": "ok",
          "vars": {
            "w": 5,
            "nums1": "1,2,3,0,0,6"
          },
          "code": "public class Main {\n    static void merge(int[] nums1, int m, int[] nums2, int n) {\n        int i = m - 1, j = n - 1, w = m + n - 1;\n        while (j >= 0) {\n            if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--];\n            else nums1[w--] = nums2[j--];\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 0, 0, 0};\n        merge(a, 3, new int[]{2, 5, 6}, 3);\n        System.out.println(Arrays.toString(a));\n        int[] b = {0};\n        merge(b, 0, new int[]{1}, 1);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "j",
          "to": "w",
          "label": "5 > 3",
          "note": "Write 5 at index 4.",
          "kind": "ok",
          "vars": {
            "w": 4,
            "nums1": "1,2,3,0,5,6"
          },
          "code": "public class Main {\n    static void merge(int[] nums1, int m, int[] nums2, int n) {\n        int i = m - 1, j = n - 1, w = m + n - 1;\n        while (j >= 0) {\n            if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--];\n            else nums1[w--] = nums2[j--];\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 0, 0, 0};\n        merge(a, 3, new int[]{2, 5, 6}, 3);\n        System.out.println(Arrays.toString(a));\n        int[] b = {0};\n        merge(b, 0, new int[]{1}, 1);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "i",
          "to": "w",
          "label": "3 > 2",
          "note": "Now nums1's 3 is bigger.",
          "kind": "ok",
          "vars": {
            "w": 3,
            "nums1": "1,2,3,3,5,6"
          },
          "code": "public class Main {\n    static void merge(int[] nums1, int m, int[] nums2, int n) {\n        int i = m - 1, j = n - 1, w = m + n - 1;\n        while (j >= 0) {\n            if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--];\n            else nums1[w--] = nums2[j--];\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 0, 0, 0};\n        merge(a, 3, new int[]{2, 5, 6}, 3);\n        System.out.println(Arrays.toString(a));\n        int[] b = {0};\n        merge(b, 0, new int[]{1}, 1);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "j",
          "to": "w",
          "label": "2 vs 2",
          "note": "Tie: take nums2's 2.",
          "kind": "ok",
          "vars": {
            "w": 2,
            "nums1": "1,2,2,3,5,6"
          },
          "code": "public class Main {\n    static void merge(int[] nums1, int m, int[] nums2, int n) {\n        int i = m - 1, j = n - 1, w = m + n - 1;\n        while (j >= 0) {\n            if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--];\n            else nums1[w--] = nums2[j--];\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 0, 0, 0};\n        merge(a, 3, new int[]{2, 5, 6}, 3);\n        System.out.println(Arrays.toString(a));\n        int[] b = {0};\n        merge(b, 0, new int[]{1}, 1);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        },
        {
          "from": "w",
          "to": "ans",
          "label": "[1,2,2,3,5,6]",
          "note": "nums2 is empty; nums1's 1 and 2 are already in place.",
          "kind": "ok",
          "code": "public class Main {\n    static void merge(int[] nums1, int m, int[] nums2, int n) {\n        int i = m - 1, j = n - 1, w = m + n - 1;\n        while (j >= 0) {\n            if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--];\n            else nums1[w--] = nums2[j--];\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 0, 0, 0};\n        merge(a, 3, new int[]{2, 5, 6}, 3);\n        System.out.println(Arrays.toString(a));\n        int[] b = {0};\n        merge(b, 0, new int[]{1}, 1);\n        System.out.println(Arrays.toString(b));\n    }\n}"
        }
      ]
    }
  ]
};
