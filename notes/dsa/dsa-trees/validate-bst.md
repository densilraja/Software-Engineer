# Validate Binary Search Tree

> **Level:** Intermediate · Check that every node is within the range allowed by all its ancestors.

## In one line

Check that every node is within the range allowed by all its ancestors.

## Real-life analogy

A sorted shelf with dividers. Each book must sit between the dividers on its left and right, not just next to its immediate neighbours.

## Why it exists

- **Without it:** the brute force way is to for every node, check max(left subtree) < node < min(right subtree). That takes O(n²) time and O(h) extra space.
- **With it:** valid(node, low, high): low < val < high; left gets (low, val), right gets (val, high). Use long or null bounds. That takes O(n) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **node** → **low < val < high?** (`5 in (-∞, ∞)`): [5,1,4,null,null,3,6]. _(node = 5, low = -inf, high = inf)_
2. **allowed (low, high)** → **low < val < high?** (`1 in (-∞, 5)`): Left child fine. _(node = 1, high = 5)_
3. **allowed (low, high)** → **low < val < high?** (`4 in (5, ∞)?`): 4 <= 5: it's in 5's right subtree but smaller. _(node = 4, low = 5, high = inf)_
4. **low < val < high?** → **valid?** (`false`): A local check would have missed this.

## Small example

**Problem** (Medium · LeetCode 98 · Blind 75): Return `true` if every node's left subtree holds only smaller values and right subtree only larger values.

**Examples:**

- `[2,1,3]               →  true`
- `[5,1,4,null,null,3,6] →  false (3 is in 5's right subtree)`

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

    static boolean valid(TreeNode n, long low, long high) {
        if (n == null) return true;
        if (n.val <= low || n.val >= high) return false;
        return valid(n.left, low, n.val) && valid(n.right, n.val, high);
    }

    public static void main(String[] args) {
        System.out.println(valid(build(2, 1, 3), Long.MIN_VALUE, Long.MAX_VALUE));
        System.out.println(valid(build(5, 1, 4, null, null, 3, 6), Long.MIN_VALUE, Long.MAX_VALUE));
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
| Brute force | for every node, check max(left subtree) < node < min(right subtree). | O(n²) | O(h) |
| Optimal | valid(node, low, high): low < val < high; left gets (low, val), right gets (val, high). Use long or null bounds. | O(n) | O(h) |

### Key trick

Each ancestor tightens the allowed range.

### Follow-ups interviewers ask

- Recover a BST with two swapped nodes (LeetCode 99)? In-order and find the two drops.
- Kth smallest uses in-order too.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Checking only node.left.val < node.val < node.right.val.
- Using Integer.MIN/MAX as bounds when the tree contains them (use long).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(h) extra space. In-order traversal must be strictly increasing; that works too.
</details>

<details><summary>Why does [5,1,4,null,null,3,6] fail?</summary>
3 < 4 is fine locally, but 3 is in the right subtree of 5, so it must be > 5.
</details>

## Quick revision

- **Problem:** Check that every node is within the range allowed by all its ancestors.
- **Brute force:** for every node, check max(left subtree) < node < min(right subtree). O(n²).
- **Optimal:** valid(node, low, high): low < val < high; left gets (low, val), right gets (val, high). Use long or null bounds. O(n) time, O(h) space.
- **Key trick:** Each ancestor tightens the allowed range.
