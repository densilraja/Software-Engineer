# Maximum Depth of Binary Tree

> **Level:** Beginner · Count the nodes on the longest root-to-leaf path.

## In one line

Count the nodes on the longest root-to-leaf path.

## Real-life analogy

Measuring the deepest folder in a file system: each folder's depth is one more than its deepest subfolder.

## Why it exists

- **Without it:** the brute force way is to find every root-to-leaf path and take the longest. That takes O(n) time and O(n) extra space.
- **With it:** DFS: depth(null) = 0, depth(n) = 1 + max(depth(left), depth(right)). That takes O(n) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **node** → **left depth** (`9 → 1`): [3,9,20,null,null,15,7]: 9 is a leaf. _(left = 1)_
2. **node** → **right depth** (`20 → 2`): 20 has leaves 15 and 7. _(right = 2)_
3. **left depth** → **1 + max** (`1 + max(1, 2)`): Root combines. _(depth = 3)_

## Small example

**Problem** (Easy · LeetCode 104 · Blind 75): Given `root`, return its maximum depth.

**Examples:**

- `[3,9,20,null,null,15,7]  →  3`
- `[1,null,2]               →  2`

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

    static int maxDepth(TreeNode n) {
        return n == null ? 0 : 1 + Math.max(maxDepth(n.left), maxDepth(n.right));
    }

    public static void main(String[] args) {
        System.out.println(maxDepth(build(3, 9, 20, null, null, 15, 7)));
        System.out.println(maxDepth(build(1, null, 2)));
    }
}
```

**Expected output:**

```text
3
2
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | find every root-to-leaf path and take the longest. | O(n) | O(n) |
| Optimal | DFS: depth(null) = 0, depth(n) = 1 + max(depth(left), depth(right)). | O(n) | O(h) |

### Key trick

Trust the recursion: assume children return correct depths.

### Follow-ups interviewers ask

- Minimum depth (LeetCode 111)? BFS stops at the first leaf.
- Depth of an N-ary tree? max over all children.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Returning 1 for null.
- Using min instead of max.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(h) extra space. BFS counting levels also works.
</details>

<details><summary>When is BFS better?</summary>
For minimum depth, because BFS can stop at the first leaf it finds.
</details>

## Quick revision

- **Problem:** Count the nodes on the longest root-to-leaf path.
- **Brute force:** find every root-to-leaf path and take the longest. O(n).
- **Optimal:** DFS: depth(null) = 0, depth(n) = 1 + max(depth(left), depth(right)). O(n) time, O(h) space.
- **Key trick:** Trust the recursion: assume children return correct depths.
