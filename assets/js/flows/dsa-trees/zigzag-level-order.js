FLOWS["dsa-trees/zigzag-level-order"] = {
  "title": "Binary Tree Zigzag Level Order Traversal",
  "nodes": [
    {
      "id": "q",
      "label": "BFS queue",
      "sub": "",
      "icon": "🚶",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "dir",
      "label": "direction",
      "sub": "",
      "icon": "↔️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "lvl",
      "label": "level list",
      "sub": "",
      "icon": "📋",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "result",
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
          "from": "q",
          "to": "lvl",
          "label": "[3]",
          "note": "Left to right.",
          "vars": {
            "dir": "→",
            "res": "[[3]]"
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static List<List<Integer>> zigzag(TreeNode root) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (root == null) return res;\n        Queue<TreeNode> q = new ArrayDeque<>(List.of(root));\n        boolean leftToRight = true;\n        while (!q.isEmpty()) {\n            LinkedList<Integer> level = new LinkedList<>();\n            for (int i = q.size(); i > 0; i--) {\n                TreeNode n = q.poll();\n                if (leftToRight) level.addLast(n.val); else level.addFirst(n.val);\n                if (n.left != null) q.add(n.left);\n                if (n.right != null) q.add(n.right);\n            }\n            res.add(level);\n            leftToRight = !leftToRight;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(zigzag(build(3, 9, 20, null, null, 15, 7)));\n        System.out.println(zigzag(build(1, 2, 3, 4, 5, 6, 7)));\n    }\n}"
        },
        {
          "from": "dir",
          "to": "lvl",
          "label": "9 then 20 at front",
          "note": "Right to left: addFirst gives [20, 9].",
          "kind": "warn",
          "vars": {
            "dir": "←",
            "res": "[[3],[20,9]]"
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static List<List<Integer>> zigzag(TreeNode root) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (root == null) return res;\n        Queue<TreeNode> q = new ArrayDeque<>(List.of(root));\n        boolean leftToRight = true;\n        while (!q.isEmpty()) {\n            LinkedList<Integer> level = new LinkedList<>();\n            for (int i = q.size(); i > 0; i--) {\n                TreeNode n = q.poll();\n                if (leftToRight) level.addLast(n.val); else level.addFirst(n.val);\n                if (n.left != null) q.add(n.left);\n                if (n.right != null) q.add(n.right);\n            }\n            res.add(level);\n            leftToRight = !leftToRight;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(zigzag(build(3, 9, 20, null, null, 15, 7)));\n        System.out.println(zigzag(build(1, 2, 3, 4, 5, 6, 7)));\n    }\n}"
        },
        {
          "from": "dir",
          "to": "lvl",
          "label": "[15, 7]",
          "note": "Left to right again.",
          "kind": "ok",
          "vars": {
            "dir": "→",
            "res": "[[3],[20,9],[15,7]]"
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static List<List<Integer>> zigzag(TreeNode root) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (root == null) return res;\n        Queue<TreeNode> q = new ArrayDeque<>(List.of(root));\n        boolean leftToRight = true;\n        while (!q.isEmpty()) {\n            LinkedList<Integer> level = new LinkedList<>();\n            for (int i = q.size(); i > 0; i--) {\n                TreeNode n = q.poll();\n                if (leftToRight) level.addLast(n.val); else level.addFirst(n.val);\n                if (n.left != null) q.add(n.left);\n                if (n.right != null) q.add(n.right);\n            }\n            res.add(level);\n            leftToRight = !leftToRight;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(zigzag(build(3, 9, 20, null, null, 15, 7)));\n        System.out.println(zigzag(build(1, 2, 3, 4, 5, 6, 7)));\n    }\n}"
        },
        {
          "from": "lvl",
          "to": "ans",
          "label": "done",
          "note": "Visit order never changed.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static List<List<Integer>> zigzag(TreeNode root) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (root == null) return res;\n        Queue<TreeNode> q = new ArrayDeque<>(List.of(root));\n        boolean leftToRight = true;\n        while (!q.isEmpty()) {\n            LinkedList<Integer> level = new LinkedList<>();\n            for (int i = q.size(); i > 0; i--) {\n                TreeNode n = q.poll();\n                if (leftToRight) level.addLast(n.val); else level.addFirst(n.val);\n                if (n.left != null) q.add(n.left);\n                if (n.right != null) q.add(n.right);\n            }\n            res.add(level);\n            leftToRight = !leftToRight;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(zigzag(build(3, 9, 20, null, null, 15, 7)));\n        System.out.println(zigzag(build(1, 2, 3, 4, 5, 6, 7)));\n    }\n}"
        }
      ]
    }
  ]
};
