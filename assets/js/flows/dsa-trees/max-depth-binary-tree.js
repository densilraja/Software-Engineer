FLOWS["dsa-trees/max-depth-binary-tree"] = {
  "title": "Maximum Depth of Binary Tree",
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
      "id": "l",
      "label": "left depth",
      "sub": "",
      "icon": "⬅️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "r",
      "label": "right depth",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "1 + max",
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
          "to": "l",
          "label": "9 → 1",
          "note": "[3,9,20,null,null,15,7]: 9 is a leaf.",
          "kind": "ok",
          "vars": {
            "left": 1
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int maxDepth(TreeNode n) {\n        return n == null ? 0 : 1 + Math.max(maxDepth(n.left), maxDepth(n.right));\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxDepth(build(3, 9, 20, null, null, 15, 7)));\n        System.out.println(maxDepth(build(1, null, 2)));\n    }\n}"
        },
        {
          "from": "n",
          "to": "r",
          "label": "20 → 2",
          "note": "20 has leaves 15 and 7.",
          "kind": "ok",
          "vars": {
            "right": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int maxDepth(TreeNode n) {\n        return n == null ? 0 : 1 + Math.max(maxDepth(n.left), maxDepth(n.right));\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxDepth(build(3, 9, 20, null, null, 15, 7)));\n        System.out.println(maxDepth(build(1, null, 2)));\n    }\n}"
        },
        {
          "from": "l",
          "to": "ans",
          "label": "1 + max(1, 2)",
          "note": "Root combines.",
          "kind": "ok",
          "vars": {
            "depth": 3
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int maxDepth(TreeNode n) {\n        return n == null ? 0 : 1 + Math.max(maxDepth(n.left), maxDepth(n.right));\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxDepth(build(3, 9, 20, null, null, 15, 7)));\n        System.out.println(maxDepth(build(1, null, 2)));\n    }\n}"
        }
      ]
    }
  ]
};
