FLOWS["dsa-trees/invert-binary-tree"] = {
  "title": "Invert Binary Tree",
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
      "id": "sw",
      "label": "swap children",
      "sub": "",
      "icon": "🔀",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "rec",
      "label": "recurse both sides",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 202
    },
    {
      "id": "ans",
      "label": "mirrored tree",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 157
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "n",
          "to": "sw",
          "label": "4: swap 2 ↔ 7",
          "note": "Root's children swap.",
          "kind": "ok",
          "vars": {
            "node": 4
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static TreeNode invert(TreeNode n) {\n        if (n == null) return null;\n        TreeNode tmp = n.left;\n        n.left = invert(n.right);\n        n.right = invert(tmp);\n        return n;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(invert(build(4, 2, 7, 1, 3, 6, 9))));\n        System.out.println(show(invert(build(2, 1, 3))));\n    }\n}"
        },
        {
          "from": "sw",
          "to": "rec",
          "label": "7: swap 6 ↔ 9",
          "note": "Now left child is 7.",
          "kind": "ok",
          "vars": {
            "node": 7
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static TreeNode invert(TreeNode n) {\n        if (n == null) return null;\n        TreeNode tmp = n.left;\n        n.left = invert(n.right);\n        n.right = invert(tmp);\n        return n;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(invert(build(4, 2, 7, 1, 3, 6, 9))));\n        System.out.println(show(invert(build(2, 1, 3))));\n    }\n}"
        },
        {
          "from": "sw",
          "to": "rec",
          "label": "2: swap 1 ↔ 3",
          "note": "Right child 2.",
          "kind": "ok",
          "vars": {
            "node": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static TreeNode invert(TreeNode n) {\n        if (n == null) return null;\n        TreeNode tmp = n.left;\n        n.left = invert(n.right);\n        n.right = invert(tmp);\n        return n;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(invert(build(4, 2, 7, 1, 3, 6, 9))));\n        System.out.println(show(invert(build(2, 1, 3))));\n    }\n}"
        },
        {
          "from": "rec",
          "to": "ans",
          "label": "[4,7,2,9,6,3,1]",
          "note": "Every node visited once.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static TreeNode invert(TreeNode n) {\n        if (n == null) return null;\n        TreeNode tmp = n.left;\n        n.left = invert(n.right);\n        n.right = invert(tmp);\n        return n;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(invert(build(4, 2, 7, 1, 3, 6, 9))));\n        System.out.println(show(invert(build(2, 1, 3))));\n    }\n}"
        }
      ]
    }
  ]
};
