# Serialize and Deserialize Binary Tree

> **Level:** Advanced · Turn a tree into a string and back again.

## In one line

Turn a tree into a string and back again.

## Real-life analogy

Packing a folding chair: you note each step as you fold it (including 'nothing here'), so anyone can unfold it by following the notes in order.

## Why it exists

- **Without it:** the brute force way is to store both preorder and inorder (fails with duplicate values). That takes O(n) time and O(n) extra space.
- **With it:** Preorder DFS writing '#' for null. Deserialize with a queue of tokens and the same recursion. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **tree** → **serialize (preorder)** (`1, 2, #, #`): Node 2 has no children. _(out = 1,2,#,#)_
2. **serialize (preorder)** → **string** (`3, 4, #, #, 5, #, #`): Right subtree. _(out = 1,2,#,#,3,4,#,#,5,#,#)_
3. **string** → **deserialize** (`read 1, then 2`): '#', '#' close node 2. _(token = 3)_
4. **deserialize** → **tree** (`rebuild 3 → 4, 5`): Same recursion, same order.

## Small example

**Problem** (Hard · LeetCode 297 · Blind 75): Design `serialize(root)` → String and `deserialize(data)` → root so that deserialize(serialize(t)) rebuilds t.

**Examples:**

- `[1,2,3,null,null,4,5]  →  "1,2,#,#,3,4,#,#,5,#,#"  →  [1,2,3,null,null,4,5]`

```java
public class Main {
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    // Build from level order, null = missing child (LeetCode format)
    static TreeNode build(Integer... v) {
        if (v.length == 0 || v[0] == null) return null;
        TreeNode root = new TreeNode(v[0]);
        Queue<TreeNode> q = new LinkedList<>(List.of(root));
        for (int i = 1; i < v.length; ) {
            TreeNode n = q.poll();
            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }
            i++;
            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }
            i++;
        }
        return root;
    }

    static String show(TreeNode root) {             // level order, trailing nulls removed
        List<String> out = new ArrayList<>();
        Queue<TreeNode> q = new LinkedList<>();
        q.add(root);
        while (!q.isEmpty()) {
            TreeNode n = q.poll();
            if (n == null) { out.add("null"); continue; }
            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);
        }
        while (!out.isEmpty() && out.get(out.size() - 1).equals("null")) out.remove(out.size() - 1);
        return out.toString();
    }

    static String serialize(TreeNode n) {
        StringBuilder sb = new StringBuilder();
        write(n, sb);
        return sb.substring(0, sb.length() - 1);
    }
    static void write(TreeNode n, StringBuilder sb) {
        if (n == null) { sb.append("#,"); return; }
        sb.append(n.val).append(',');
        write(n.left, sb); write(n.right, sb);
    }

    static TreeNode deserialize(String data) {
        return read(new ArrayDeque<>(Arrays.asList(data.split(","))));
    }
    static TreeNode read(Deque<String> q) {
        String t = q.poll();
        if (t.equals("#")) return null;
        TreeNode n = new TreeNode(Integer.parseInt(t));
        n.left = read(q); n.right = read(q);
        return n;
    }

    public static void main(String[] args) {
        String s = serialize(build(1, 2, 3, null, null, 4, 5));
        System.out.println(s);
        System.out.println(show(deserialize(s)));
    }
}
```

**Expected output:**

```text
1,2,#,#,3,4,#,#,5,#,#
[1, 2, 3, null, null, 4, 5]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | store both preorder and inorder (fails with duplicate values). | O(n) | O(n) |
| Optimal | Preorder DFS writing '#' for null. Deserialize with a queue of tokens and the same recursion. | O(n) | O(n) |

### Key trick

Null markers make preorder alone enough to rebuild the shape.

### Follow-ups interviewers ask

- BST only (LeetCode 449)? Skip null markers and use value bounds.
- N-ary trees? Write the child count after each value.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Splitting on a separator that appears inside values.
- Using String concatenation in recursion (use StringBuilder).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space. BFS with nulls (LeetCode's own format) also works.
</details>

<details><summary>Why does preorder with nulls work alone?</summary>
Every subtree's end is marked by its nulls, so the reader always knows when to go back up.
</details>

## Quick revision

- **Problem:** Turn a tree into a string and back again.
- **Brute force:** store both preorder and inorder (fails with duplicate values). O(n).
- **Optimal:** Preorder DFS writing '#' for null. Deserialize with a queue of tokens and the same recursion. O(n) time, O(n) space.
- **Key trick:** Null markers make preorder alone enough to rebuild the shape.
