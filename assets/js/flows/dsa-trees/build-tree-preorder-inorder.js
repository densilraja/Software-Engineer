FLOWS["dsa-trees/build-tree-preorder-inorder"] = {
  "title": "Construct Binary Tree from Preorder and Inorder",
  "nodes": [
    {
      "id": "pre",
      "label": "next preorder value",
      "sub": "root",
      "icon": "1️⃣",
      "x": 150,
      "y": 130,
      "w": 211
    },
    {
      "id": "in",
      "label": "inorder index",
      "sub": "splits left/right",
      "icon": "✂️",
      "x": 850,
      "y": 130,
      "w": 162.4
    },
    {
      "id": "rec",
      "label": "build left, then right",
      "sub": "",
      "icon": "🔁",
      "x": 150,
      "y": 390,
      "w": 230
    },
    {
      "id": "ans",
      "label": "tree",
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
          "from": "pre",
          "to": "in",
          "label": "root 3 at in[1]",
          "note": "Left part [9], right part [15,20,7].",
          "vars": {
            "root": 3,
            "lo": 0,
            "hi": 4
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int pre;\n    static Map<Integer, Integer> pos;\n\n    static TreeNode buildTree(int[] preorder, int[] inorder) {\n        pre = 0; pos = new HashMap<>();\n        for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i);\n        return make(preorder, 0, inorder.length - 1);\n    }\n\n    static TreeNode make(int[] preorder, int lo, int hi) {\n        if (lo > hi) return null;\n        TreeNode root = new TreeNode(preorder[pre++]);\n        int mid = pos.get(root.val);\n        root.left = make(preorder, lo, mid - 1);\n        root.right = make(preorder, mid + 1, hi);\n        return root;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(buildTree(new int[]{3, 9, 20, 15, 7}, new int[]{9, 3, 15, 20, 7})));\n    }\n}"
        },
        {
          "from": "in",
          "to": "rec",
          "label": "left: 9",
          "note": "Single node, no children.",
          "kind": "ok",
          "vars": {
            "root": 9,
            "lo": 0,
            "hi": 0
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int pre;\n    static Map<Integer, Integer> pos;\n\n    static TreeNode buildTree(int[] preorder, int[] inorder) {\n        pre = 0; pos = new HashMap<>();\n        for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i);\n        return make(preorder, 0, inorder.length - 1);\n    }\n\n    static TreeNode make(int[] preorder, int lo, int hi) {\n        if (lo > hi) return null;\n        TreeNode root = new TreeNode(preorder[pre++]);\n        int mid = pos.get(root.val);\n        root.left = make(preorder, lo, mid - 1);\n        root.right = make(preorder, mid + 1, hi);\n        return root;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(buildTree(new int[]{3, 9, 20, 15, 7}, new int[]{9, 3, 15, 20, 7})));\n    }\n}"
        },
        {
          "from": "pre",
          "to": "in",
          "label": "root 20 at in[3]",
          "note": "Left [15], right [7].",
          "vars": {
            "root": 20,
            "lo": 2,
            "hi": 4
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int pre;\n    static Map<Integer, Integer> pos;\n\n    static TreeNode buildTree(int[] preorder, int[] inorder) {\n        pre = 0; pos = new HashMap<>();\n        for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i);\n        return make(preorder, 0, inorder.length - 1);\n    }\n\n    static TreeNode make(int[] preorder, int lo, int hi) {\n        if (lo > hi) return null;\n        TreeNode root = new TreeNode(preorder[pre++]);\n        int mid = pos.get(root.val);\n        root.left = make(preorder, lo, mid - 1);\n        root.right = make(preorder, mid + 1, hi);\n        return root;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(buildTree(new int[]{3, 9, 20, 15, 7}, new int[]{9, 3, 15, 20, 7})));\n    }\n}"
        },
        {
          "from": "in",
          "to": "rec",
          "label": "15 and 7",
          "note": "Leaves.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int pre;\n    static Map<Integer, Integer> pos;\n\n    static TreeNode buildTree(int[] preorder, int[] inorder) {\n        pre = 0; pos = new HashMap<>();\n        for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i);\n        return make(preorder, 0, inorder.length - 1);\n    }\n\n    static TreeNode make(int[] preorder, int lo, int hi) {\n        if (lo > hi) return null;\n        TreeNode root = new TreeNode(preorder[pre++]);\n        int mid = pos.get(root.val);\n        root.left = make(preorder, lo, mid - 1);\n        root.right = make(preorder, mid + 1, hi);\n        return root;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(buildTree(new int[]{3, 9, 20, 15, 7}, new int[]{9, 3, 15, 20, 7})));\n    }\n}"
        },
        {
          "from": "rec",
          "to": "ans",
          "label": "[3,9,20,null,null,15,7]",
          "note": "O(n) with the index map.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int pre;\n    static Map<Integer, Integer> pos;\n\n    static TreeNode buildTree(int[] preorder, int[] inorder) {\n        pre = 0; pos = new HashMap<>();\n        for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i);\n        return make(preorder, 0, inorder.length - 1);\n    }\n\n    static TreeNode make(int[] preorder, int lo, int hi) {\n        if (lo > hi) return null;\n        TreeNode root = new TreeNode(preorder[pre++]);\n        int mid = pos.get(root.val);\n        root.left = make(preorder, lo, mid - 1);\n        root.right = make(preorder, mid + 1, hi);\n        return root;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(show(buildTree(new int[]{3, 9, 20, 15, 7}, new int[]{9, 3, 15, 20, 7})));\n    }\n}"
        }
      ]
    }
  ]
};
