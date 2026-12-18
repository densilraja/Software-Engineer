FLOWS["dsa-trees/serialize-deserialize-tree"] = {
  "title": "Serialize and Deserialize Binary Tree",
  "nodes": [
    {
      "id": "tree",
      "label": "tree",
      "sub": "",
      "icon": "🌳",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "ser",
      "label": "serialize (preorder)",
      "sub": "",
      "icon": "📦",
      "x": 850,
      "y": 130,
      "w": 220
    },
    {
      "id": "str",
      "label": "string",
      "sub": "",
      "icon": "📝",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "des",
      "label": "deserialize",
      "sub": "same order",
      "icon": "📤",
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
          "from": "tree",
          "to": "ser",
          "label": "1, 2, #, #",
          "note": "Node 2 has no children.",
          "vars": {
            "out": "1,2,#,#"
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static String serialize(TreeNode n) {\n        StringBuilder sb = new StringBuilder();\n        write(n, sb);\n        return sb.substring(0, sb.length() - 1);\n    }\n    static void write(TreeNode n, StringBuilder sb) {\n        if (n == null) { sb.append(\"#,\"); return; }\n        sb.append(n.val).append(',');\n        write(n.left, sb); write(n.right, sb);\n    }\n\n    static TreeNode deserialize(String data) {\n        return read(new ArrayDeque<>(Arrays.asList(data.split(\",\"))));\n    }\n    static TreeNode read(Deque<String> q) {\n        String t = q.poll();\n        if (t.equals(\"#\")) return null;\n        TreeNode n = new TreeNode(Integer.parseInt(t));\n        n.left = read(q); n.right = read(q);\n        return n;\n    }\n\n    public static void main(String[] args) {\n        String s = serialize(build(1, 2, 3, null, null, 4, 5));\n        System.out.println(s);\n        System.out.println(show(deserialize(s)));\n    }\n}"
        },
        {
          "from": "ser",
          "to": "str",
          "label": "3, 4, #, #, 5, #, #",
          "note": "Right subtree.",
          "kind": "ok",
          "vars": {
            "out": "1,2,#,#,3,4,#,#,5,#,#"
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static String serialize(TreeNode n) {\n        StringBuilder sb = new StringBuilder();\n        write(n, sb);\n        return sb.substring(0, sb.length() - 1);\n    }\n    static void write(TreeNode n, StringBuilder sb) {\n        if (n == null) { sb.append(\"#,\"); return; }\n        sb.append(n.val).append(',');\n        write(n.left, sb); write(n.right, sb);\n    }\n\n    static TreeNode deserialize(String data) {\n        return read(new ArrayDeque<>(Arrays.asList(data.split(\",\"))));\n    }\n    static TreeNode read(Deque<String> q) {\n        String t = q.poll();\n        if (t.equals(\"#\")) return null;\n        TreeNode n = new TreeNode(Integer.parseInt(t));\n        n.left = read(q); n.right = read(q);\n        return n;\n    }\n\n    public static void main(String[] args) {\n        String s = serialize(build(1, 2, 3, null, null, 4, 5));\n        System.out.println(s);\n        System.out.println(show(deserialize(s)));\n    }\n}"
        },
        {
          "from": "str",
          "to": "des",
          "label": "read 1, then 2",
          "note": "'#', '#' close node 2.",
          "vars": {
            "token": 3
          },
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static String serialize(TreeNode n) {\n        StringBuilder sb = new StringBuilder();\n        write(n, sb);\n        return sb.substring(0, sb.length() - 1);\n    }\n    static void write(TreeNode n, StringBuilder sb) {\n        if (n == null) { sb.append(\"#,\"); return; }\n        sb.append(n.val).append(',');\n        write(n.left, sb); write(n.right, sb);\n    }\n\n    static TreeNode deserialize(String data) {\n        return read(new ArrayDeque<>(Arrays.asList(data.split(\",\"))));\n    }\n    static TreeNode read(Deque<String> q) {\n        String t = q.poll();\n        if (t.equals(\"#\")) return null;\n        TreeNode n = new TreeNode(Integer.parseInt(t));\n        n.left = read(q); n.right = read(q);\n        return n;\n    }\n\n    public static void main(String[] args) {\n        String s = serialize(build(1, 2, 3, null, null, 4, 5));\n        System.out.println(s);\n        System.out.println(show(deserialize(s)));\n    }\n}"
        },
        {
          "from": "des",
          "to": "tree",
          "label": "rebuild 3 → 4, 5",
          "note": "Same recursion, same order.",
          "kind": "ok",
          "code": "public class Main {\n    static class TreeNode {\n        int val; TreeNode left, right;\n        TreeNode(int v) { val = v; }\n    }\n\n    // Build from level order, null = missing child (LeetCode format)\n    static TreeNode build(Integer... v) {\n        if (v.length == 0 || v[0] == null) return null;\n        TreeNode root = new TreeNode(v[0]);\n        Queue<TreeNode> q = new LinkedList<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            TreeNode n = q.poll();\n            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }\n            i++;\n            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }\n            i++;\n        }\n        return root;\n    }\n\n    static String show(TreeNode root) {             // level order, trailing nulls removed\n        List<String> out = new ArrayList<>();\n        Queue<TreeNode> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            TreeNode n = q.poll();\n            if (n == null) { out.add(\"null\"); continue; }\n            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);\n        }\n        while (!out.isEmpty() && out.get(out.size() - 1).equals(\"null\")) out.remove(out.size() - 1);\n        return out.toString();\n    }\n\n    static String serialize(TreeNode n) {\n        StringBuilder sb = new StringBuilder();\n        write(n, sb);\n        return sb.substring(0, sb.length() - 1);\n    }\n    static void write(TreeNode n, StringBuilder sb) {\n        if (n == null) { sb.append(\"#,\"); return; }\n        sb.append(n.val).append(',');\n        write(n.left, sb); write(n.right, sb);\n    }\n\n    static TreeNode deserialize(String data) {\n        return read(new ArrayDeque<>(Arrays.asList(data.split(\",\"))));\n    }\n    static TreeNode read(Deque<String> q) {\n        String t = q.poll();\n        if (t.equals(\"#\")) return null;\n        TreeNode n = new TreeNode(Integer.parseInt(t));\n        n.left = read(q); n.right = read(q);\n        return n;\n    }\n\n    public static void main(String[] args) {\n        String s = serialize(build(1, 2, 3, null, null, 4, 5));\n        System.out.println(s);\n        System.out.println(show(deserialize(s)));\n    }\n}"
        }
      ]
    }
  ]
};
