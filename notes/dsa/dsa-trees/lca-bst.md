# Lowest Common Ancestor of a BST

> **Level:** Intermediate · Find the deepest node that has both p and q as descendants in a BST.

## In one line

Find the deepest node that has both p and q as descendants in a BST.

## Real-life analogy

Two addresses in the same city. Walk down from 'country' to 'state' to 'city' as long as both addresses agree; where they split, that's the common area.

## Why it exists

- **Without it:** the brute force way is to find the root-to-node paths for both and compare. That takes O(h) time and O(h) extra space.
- **With it:** From root: if both < node go left; if both > node go right; otherwise node is the LCA. That takes O(h) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **current node** → **both smaller / bigger?** (`6: 3 and 5 < 6`): Both in the left subtree. _(node = 6)_
2. **both smaller / bigger?** → **go left or right** (`go to 2`): Both > 2: go right. _(node = 2)_
3. **go left or right** → **both smaller / bigger?** (`4: 3 < 4 < 5`): They split here. _(node = 4)_
4. **both smaller / bigger?** → **LCA** (`4`): LCA of 3 and 5 is 4.

## Small example

**Problem** (Medium · LeetCode 235 · Blind 75): Given a BST and nodes `p`, `q`, return their lowest common ancestor (a node can be its own ancestor).

**Examples:**

- `[6,2,8,0,4,7,9,null,null,3,5], p 2, q 8  →  6`
- `same tree, p 2, q 4                       →  2`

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

    static TreeNode lca(TreeNode root, int p, int q) {
        TreeNode n = root;
        while (n != null) {
            if (p < n.val && q < n.val) n = n.left;
            else if (p > n.val && q > n.val) n = n.right;
            else return n;
        }
        return null;
    }

    public static void main(String[] args) {
        TreeNode root = build(6, 2, 8, 0, 4, 7, 9, null, null, 3, 5);
        System.out.println(lca(root, 2, 8).val + " " + lca(root, 2, 4).val + " " + lca(root, 3, 5).val);
    }
}
```

**Expected output:**

```text
6 2 4
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | find the root-to-node paths for both and compare. | O(h) | O(h) |
| Optimal | From root: if both < node go left; if both > node go right; otherwise node is the LCA. | O(h) | O(1) |

### Key trick

The BST order tells you where both nodes are without searching both sides.

### Follow-ups interviewers ask

- LCA of a normal binary tree (LeetCode 236)? Recurse; the node where p and q come from different sides is the LCA.
- LCA with parent pointers? Like intersection of two linked lists.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Searching both subtrees as in a general tree (works but ignores the BST property).
- Not handling p or q being the ancestor itself.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(h) time and O(1) extra space.
</details>

<details><summary>Why is the split point the LCA?</summary>
Above it both are on the same side; at it they go different ways, so nothing deeper contains both.
</details>

## Quick revision

- **Problem:** Find the deepest node that has both p and q as descendants in a BST.
- **Brute force:** find the root-to-node paths for both and compare. O(h).
- **Optimal:** From root: if both < node go left; if both > node go right; otherwise node is the LCA. O(h) time, O(1) space.
- **Key trick:** The BST order tells you where both nodes are without searching both sides.
