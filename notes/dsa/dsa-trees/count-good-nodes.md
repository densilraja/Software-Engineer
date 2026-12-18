# Count Good Nodes in Binary Tree

> **Level:** Intermediate · Count nodes that are at least as large as every node on the path from the root to them.

## In one line

Count nodes that are at least as large as every node on the path from the root to them.

## Real-life analogy

Climbing a mountain trail and counting each spot where you're at least as high as anywhere you've been so far on this trail.

## Why it exists

- **Without it:** the brute force way is to for every node, walk the path from the root and check. That takes O(n · h) time and O(h) extra space.
- **With it:** DFS(node, maxSoFar): good if node.val >= maxSoFar; pass max(maxSoFar, node.val) down. That takes O(n) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **node** → **good?** (`3 (root)`): [3,1,4,3,null,1,5]: root is always good. _(node = 3, max = 3, count = 1)_
2. **max on path** → **good?** (`1 < 3`): Not good. _(node = 1)_
3. **max on path** → **good?** (`3 under 1: 3 >= 3`): Good; equal counts. _(node = 3, count = 2)_
4. **max on path** → **good?** (`4 >= 3, then 1 < 4, 5 >= 4`): 4 and 5 are good. _(node = 5, max = 5, count = 4)_
5. **good?** → **count** (`4`): 3, 3, 4, 5.

## Small example

**Problem** (Medium · LeetCode 1448): A node X is good if no node on the root-to-X path has a value greater than X. Return the count.

**Examples:**

- `[3,1,4,3,null,1,5]  →  4 (3, 3, 4, 5)`
- `[3,3,null,4,2]      →  3`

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

    static int good(TreeNode n, int max) {
        if (n == null) return 0;
        int self = n.val >= max ? 1 : 0;
        int m = Math.max(max, n.val);
        return self + good(n.left, m) + good(n.right, m);
    }

    public static void main(String[] args) {
        System.out.println(good(build(3, 1, 4, 3, null, 1, 5), Integer.MIN_VALUE));
        System.out.println(good(build(3, 3, null, 4, 2), Integer.MIN_VALUE));
    }
}
```

**Expected output:**

```text
4
3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for every node, walk the path from the root and check. | O(n · h) | O(h) |
| Optimal | DFS(node, maxSoFar): good if node.val >= maxSoFar; pass max(maxSoFar, node.val) down. | O(n) | O(h) |

### Key trick

Pass state down the recursion instead of looking back up.

### Follow-ups interviewers ask

- Path Sum (LeetCode 112)? Pass the remaining sum down.
- Max difference between node and ancestor (LeetCode 1026)? Pass min and max down.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Using > instead of >= (equal values count as good).
- Sharing a global max across branches.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(h) extra space.
</details>

<details><summary>Top-down or bottom-up?</summary>
Top-down: information flows from the root to the children through a parameter.
</details>

## Quick revision

- **Problem:** Count nodes that are at least as large as every node on the path from the root to them.
- **Brute force:** for every node, walk the path from the root and check. O(n · h).
- **Optimal:** DFS(node, maxSoFar): good if node.val >= maxSoFar; pass max(maxSoFar, node.val) down. O(n) time, O(h) space.
- **Key trick:** Pass state down the recursion instead of looking back up.
