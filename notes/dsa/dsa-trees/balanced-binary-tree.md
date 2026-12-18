# Balanced Binary Tree

> **Level:** Beginner · Check that no node's subtrees differ in height by more than one.

## In one line

Check that no node's subtrees differ in height by more than one.

## Real-life analogy

A mobile hanging from a ceiling. Every bar must have its two sides at nearly the same depth, or it tips over.

## Why it exists

- **Without it:** the brute force way is to for every node call height() on both children. That takes O(n²) time and O(h) extra space.
- **With it:** One DFS returns height, or -1 if unbalanced; propagate -1 up. That takes O(n) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **node** → **child heights** (`node 3 (left): 4,4 → 2`): [1,2,2,3,3,null,null,4,4]. Deepest node 3 has height 2. _(node = 3, height = 2)_
2. **child heights** → **|l - r| <= 1?** (`node 2: l 2, r 1`): Difference 1: still fine, height 3. _(node = 2, height = 3)_
3. **child heights** → **|l - r| <= 1?** (`root: l 3, r 1`): Difference 2: unbalanced, return -1. _(node = 1, height = -1)_
4. **|l - r| <= 1?** → **balanced?** (`false`): The -1 reaches the top.

## Small example

**Problem** (Easy · LeetCode 110): Return `true` if for every node, |height(left) - height(right)| <= 1.

**Examples:**

- `[3,9,20,null,null,15,7]        →  true`
- `[1,2,2,3,3,null,null,4,4]      →  false`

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

    static int check(TreeNode n) {
        if (n == null) return 0;
        int l = check(n.left);  if (l == -1) return -1;
        int r = check(n.right); if (r == -1) return -1;
        return Math.abs(l - r) > 1 ? -1 : 1 + Math.max(l, r);
    }

    public static void main(String[] args) {
        System.out.println(check(build(3, 9, 20, null, null, 15, 7)) != -1);
        System.out.println(check(build(1, 2, 2, 3, 3, null, null, 4, 4)) != -1);
    }
}
```

**Expected output:**

```text
true
false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for every node call height() on both children. | O(n²) | O(h) |
| Optimal | One DFS returns height, or -1 if unbalanced; propagate -1 up. | O(n) | O(h) |

### Key trick

Use -1 as a 'failed' signal so you stop early.

### Follow-ups interviewers ask

- Balance a BST (LeetCode 1382)? In-order to a list, rebuild from the middle.
- AVL and red-black trees keep balance on every insert.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Only checking the root.
- Calling height repeatedly (O(n²)).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(h) extra space.
</details>

<details><summary>Why do balanced trees matter?</summary>
They keep height O(log n), so search, insert and delete stay O(log n).
</details>

## Quick revision

- **Problem:** Check that no node's subtrees differ in height by more than one.
- **Brute force:** for every node call height() on both children. O(n²).
- **Optimal:** One DFS returns height, or -1 if unbalanced; propagate -1 up. O(n) time, O(h) space.
- **Key trick:** Use -1 as a 'failed' signal so you stop early.
