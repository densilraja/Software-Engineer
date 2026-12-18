# Diameter of Binary Tree

> **Level:** Beginner · Find the longest path (in edges) between any two nodes.

## In one line

Find the longest path (in edges) between any two nodes.

## Real-life analogy

The longest walk between two branch tips of a real tree. The walk bends at some branch point, going down the deepest twig on each side.

## Why it exists

- **Without it:** the brute force way is to for every node compute heights of both subtrees separately. That takes O(n²) time and O(h) extra space.
- **With it:** One DFS returns height; at each node update best = max(best, leftH + rightH). That takes O(n) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **node** → **heights l, r** (`4, 5: leaves`): [1,2,3,4,5]: leaves return height 1. _(node = 4, best = 0)_
2. **heights l, r** → **best = max(l + r)** (`node 2: 1 + 1`): Path 4 → 2 → 5 has 2 edges. _(node = 2, best = 2)_
3. **best = max(l + r)** → **return 1 + max** (`2 returns 2`): Height of subtree 2. _(node = 2)_
4. **heights l, r** → **best = max(l + r)** (`node 1: 2 + 1 = 3`): Path 4 → 2 → 1 → 3. _(node = 1, best = 3)_
5. **best = max(l + r)** → **return 1 + max** (`answer 3`): Edges on the longest path.

## Small example

**Problem** (Easy · LeetCode 543): Given `root`, return the number of edges on the longest path between any two nodes (it may not pass through the root).

**Examples:**

- `[1,2,3,4,5]  →  3 (4 → 2 → 1 → 3 or 5 → 2 → 1 → 3)`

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

    static int best;

    static int height(TreeNode n) {
        if (n == null) return 0;
        int l = height(n.left), r = height(n.right);
        best = Math.max(best, l + r);              // path bending at n
        return 1 + Math.max(l, r);
    }

    static int diameter(TreeNode root) { best = 0; height(root); return best; }

    public static void main(String[] args) {
        System.out.println(diameter(build(1, 2, 3, 4, 5)));
        System.out.println(diameter(build(1, 2)));
    }
}
```

**Expected output:**

```text
3
1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for every node compute heights of both subtrees separately. | O(n²) | O(h) |
| Optimal | One DFS returns height; at each node update best = max(best, leftH + rightH). | O(n) | O(h) |

### Key trick

Return one thing (height) but record another (diameter through this node).

### Follow-ups interviewers ask

- Longest univalue path (LeetCode 687)? Same shape with a value check.
- Binary Tree Maximum Path Sum uses the same return-one, record-another idea.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Assuming the path passes through the root.
- Counting nodes instead of edges.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(h) extra space.
</details>

<details><summary>Why a field or array for best?</summary>
The best can be at any node, not just the root, so the recursion updates a shared answer.
</details>

## Quick revision

- **Problem:** Find the longest path (in edges) between any two nodes.
- **Brute force:** for every node compute heights of both subtrees separately. O(n²).
- **Optimal:** One DFS returns height; at each node update best = max(best, leftH + rightH). O(n) time, O(h) space.
- **Key trick:** Return one thing (height) but record another (diameter through this node).
