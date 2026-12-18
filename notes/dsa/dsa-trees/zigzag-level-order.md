# Binary Tree Zigzag Level Order Traversal

> **Level:** Intermediate · Level order, but alternate left-to-right and right-to-left.

## In one line

Level order, but alternate left-to-right and right-to-left.

## Real-life analogy

Mowing a lawn in stripes: one stripe left to right, the next right to left.

## Why it exists

- **Without it:** the brute force way is to normal BFS, then reverse odd levels. That takes O(n) time and O(n) extra space.
- **With it:** BFS; for each level insert at the end (even) or at the front (odd) of a LinkedList. That takes O(n) time and O(width) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **BFS queue** → **level list** (`[3]`): Left to right. _(dir = →, res = [[3]])_
2. **direction** → **level list** (`9 then 20 at front`): Right to left: addFirst gives [20, 9]. _(dir = ←, res = [[3],[20,9]])_
3. **direction** → **level list** (`[15, 7]`): Left to right again. _(dir = →, res = [[3],[20,9],[15,7]])_
4. **level list** → **result** (`done`): Visit order never changed.

## Small example

**Problem** (Medium · LeetCode 103): Return the zigzag level order traversal of the node values.

**Examples:**

- `[3,9,20,null,null,15,7]  →  [[3],[20,9],[15,7]]`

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

    static List<List<Integer>> zigzag(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>(List.of(root));
        boolean leftToRight = true;
        while (!q.isEmpty()) {
            LinkedList<Integer> level = new LinkedList<>();
            for (int i = q.size(); i > 0; i--) {
                TreeNode n = q.poll();
                if (leftToRight) level.addLast(n.val); else level.addFirst(n.val);
                if (n.left != null) q.add(n.left);
                if (n.right != null) q.add(n.right);
            }
            res.add(level);
            leftToRight = !leftToRight;
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(zigzag(build(3, 9, 20, null, null, 15, 7)));
        System.out.println(zigzag(build(1, 2, 3, 4, 5, 6, 7)));
    }
}
```

**Expected output:**

```text
[[3], [20, 9], [15, 7]]
[[1], [3, 2], [4, 5, 6, 7]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | normal BFS, then reverse odd levels. | O(n) | O(n) |
| Optimal | BFS; for each level insert at the end (even) or at the front (odd) of a LinkedList. | O(n) | O(width) |

### Key trick

Change where you insert, not the order you visit.

### Follow-ups interviewers ask

- Spiral matrix uses the same alternating idea.
- Vertical order traversal (LeetCode 987)? BFS with column numbers.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Reversing the order children are pushed (breaks later levels).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(width) extra space.
</details>

<details><summary>Why addFirst on a LinkedList?</summary>
It's O(1), so each odd level is built reversed with no extra pass.
</details>

## Quick revision

- **Problem:** Level order, but alternate left-to-right and right-to-left.
- **Brute force:** normal BFS, then reverse odd levels. O(n).
- **Optimal:** BFS; for each level insert at the end (even) or at the front (odd) of a LinkedList. O(n) time, O(width) space.
- **Key trick:** Change where you insert, not the order you visit.
