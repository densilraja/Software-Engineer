FLOWS["dsa-trees/balanced-binary-tree"] = {
  "title": "Balanced Binary Tree",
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
      "id": "h",
      "label": "child heights",
      "sub": "",
      "icon": "📏",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "chk",
      "label": "|l - r| <= 1?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "ans",
      "label": "balanced?",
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
          "to": "h",
          "label": "node 3 (left): 4,4 → 2",
          "note": "[1,2,2,3,3,null,null,4,4]. Deepest node 3 has height 2.",
          "kind": "ok",
          "vars": {
            "node": 3,
            "height": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int check(TreeNode n) {\n        if (n == null) return 0;\n        int l = check(n.left);  if (l == -1) return -1;\n        int r = check(n.right); if (r == -1) return -1;\n        return Math.abs(l - r) > 1 ? -1 : 1 + Math.max(l, r);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(check(build(3, 9, 20, null, null, 15, 7)) != -1);\n        System.out.println(check(build(1, 2, 2, 3, 3, null, null, 4, 4)) != -1);\n    }\n}"
        },
        {
          "from": "h",
          "to": "chk",
          "label": "node 2: l 2, r 1",
          "note": "Difference 1: still fine, height 3.",
          "kind": "ok",
          "vars": {
            "node": 2,
            "height": 3
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int check(TreeNode n) {\n        if (n == null) return 0;\n        int l = check(n.left);  if (l == -1) return -1;\n        int r = check(n.right); if (r == -1) return -1;\n        return Math.abs(l - r) > 1 ? -1 : 1 + Math.max(l, r);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(check(build(3, 9, 20, null, null, 15, 7)) != -1);\n        System.out.println(check(build(1, 2, 2, 3, 3, null, null, 4, 4)) != -1);\n    }\n}"
        },
        {
          "from": "h",
          "to": "chk",
          "label": "root: l 3, r 1",
          "note": "Difference 2: unbalanced, return -1.",
          "kind": "err",
          "vars": {
            "node": 1,
            "height": -1
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int check(TreeNode n) {\n        if (n == null) return 0;\n        int l = check(n.left);  if (l == -1) return -1;\n        int r = check(n.right); if (r == -1) return -1;\n        return Math.abs(l - r) > 1 ? -1 : 1 + Math.max(l, r);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(check(build(3, 9, 20, null, null, 15, 7)) != -1);\n        System.out.println(check(build(1, 2, 2, 3, 3, null, null, 4, 4)) != -1);\n    }\n}"
        },
        {
          "from": "chk",
          "to": "ans",
          "label": "false",
          "note": "The -1 reaches the top.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int check(TreeNode n) {\n        if (n == null) return 0;\n        int l = check(n.left);  if (l == -1) return -1;\n        int r = check(n.right); if (r == -1) return -1;\n        return Math.abs(l - r) > 1 ? -1 : 1 + Math.max(l, r);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(check(build(3, 9, 20, null, null, 15, 7)) != -1);\n        System.out.println(check(build(1, 2, 2, 3, 3, null, null, 4, 4)) != -1);\n    }\n}"
        }
      ]
    }
  ]
};
