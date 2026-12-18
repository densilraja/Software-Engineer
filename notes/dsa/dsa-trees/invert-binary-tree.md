# Invert Binary Tree

> **Level:** Beginner · Mirror a binary tree.

## In one line

Mirror a binary tree.

## Real-life analogy

Holding a family tree up to a mirror: every left child becomes a right child and vice versa.

## Why it exists

- **Without it:** the brute force way is to build a new mirrored tree. That takes O(n) time and O(n) extra space.
- **With it:** Recursively swap children: tmp = left; left = invert(right); right = invert(tmp). That takes O(n) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **node** → **swap children** (`4: swap 2 ↔ 7`): Root's children swap. _(node = 4)_
2. **swap children** → **recurse both sides** (`7: swap 6 ↔ 9`): Now left child is 7. _(node = 7)_
3. **swap children** → **recurse both sides** (`2: swap 1 ↔ 3`): Right child 2. _(node = 2)_
4. **recurse both sides** → **mirrored tree** (`[4,7,2,9,6,3,1]`): Every node visited once.

## Small example

**Problem** (Easy · LeetCode 226 · Blind 75): Given `root`, swap every node's left and right children and return the root.

**Examples:**

- `[4,2,7,1,3,6,9]  →  [4,7,2,9,6,3,1]`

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

    static TreeNode invert(TreeNode n) {
        if (n == null) return null;
        TreeNode tmp = n.left;
        n.left = invert(n.right);
        n.right = invert(tmp);
        return n;
    }

    public static void main(String[] args) {
        System.out.println(show(invert(build(4, 2, 7, 1, 3, 6, 9))));
        System.out.println(show(invert(build(2, 1, 3))));
    }
}
```

**Expected output:**

```text
[4, 7, 2, 9, 6, 3, 1]
[2, 3, 1]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | build a new mirrored tree. | O(n) | O(n) |
| Optimal | Recursively swap children: tmp = left; left = invert(right); right = invert(tmp). | O(n) | O(h) |

### Key trick

It's a pre-order (or post-order) swap at every node.

### Follow-ups interviewers ask

- Symmetric Tree (LeetCode 101)? Compare left with mirrored right.
- Iterative? Queue or stack of nodes, swap as you pop.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Overwriting left before saving it.
- Forgetting to return root.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(h) extra space. BFS with a queue works too.
</details>

<details><summary>Time and space?</summary>
O(n) time, O(h) recursion stack.
</details>

## Quick revision

- **Problem:** Mirror a binary tree.
- **Brute force:** build a new mirrored tree. O(n).
- **Optimal:** Recursively swap children: tmp = left; left = invert(right); right = invert(tmp). O(n) time, O(h) space.
- **Key trick:** It's a pre-order (or post-order) swap at every node.
