FLOWS["dsa-trees/diameter-binary-tree"] = {
  "title": "Diameter of Binary Tree",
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
      "label": "heights l, r",
      "sub": "",
      "icon": "📏",
      "x": 850,
      "y": 130,
      "w": 148
    },
    {
      "id": "best",
      "label": "best = max(l + r)",
      "sub": "",
      "icon": "🏆",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ret",
      "label": "return 1 + max",
      "sub": "",
      "icon": "↩️",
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
          "from": "n",
          "to": "h",
          "label": "4, 5: leaves",
          "note": "[1,2,3,4,5]: leaves return height 1.",
          "vars": {
            "node": 4,
            "best": 0
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int height(TreeNode n) {\n        if (n == null) return 0;\n        int l = height(n.left), r = height(n.right);\n        best = Math.max(best, l + r);              // path bending at n\n        return 1 + Math.max(l, r);\n    }\n\n    static int diameter(TreeNode root) { best = 0; height(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(diameter(build(1, 2, 3, 4, 5)));\n        System.out.println(diameter(build(1, 2)));\n    }\n}"
        },
        {
          "from": "h",
          "to": "best",
          "label": "node 2: 1 + 1",
          "note": "Path 4 → 2 → 5 has 2 edges.",
          "kind": "ok",
          "vars": {
            "node": 2,
            "best": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int height(TreeNode n) {\n        if (n == null) return 0;\n        int l = height(n.left), r = height(n.right);\n        best = Math.max(best, l + r);              // path bending at n\n        return 1 + Math.max(l, r);\n    }\n\n    static int diameter(TreeNode root) { best = 0; height(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(diameter(build(1, 2, 3, 4, 5)));\n        System.out.println(diameter(build(1, 2)));\n    }\n}"
        },
        {
          "from": "best",
          "to": "ret",
          "label": "2 returns 2",
          "note": "Height of subtree 2.",
          "vars": {
            "node": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int height(TreeNode n) {\n        if (n == null) return 0;\n        int l = height(n.left), r = height(n.right);\n        best = Math.max(best, l + r);              // path bending at n\n        return 1 + Math.max(l, r);\n    }\n\n    static int diameter(TreeNode root) { best = 0; height(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(diameter(build(1, 2, 3, 4, 5)));\n        System.out.println(diameter(build(1, 2)));\n    }\n}"
        },
        {
          "from": "h",
          "to": "best",
          "label": "node 1: 2 + 1 = 3",
          "note": "Path 4 → 2 → 1 → 3.",
          "kind": "ok",
          "vars": {
            "node": 1,
            "best": 3
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int height(TreeNode n) {\n        if (n == null) return 0;\n        int l = height(n.left), r = height(n.right);\n        best = Math.max(best, l + r);              // path bending at n\n        return 1 + Math.max(l, r);\n    }\n\n    static int diameter(TreeNode root) { best = 0; height(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(diameter(build(1, 2, 3, 4, 5)));\n        System.out.println(diameter(build(1, 2)));\n    }\n}"
        },
        {
          "from": "best",
          "to": "ret",
          "label": "answer 3",
          "note": "Edges on the longest path.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int height(TreeNode n) {\n        if (n == null) return 0;\n        int l = height(n.left), r = height(n.right);\n        best = Math.max(best, l + r);              // path bending at n\n        return 1 + Math.max(l, r);\n    }\n\n    static int diameter(TreeNode root) { best = 0; height(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(diameter(build(1, 2, 3, 4, 5)));\n        System.out.println(diameter(build(1, 2)));\n    }\n}"
        }
      ]
    }
  ]
};
