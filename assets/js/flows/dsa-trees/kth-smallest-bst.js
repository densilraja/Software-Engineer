FLOWS["dsa-trees/kth-smallest-bst"] = {
  "title": "Kth Smallest Element in a BST",
  "nodes": [
    {
      "id": "down",
      "label": "go left, push",
      "sub": "",
      "icon": "⬇️",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "st",
      "label": "stack",
      "sub": "",
      "icon": "📚",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "visit",
      "label": "pop and count",
      "sub": "",
      "icon": "✅",
      "x": 150,
      "y": 390,
      "w": 157
    },
    {
      "id": "ans",
      "label": "k-th value",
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
          "from": "down",
          "to": "st",
          "label": "push 5, 3, 2, 1",
          "note": "[5,3,6,2,4,null,null,1], k = 3.",
          "vars": {
            "stack": "[5,3,2,1]",
            "k": 3
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int kthSmallest(TreeNode root, int k) {\n        Deque<TreeNode> st = new ArrayDeque<>();\n        TreeNode n = root;\n        while (n != null || !st.isEmpty()) {\n            while (n != null) { st.push(n); n = n.left; }\n            n = st.pop();\n            if (--k == 0) return n.val;\n            n = n.right;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(kthSmallest(build(3, 1, 4, null, 2), 1));\n        System.out.println(kthSmallest(build(5, 3, 6, 2, 4, null, null, 1), 3));\n    }\n}"
        },
        {
          "from": "st",
          "to": "visit",
          "label": "pop 1",
          "note": "1st smallest.",
          "kind": "ok",
          "vars": {
            "visited": 1,
            "k": 2
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int kthSmallest(TreeNode root, int k) {\n        Deque<TreeNode> st = new ArrayDeque<>();\n        TreeNode n = root;\n        while (n != null || !st.isEmpty()) {\n            while (n != null) { st.push(n); n = n.left; }\n            n = st.pop();\n            if (--k == 0) return n.val;\n            n = n.right;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(kthSmallest(build(3, 1, 4, null, 2), 1));\n        System.out.println(kthSmallest(build(5, 3, 6, 2, 4, null, null, 1), 3));\n    }\n}"
        },
        {
          "from": "st",
          "to": "visit",
          "label": "pop 2",
          "note": "2nd smallest.",
          "kind": "ok",
          "vars": {
            "visited": 2,
            "k": 1
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int kthSmallest(TreeNode root, int k) {\n        Deque<TreeNode> st = new ArrayDeque<>();\n        TreeNode n = root;\n        while (n != null || !st.isEmpty()) {\n            while (n != null) { st.push(n); n = n.left; }\n            n = st.pop();\n            if (--k == 0) return n.val;\n            n = n.right;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(kthSmallest(build(3, 1, 4, null, 2), 1));\n        System.out.println(kthSmallest(build(5, 3, 6, 2, 4, null, null, 1), 3));\n    }\n}"
        },
        {
          "from": "st",
          "to": "visit",
          "label": "pop 3",
          "note": "k hits 0.",
          "kind": "ok",
          "vars": {
            "visited": 3,
            "k": 0
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int kthSmallest(TreeNode root, int k) {\n        Deque<TreeNode> st = new ArrayDeque<>();\n        TreeNode n = root;\n        while (n != null || !st.isEmpty()) {\n            while (n != null) { st.push(n); n = n.left; }\n            n = st.pop();\n            if (--k == 0) return n.val;\n            n = n.right;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(kthSmallest(build(3, 1, 4, null, 2), 1));\n        System.out.println(kthSmallest(build(5, 3, 6, 2, 4, null, null, 1), 3));\n    }\n}"
        },
        {
          "from": "visit",
          "to": "ans",
          "label": "3",
          "note": "Stopped early; 4, 5, 6 never visited.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static int kthSmallest(TreeNode root, int k) {\n        Deque<TreeNode> st = new ArrayDeque<>();\n        TreeNode n = root;\n        while (n != null || !st.isEmpty()) {\n            while (n != null) { st.push(n); n = n.left; }\n            n = st.pop();\n            if (--k == 0) return n.val;\n            n = n.right;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(kthSmallest(build(3, 1, 4, null, 2), 1));\n        System.out.println(kthSmallest(build(5, 3, 6, 2, 4, null, null, 1), 3));\n    }\n}"
        }
      ]
    }
  ]
};
