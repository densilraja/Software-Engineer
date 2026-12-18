FLOWS["dsa-trees/lca-bst"] = {
  "title": "Lowest Common Ancestor of a BST",
  "nodes": [
    {
      "id": "n",
      "label": "current node",
      "sub": "",
      "icon": "🌳",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "cmp",
      "label": "both smaller / bigger?",
      "sub": "",
      "icon": "⚖️",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "move",
      "label": "go left or right",
      "sub": "",
      "icon": "↕️",
      "x": 150,
      "y": 390,
      "w": 184
    },
    {
      "id": "ans",
      "label": "LCA",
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
          "to": "cmp",
          "label": "6: 3 and 5 < 6",
          "note": "Both in the left subtree.",
          "kind": "warn",
          "vars": {
            "node": 6
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static TreeNode lca(TreeNode root, int p, int q) {\n        TreeNode n = root;\n        while (n != null) {\n            if (p < n.val && q < n.val) n = n.left;\n            else if (p > n.val && q > n.val) n = n.right;\n            else return n;\n        }\n        return null;\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = build(6, 2, 8, 0, 4, 7, 9, null, null, 3, 5);\n        System.out.println(lca(root, 2, 8).val + \" \" + lca(root, 2, 4).val + \" \" + lca(root, 3, 5).val);\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "move",
          "label": "go to 2",
          "note": "Both > 2: go right.",
          "vars": {
            "node": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static TreeNode lca(TreeNode root, int p, int q) {\n        TreeNode n = root;\n        while (n != null) {\n            if (p < n.val && q < n.val) n = n.left;\n            else if (p > n.val && q > n.val) n = n.right;\n            else return n;\n        }\n        return null;\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = build(6, 2, 8, 0, 4, 7, 9, null, null, 3, 5);\n        System.out.println(lca(root, 2, 8).val + \" \" + lca(root, 2, 4).val + \" \" + lca(root, 3, 5).val);\n    }\n}"
        },
        {
          "from": "move",
          "to": "cmp",
          "label": "4: 3 < 4 < 5",
          "note": "They split here.",
          "kind": "ok",
          "vars": {
            "node": 4
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static TreeNode lca(TreeNode root, int p, int q) {\n        TreeNode n = root;\n        while (n != null) {\n            if (p < n.val && q < n.val) n = n.left;\n            else if (p > n.val && q > n.val) n = n.right;\n            else return n;\n        }\n        return null;\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = build(6, 2, 8, 0, 4, 7, 9, null, null, 3, 5);\n        System.out.println(lca(root, 2, 8).val + \" \" + lca(root, 2, 4).val + \" \" + lca(root, 3, 5).val);\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "4",
          "note": "LCA of 3 and 5 is 4.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static TreeNode lca(TreeNode root, int p, int q) {\n        TreeNode n = root;\n        while (n != null) {\n            if (p < n.val && q < n.val) n = n.left;\n            else if (p > n.val && q > n.val) n = n.right;\n            else return n;\n        }\n        return null;\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = build(6, 2, 8, 0, 4, 7, 9, null, null, 3, 5);\n        System.out.println(lca(root, 2, 8).val + \" \" + lca(root, 2, 4).val + \" \" + lca(root, 3, 5).val);\n    }\n}"
        }
      ]
    }
  ]
};
