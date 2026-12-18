FLOWS["dsa-trees/subtree-of-another-tree"] = {
  "title": "Subtree of Another Tree",
  "nodes": [
    {
      "id": "walk",
      "label": "walk root's nodes",
      "sub": "",
      "icon": "🚶",
      "x": 150,
      "y": 130,
      "w": 193
    },
    {
      "id": "same",
      "label": "sameTree(node, sub)",
      "sub": "",
      "icon": "⚖️",
      "x": 850,
      "y": 130,
      "w": 211
    },
    {
      "id": "next",
      "label": "try children",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "found?",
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
          "from": "walk",
          "to": "same",
          "label": "at 3",
          "note": "3 != 4: not here.",
          "kind": "err",
          "vars": {
            "node": 3
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean same(TreeNode p, TreeNode q) {\n        if (p == null || q == null) return p == q;\n        return p.val == q.val && same(p.left, q.left) && same(p.right, q.right);\n    }\n\n    static boolean isSubtree(TreeNode root, TreeNode sub) {\n        if (root == null) return false;\n        return same(root, sub) || isSubtree(root.left, sub) || isSubtree(root.right, sub);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isSubtree(build(3, 4, 5, 1, 2), build(4, 1, 2)));\n        System.out.println(isSubtree(build(3, 4, 5, 1, 2, null, null, null, null, 0), build(4, 1, 2)));\n    }\n}"
        },
        {
          "from": "same",
          "to": "next",
          "label": "go to 4",
          "note": "Try the left child.",
          "vars": {
            "node": 4
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean same(TreeNode p, TreeNode q) {\n        if (p == null || q == null) return p == q;\n        return p.val == q.val && same(p.left, q.left) && same(p.right, q.right);\n    }\n\n    static boolean isSubtree(TreeNode root, TreeNode sub) {\n        if (root == null) return false;\n        return same(root, sub) || isSubtree(root.left, sub) || isSubtree(root.right, sub);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isSubtree(build(3, 4, 5, 1, 2), build(4, 1, 2)));\n        System.out.println(isSubtree(build(3, 4, 5, 1, 2, null, null, null, null, 0), build(4, 1, 2)));\n    }\n}"
        },
        {
          "from": "walk",
          "to": "same",
          "label": "4,1,2 vs 4,1,2",
          "note": "Whole subtree matches.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean same(TreeNode p, TreeNode q) {\n        if (p == null || q == null) return p == q;\n        return p.val == q.val && same(p.left, q.left) && same(p.right, q.right);\n    }\n\n    static boolean isSubtree(TreeNode root, TreeNode sub) {\n        if (root == null) return false;\n        return same(root, sub) || isSubtree(root.left, sub) || isSubtree(root.right, sub);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isSubtree(build(3, 4, 5, 1, 2), build(4, 1, 2)));\n        System.out.println(isSubtree(build(3, 4, 5, 1, 2, null, null, null, null, 0), build(4, 1, 2)));\n    }\n}"
        },
        {
          "from": "same",
          "to": "ans",
          "label": "true",
          "note": "First example returns true.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean same(TreeNode p, TreeNode q) {\n        if (p == null || q == null) return p == q;\n        return p.val == q.val && same(p.left, q.left) && same(p.right, q.right);\n    }\n\n    static boolean isSubtree(TreeNode root, TreeNode sub) {\n        if (root == null) return false;\n        return same(root, sub) || isSubtree(root.left, sub) || isSubtree(root.right, sub);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isSubtree(build(3, 4, 5, 1, 2), build(4, 1, 2)));\n        System.out.println(isSubtree(build(3, 4, 5, 1, 2, null, null, null, null, 0), build(4, 1, 2)));\n    }\n}"
        }
      ]
    }
  ]
};
