FLOWS["dsa-trees/validate-bst"] = {
  "title": "Validate Binary Search Tree",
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
      "id": "rng",
      "label": "allowed (low, high)",
      "sub": "",
      "icon": "📏",
      "x": 850,
      "y": 130,
      "w": 211
    },
    {
      "id": "chk",
      "label": "low < val < high?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ans",
      "label": "valid?",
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
          "to": "chk",
          "label": "5 in (-∞, ∞)",
          "note": "[5,1,4,null,null,3,6].",
          "kind": "ok",
          "vars": {
            "node": 5,
            "low": "-inf",
            "high": "inf"
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean valid(TreeNode n, long low, long high) {\n        if (n == null) return true;\n        if (n.val <= low || n.val >= high) return false;\n        return valid(n.left, low, n.val) && valid(n.right, n.val, high);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(valid(build(2, 1, 3), Long.MIN_VALUE, Long.MAX_VALUE));\n        System.out.println(valid(build(5, 1, 4, null, null, 3, 6), Long.MIN_VALUE, Long.MAX_VALUE));\n    }\n}"
        },
        {
          "from": "rng",
          "to": "chk",
          "label": "1 in (-∞, 5)",
          "note": "Left child fine.",
          "kind": "ok",
          "vars": {
            "node": 1,
            "high": 5
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean valid(TreeNode n, long low, long high) {\n        if (n == null) return true;\n        if (n.val <= low || n.val >= high) return false;\n        return valid(n.left, low, n.val) && valid(n.right, n.val, high);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(valid(build(2, 1, 3), Long.MIN_VALUE, Long.MAX_VALUE));\n        System.out.println(valid(build(5, 1, 4, null, null, 3, 6), Long.MIN_VALUE, Long.MAX_VALUE));\n    }\n}"
        },
        {
          "from": "rng",
          "to": "chk",
          "label": "4 in (5, ∞)?",
          "note": "4 <= 5: it's in 5's right subtree but smaller.",
          "kind": "err",
          "vars": {
            "node": 4,
            "low": 5,
            "high": "inf"
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean valid(TreeNode n, long low, long high) {\n        if (n == null) return true;\n        if (n.val <= low || n.val >= high) return false;\n        return valid(n.left, low, n.val) && valid(n.right, n.val, high);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(valid(build(2, 1, 3), Long.MIN_VALUE, Long.MAX_VALUE));\n        System.out.println(valid(build(5, 1, 4, null, null, 3, 6), Long.MIN_VALUE, Long.MAX_VALUE));\n    }\n}"
        },
        {
          "from": "chk",
          "to": "ans",
          "label": "false",
          "note": "A local check would have missed this.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static boolean valid(TreeNode n, long low, long high) {\n        if (n == null) return true;\n        if (n.val <= low || n.val >= high) return false;\n        return valid(n.left, low, n.val) && valid(n.right, n.val, high);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(valid(build(2, 1, 3), Long.MIN_VALUE, Long.MAX_VALUE));\n        System.out.println(valid(build(5, 1, 4, null, null, 3, 6), Long.MIN_VALUE, Long.MAX_VALUE));\n    }\n}"
        }
      ]
    }
  ]
};
