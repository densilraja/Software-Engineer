FLOWS["dsa-trees/binary-tree-max-path-sum"] = {
  "title": "Binary Tree Maximum Path Sum",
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
      "id": "g",
      "label": "gains from children",
      "sub": "max(0, ...)",
      "icon": "📈",
      "x": 850,
      "y": 130,
      "w": 211
    },
    {
      "id": "best",
      "label": "best bend here",
      "sub": "",
      "icon": "🏆",
      "x": 150,
      "y": 390,
      "w": 166
    },
    {
      "id": "ret",
      "label": "return one side",
      "sub": "",
      "icon": "↩️",
      "x": 850,
      "y": 390,
      "w": 175
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "n",
          "to": "g",
          "label": "9: gain 9",
          "note": "[-10,9,20,null,null,15,7]. Leaf 9.",
          "vars": {
            "node": 9,
            "best": 9
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int gain(TreeNode n) {\n        if (n == null) return 0;\n        int l = Math.max(0, gain(n.left)), r = Math.max(0, gain(n.right));\n        best = Math.max(best, n.val + l + r);      // path bending at n\n        return n.val + Math.max(l, r);             // one side only to the parent\n    }\n\n    static int maxPathSum(TreeNode root) { best = Integer.MIN_VALUE; gain(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(maxPathSum(build(1, 2, 3)));\n        System.out.println(maxPathSum(build(-10, 9, 20, null, null, 15, 7)));\n        System.out.println(maxPathSum(build(-3)));\n    }\n}"
        },
        {
          "from": "n",
          "to": "g",
          "label": "15, 7",
          "note": "Leaves give 15 and 7.",
          "vars": {
            "node": 20,
            "best": 15
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int gain(TreeNode n) {\n        if (n == null) return 0;\n        int l = Math.max(0, gain(n.left)), r = Math.max(0, gain(n.right));\n        best = Math.max(best, n.val + l + r);      // path bending at n\n        return n.val + Math.max(l, r);             // one side only to the parent\n    }\n\n    static int maxPathSum(TreeNode root) { best = Integer.MIN_VALUE; gain(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(maxPathSum(build(1, 2, 3)));\n        System.out.println(maxPathSum(build(-10, 9, 20, null, null, 15, 7)));\n        System.out.println(maxPathSum(build(-3)));\n    }\n}"
        },
        {
          "from": "g",
          "to": "best",
          "label": "20 + 15 + 7 = 42",
          "note": "Bending at 20.",
          "kind": "ok",
          "vars": {
            "best": 42
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int gain(TreeNode n) {\n        if (n == null) return 0;\n        int l = Math.max(0, gain(n.left)), r = Math.max(0, gain(n.right));\n        best = Math.max(best, n.val + l + r);      // path bending at n\n        return n.val + Math.max(l, r);             // one side only to the parent\n    }\n\n    static int maxPathSum(TreeNode root) { best = Integer.MIN_VALUE; gain(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(maxPathSum(build(1, 2, 3)));\n        System.out.println(maxPathSum(build(-10, 9, 20, null, null, 15, 7)));\n        System.out.println(maxPathSum(build(-3)));\n    }\n}"
        },
        {
          "from": "best",
          "to": "ret",
          "label": "20 returns 35",
          "note": "20 + max(15, 7) to its parent.",
          "vars": {
            "node": 20
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int gain(TreeNode n) {\n        if (n == null) return 0;\n        int l = Math.max(0, gain(n.left)), r = Math.max(0, gain(n.right));\n        best = Math.max(best, n.val + l + r);      // path bending at n\n        return n.val + Math.max(l, r);             // one side only to the parent\n    }\n\n    static int maxPathSum(TreeNode root) { best = Integer.MIN_VALUE; gain(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(maxPathSum(build(1, 2, 3)));\n        System.out.println(maxPathSum(build(-10, 9, 20, null, null, 15, 7)));\n        System.out.println(maxPathSum(build(-3)));\n    }\n}"
        },
        {
          "from": "g",
          "to": "best",
          "label": "-10 + 9 + 35 = 34",
          "note": "Less than 42.",
          "kind": "warn",
          "vars": {
            "node": -10
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int gain(TreeNode n) {\n        if (n == null) return 0;\n        int l = Math.max(0, gain(n.left)), r = Math.max(0, gain(n.right));\n        best = Math.max(best, n.val + l + r);      // path bending at n\n        return n.val + Math.max(l, r);             // one side only to the parent\n    }\n\n    static int maxPathSum(TreeNode root) { best = Integer.MIN_VALUE; gain(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(maxPathSum(build(1, 2, 3)));\n        System.out.println(maxPathSum(build(-10, 9, 20, null, null, 15, 7)));\n        System.out.println(maxPathSum(build(-3)));\n    }\n}"
        },
        {
          "from": "best",
          "to": "ret",
          "label": "42",
          "note": "15 → 20 → 7.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int best;\n\n    static int gain(TreeNode n) {\n        if (n == null) return 0;\n        int l = Math.max(0, gain(n.left)), r = Math.max(0, gain(n.right));\n        best = Math.max(best, n.val + l + r);      // path bending at n\n        return n.val + Math.max(l, r);             // one side only to the parent\n    }\n\n    static int maxPathSum(TreeNode root) { best = Integer.MIN_VALUE; gain(root); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(maxPathSum(build(1, 2, 3)));\n        System.out.println(maxPathSum(build(-10, 9, 20, null, null, 15, 7)));\n        System.out.println(maxPathSum(build(-3)));\n    }\n}"
        }
      ]
    }
  ]
};
