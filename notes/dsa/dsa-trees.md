# DSA: Trees

> **Level:** Intermediate · A binary tree node has a value and up to two children. Most problems are either DFS (ask each child for an answer, then combine) or BFS (visit nodes level by level with a queue).

## In one line

A binary tree node has a value and up to two children. Most problems are either DFS (ask each child for an answer, then combine) or BFS (visit nodes level by level with a queue).

## Real-life analogy

A company org chart. To count everyone, each manager asks their direct reports for their team size, adds them up and adds one for themselves (DFS). To list people by seniority level, you go floor by floor (BFS).

## Why it exists

- **Without it:** you'd copy the tree into an array and lose the parent/child structure, or revisit nodes many times.
- **With it:** each node is visited once: O(n) time, and the recursion stack is O(height), which is O(log n) for a balanced tree and O(n) for a skewed one.

## How it works

Each numbered step below matches one move in the animation above.

1. **root 4** → **left subtree 2** (`height(2)?`): Recurse left first. _(node = 4)_
2. **left subtree 2** → **left subtree 2** (`leaves 1, 3 → 1`): A leaf has height 1; null has 0. _(node = 2, left = 2)_
3. **root 4** → **right subtree 6** (`height(6)?`): Then recurse right. _(node = 4)_
4. **right subtree 6** → **root 4** (`leaves 5, 7 → 2`): Right subtree height 2. _(right = 2)_
5. **root 4** → **height** (`1 + max(2, 2) = 3`): Post-order: combine after both children answer. _(height = 3)_

## Small example

The three DFS orders (pre, in, post) and BFS. In-order on a BST gives sorted values.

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

    static void pre(TreeNode n, List<Integer> out)  { if (n == null) return; out.add(n.val); pre(n.left, out); pre(n.right, out); }
    static void in(TreeNode n, List<Integer> out)   { if (n == null) return; in(n.left, out); out.add(n.val); in(n.right, out); }
    static void post(TreeNode n, List<Integer> out) { if (n == null) return; post(n.left, out); post(n.right, out); out.add(n.val); }

    public static void main(String[] args) {
        TreeNode root = build(4, 2, 6, 1, 3, 5, 7);       // a BST
        List<Integer> a = new ArrayList<>(), b = new ArrayList<>(), c = new ArrayList<>();
        pre(root, a); in(root, b); post(root, c);
        System.out.println("pre  " + a);
        System.out.println("in   " + b + "  (sorted, because it is a BST)");
        System.out.println("post " + c);
        System.out.println("bfs  " + show(root));
    }
}
```

**Expected output:**

```text
pre  [4, 2, 1, 3, 6, 5, 7]
in   [1, 2, 3, 4, 5, 6, 7]  (sorted, because it is a BST)
post [1, 3, 2, 5, 7, 6, 4]
bfs  [4, 2, 6, 1, 3, 5, 7]
```

## Hands-on: more code and commands

### How to recognise this pattern

- The input is a TreeNode root.
- Depth, height, diameter, path sums: DFS that returns a value from each subtree.
- Level by level, right side view, zigzag: BFS with a queue.
- BST: values left < node < right, so you can go only one way (like binary search).
- Build or serialise a tree from traversals.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Invert Binary Tree](#lesson=dsa-trees/invert-binary-tree) | Easy | Recursively swap children: tmp = left; left = invert(right); right = invert(tmp). |
| 2 | [Maximum Depth of Binary Tree](#lesson=dsa-trees/max-depth-binary-tree) | Easy | DFS: depth(null) = 0, depth(n) = 1 + max(depth(left), depth(right)). |
| 3 | [Diameter of Binary Tree](#lesson=dsa-trees/diameter-binary-tree) | Easy | One DFS returns height; at each node update best = max(best, leftH + rightH). |
| 4 | [Balanced Binary Tree](#lesson=dsa-trees/balanced-binary-tree) | Easy | One DFS returns height, or -1 if unbalanced; propagate -1 up. |
| 5 | [Same Tree](#lesson=dsa-trees/same-tree) | Easy | If both null → true; if one null or values differ → false; else recurse on both pairs of children. |
| 6 | [Subtree of Another Tree](#lesson=dsa-trees/subtree-of-another-tree) | Easy | The brute force is the expected answer in interviews. For O(m + n), serialise both with null markers and run KMP or compare hashes. |
| 7 | [Lowest Common Ancestor of a BST](#lesson=dsa-trees/lca-bst) | Medium | From root: if both < node go left; if both > node go right; otherwise node is the LCA. |
| 8 | [Binary Tree Level Order Traversal](#lesson=dsa-trees/level-order-traversal) | Medium | Queue; while not empty, take size = queue.size(), pop that many nodes and push their children. |
| 9 | [Binary Tree Right Side View](#lesson=dsa-trees/right-side-view) | Medium | BFS and record the last node of each level (or DFS right-first, adding the first node seen at each new depth). |
| 10 | [Count Good Nodes in Binary Tree](#lesson=dsa-trees/count-good-nodes) | Medium | DFS(node, maxSoFar): good if node.val >= maxSoFar; pass max(maxSoFar, node.val) down. |
| 11 | [Validate Binary Search Tree](#lesson=dsa-trees/validate-bst) | Medium | valid(node, low, high): low < val < high; left gets (low, val), right gets (val, high). Use long or null bounds. |
| 12 | [Kth Smallest Element in a BST](#lesson=dsa-trees/kth-smallest-bst) | Medium | Iterative in-order with a stack; decrement k on each visit, return when it hits 0. |
| 13 | [Construct Binary Tree from Preorder and Inorder](#lesson=dsa-trees/build-tree-preorder-inorder) | Medium | HashMap value → inorder index. Recurse with a moving preorder pointer and inorder bounds [lo, hi]. |
| 14 | [Binary Tree Maximum Path Sum](#lesson=dsa-trees/binary-tree-max-path-sum) | Hard | gain(n) = n.val + max(0, gain(left), gain(right)) returned up; best = max(best, n.val + max(0, gainL) + max(0, gainR)). |
| 15 | [Serialize and Deserialize Binary Tree](#lesson=dsa-trees/serialize-deserialize-tree) | Hard | Preorder DFS writing '#' for null. Deserialize with a queue of tokens and the same recursion. |
| 16 | [Binary Tree Zigzag Level Order Traversal](#lesson=dsa-trees/zigzag-level-order) | Medium | BFS; for each level insert at the end (even) or at the front (odd) of a LinkedList. |

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Forgetting the null base case.
- Mixing up 'return value to parent' with 'update a global answer' (diameter, max path sum need both).
- Validating a BST by checking only direct children.
- Deep recursion on a skewed tree causing StackOverflowError (use an explicit stack if needed).

## Interview corner

<details><summary>DFS or BFS?</summary>
DFS when the answer combines child results (height, paths). BFS when the question is about levels or the shortest number of edges.
</details>

<details><summary>What is the space cost of recursion?</summary>
O(h) for the call stack, where h is the height of the tree.
</details>

## Quick revision

- **Pre-order:** node, left, right (copy or serialise a tree).
- **In-order:** left, node, right (sorted for a BST).
- **Post-order:** left, right, node (heights, deleting a tree).
- **BFS:** queue, process level size at a time.
