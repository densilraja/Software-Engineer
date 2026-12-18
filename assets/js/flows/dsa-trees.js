FLOWS["dsa-trees"] = {
  "title": "DFS height of a tree: each node asks its children",
  "nodes": [
    {
      "id": "root",
      "label": "root 4",
      "sub": "1 + max(left, right)",
      "icon": "🌳",
      "x": 150,
      "y": 130,
      "w": 184
    },
    {
      "id": "l",
      "label": "left subtree 2",
      "sub": "",
      "icon": "⬅️",
      "x": 850,
      "y": 130,
      "w": 166
    },
    {
      "id": "r",
      "label": "right subtree 6",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 175
    },
    {
      "id": "ans",
      "label": "height",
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
          "from": "root",
          "to": "l",
          "label": "height(2)?",
          "note": "Recurse left first.",
          "vars": {
            "node": 4
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static void pre(TreeNode n, List<Integer> out)  { if (n == null) return; out.add(n.val); pre(n.left, out); pre(n.right, out); }\n    static void in(TreeNode n, List<Integer> out)   { if (n == null) return; in(n.left, out); out.add(n.val); in(n.right, out); }\n    static void post(TreeNode n, List<Integer> out) { if (n == null) return; post(n.left, out); post(n.right, out); out.add(n.val); }\n\n    public static void main(String[] args) {\n        TreeNode root = build(4, 2, 6, 1, 3, 5, 7);       // a BST\n        List<Integer> a = new ArrayList<>(), b = new ArrayList<>(), c = new ArrayList<>();\n        pre(root, a); in(root, b); post(root, c);\n        System.out.println(\"pre  \" + a);\n        System.out.println(\"in   \" + b + \"  (sorted, because it is a BST)\");\n        System.out.println(\"post \" + c);\n        System.out.println(\"bfs  \" + show(root));\n    }\n}"
        },
        {
          "from": "l",
          "to": "l",
          "label": "leaves 1, 3 → 1",
          "note": "A leaf has height 1; null has 0.",
          "kind": "ok",
          "vars": {
            "node": 2,
            "left": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static void pre(TreeNode n, List<Integer> out)  { if (n == null) return; out.add(n.val); pre(n.left, out); pre(n.right, out); }\n    static void in(TreeNode n, List<Integer> out)   { if (n == null) return; in(n.left, out); out.add(n.val); in(n.right, out); }\n    static void post(TreeNode n, List<Integer> out) { if (n == null) return; post(n.left, out); post(n.right, out); out.add(n.val); }\n\n    public static void main(String[] args) {\n        TreeNode root = build(4, 2, 6, 1, 3, 5, 7);       // a BST\n        List<Integer> a = new ArrayList<>(), b = new ArrayList<>(), c = new ArrayList<>();\n        pre(root, a); in(root, b); post(root, c);\n        System.out.println(\"pre  \" + a);\n        System.out.println(\"in   \" + b + \"  (sorted, because it is a BST)\");\n        System.out.println(\"post \" + c);\n        System.out.println(\"bfs  \" + show(root));\n    }\n}"
        },
        {
          "from": "root",
          "to": "r",
          "label": "height(6)?",
          "note": "Then recurse right.",
          "vars": {
            "node": 4
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static void pre(TreeNode n, List<Integer> out)  { if (n == null) return; out.add(n.val); pre(n.left, out); pre(n.right, out); }\n    static void in(TreeNode n, List<Integer> out)   { if (n == null) return; in(n.left, out); out.add(n.val); in(n.right, out); }\n    static void post(TreeNode n, List<Integer> out) { if (n == null) return; post(n.left, out); post(n.right, out); out.add(n.val); }\n\n    public static void main(String[] args) {\n        TreeNode root = build(4, 2, 6, 1, 3, 5, 7);       // a BST\n        List<Integer> a = new ArrayList<>(), b = new ArrayList<>(), c = new ArrayList<>();\n        pre(root, a); in(root, b); post(root, c);\n        System.out.println(\"pre  \" + a);\n        System.out.println(\"in   \" + b + \"  (sorted, because it is a BST)\");\n        System.out.println(\"post \" + c);\n        System.out.println(\"bfs  \" + show(root));\n    }\n}"
        },
        {
          "from": "r",
          "to": "root",
          "label": "leaves 5, 7 → 2",
          "note": "Right subtree height 2.",
          "kind": "ok",
          "vars": {
            "right": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static void pre(TreeNode n, List<Integer> out)  { if (n == null) return; out.add(n.val); pre(n.left, out); pre(n.right, out); }\n    static void in(TreeNode n, List<Integer> out)   { if (n == null) return; in(n.left, out); out.add(n.val); in(n.right, out); }\n    static void post(TreeNode n, List<Integer> out) { if (n == null) return; post(n.left, out); post(n.right, out); out.add(n.val); }\n\n    public static void main(String[] args) {\n        TreeNode root = build(4, 2, 6, 1, 3, 5, 7);       // a BST\n        List<Integer> a = new ArrayList<>(), b = new ArrayList<>(), c = new ArrayList<>();\n        pre(root, a); in(root, b); post(root, c);\n        System.out.println(\"pre  \" + a);\n        System.out.println(\"in   \" + b + \"  (sorted, because it is a BST)\");\n        System.out.println(\"post \" + c);\n        System.out.println(\"bfs  \" + show(root));\n    }\n}"
        },
        {
          "from": "root",
          "to": "ans",
          "label": "1 + max(2, 2) = 3",
          "note": "Post-order: combine after both children answer.",
          "kind": "ok",
          "vars": {
            "height": 3
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static void pre(TreeNode n, List<Integer> out)  { if (n == null) return; out.add(n.val); pre(n.left, out); pre(n.right, out); }\n    static void in(TreeNode n, List<Integer> out)   { if (n == null) return; in(n.left, out); out.add(n.val); in(n.right, out); }\n    static void post(TreeNode n, List<Integer> out) { if (n == null) return; post(n.left, out); post(n.right, out); out.add(n.val); }\n\n    public static void main(String[] args) {\n        TreeNode root = build(4, 2, 6, 1, 3, 5, 7);       // a BST\n        List<Integer> a = new ArrayList<>(), b = new ArrayList<>(), c = new ArrayList<>();\n        pre(root, a); in(root, b); post(root, c);\n        System.out.println(\"pre  \" + a);\n        System.out.println(\"in   \" + b + \"  (sorted, because it is a BST)\");\n        System.out.println(\"post \" + c);\n        System.out.println(\"bfs  \" + show(root));\n    }\n}"
        }
      ]
    }
  ]
};
