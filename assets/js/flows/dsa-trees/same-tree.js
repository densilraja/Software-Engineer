FLOWS["dsa-trees/same-tree"] = {
  "title": "Same Tree",
  "nodes": [
    {
      "id": "p",
      "label": "tree p",
      "sub": "",
      "icon": "🅿️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "q",
      "label": "tree q",
      "sub": "",
      "icon": "🆀",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "cmp",
      "label": "compare",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "same?",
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
          "from": "p",
          "to": "cmp",
          "label": "1 == 1",
          "note": "[1,2] vs [1,null,2]: roots match.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean same(TreeNode p, TreeNode q) {\n        if (p == null || q == null) return p == q;\n        return p.val == q.val && same(p.left, q.left) && same(p.right, q.right);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(same(build(1, 2, 3), build(1, 2, 3)));\n        System.out.println(same(build(1, 2), build(1, null, 2)));\n    }\n}"
        },
        {
          "from": "q",
          "to": "cmp",
          "label": "left: 2 vs null",
          "note": "One side is null, the other isn't.",
          "kind": "err",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean same(TreeNode p, TreeNode q) {\n        if (p == null || q == null) return p == q;\n        return p.val == q.val && same(p.left, q.left) && same(p.right, q.right);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(same(build(1, 2, 3), build(1, 2, 3)));\n        System.out.println(same(build(1, 2), build(1, null, 2)));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "false",
          "note": "Same values, different shape.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean same(TreeNode p, TreeNode q) {\n        if (p == null || q == null) return p == q;\n        return p.val == q.val && same(p.left, q.left) && same(p.right, q.right);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(same(build(1, 2, 3), build(1, 2, 3)));\n        System.out.println(same(build(1, 2), build(1, null, 2)));\n    }\n}"
        }
      ]
    }
  ]
};
