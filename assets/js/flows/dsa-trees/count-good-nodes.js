FLOWS["dsa-trees/count-good-nodes"] = {
  "title": "Count Good Nodes in Binary Tree",
  "nodes": [
    {
      "id": "n",
      "label": "node",
      "sub": "",
      "icon": "🌳",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "max",
      "label": "max on path",
      "sub": "passed down",
      "icon": "⛰️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cnt",
      "label": "good?",
      "sub": "val >= max",
      "icon": "✅",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "count",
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
          "from": "n",
          "to": "cnt",
          "label": "3 (root)",
          "note": "[3,1,4,3,null,1,5]: root is always good.",
          "kind": "ok",
          "vars": {
            "node": 3,
            "max": 3,
            "count": 1
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int good(TreeNode n, int max) {\n        if (n == null) return 0;\n        int self = n.val >= max ? 1 : 0;\n        int m = Math.max(max, n.val);\n        return self + good(n.left, m) + good(n.right, m);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(good(build(3, 1, 4, 3, null, 1, 5), Integer.MIN_VALUE));\n        System.out.println(good(build(3, 3, null, 4, 2), Integer.MIN_VALUE));\n    }\n}"
        },
        {
          "from": "max",
          "to": "cnt",
          "label": "1 < 3",
          "note": "Not good.",
          "kind": "err",
          "vars": {
            "node": 1
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int good(TreeNode n, int max) {\n        if (n == null) return 0;\n        int self = n.val >= max ? 1 : 0;\n        int m = Math.max(max, n.val);\n        return self + good(n.left, m) + good(n.right, m);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(good(build(3, 1, 4, 3, null, 1, 5), Integer.MIN_VALUE));\n        System.out.println(good(build(3, 3, null, 4, 2), Integer.MIN_VALUE));\n    }\n}"
        },
        {
          "from": "max",
          "to": "cnt",
          "label": "3 under 1: 3 >= 3",
          "note": "Good; equal counts.",
          "kind": "ok",
          "vars": {
            "node": 3,
            "count": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int good(TreeNode n, int max) {\n        if (n == null) return 0;\n        int self = n.val >= max ? 1 : 0;\n        int m = Math.max(max, n.val);\n        return self + good(n.left, m) + good(n.right, m);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(good(build(3, 1, 4, 3, null, 1, 5), Integer.MIN_VALUE));\n        System.out.println(good(build(3, 3, null, 4, 2), Integer.MIN_VALUE));\n    }\n}"
        },
        {
          "from": "max",
          "to": "cnt",
          "label": "4 >= 3, then 1 < 4, 5 >= 4",
          "note": "4 and 5 are good.",
          "kind": "ok",
          "vars": {
            "node": 5,
            "max": 5,
            "count": 4
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int good(TreeNode n, int max) {\n        if (n == null) return 0;\n        int self = n.val >= max ? 1 : 0;\n        int m = Math.max(max, n.val);\n        return self + good(n.left, m) + good(n.right, m);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(good(build(3, 1, 4, 3, null, 1, 5), Integer.MIN_VALUE));\n        System.out.println(good(build(3, 3, null, 4, 2), Integer.MIN_VALUE));\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "ans",
          "label": "4",
          "note": "3, 3, 4, 5.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int good(TreeNode n, int max) {\n        if (n == null) return 0;\n        int self = n.val >= max ? 1 : 0;\n        int m = Math.max(max, n.val);\n        return self + good(n.left, m) + good(n.right, m);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(good(build(3, 1, 4, 3, null, 1, 5), Integer.MIN_VALUE));\n        System.out.println(good(build(3, 3, null, 4, 2), Integer.MIN_VALUE));\n    }\n}"
        }
      ]
    }
  ]
};
