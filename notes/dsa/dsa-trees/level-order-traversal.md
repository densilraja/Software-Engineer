# Binary Tree Level Order Traversal

> **Level:** Intermediate · Return the node values level by level.

## In one line

Return the node values level by level.

## Real-life analogy

Calling students row by row in an exam hall: finish the front row before starting the next.

## Why it exists

- **Without it:** the brute force way is to DFS with a depth parameter adding to list[depth]. That takes O(n) time and O(h) extra space.
- **With it:** Queue; while not empty, take size = queue.size(), pop that many nodes and push their children. That takes O(n) time and O(width) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **queue** → **current level** (`[3]`): Level 0 has one node. _(queue = [3], res = [[3]])_
2. **current level** → **push children** (`push 9, 20`): Children of 3. _(queue = [9,20])_
3. **queue** → **current level** (`[9, 20]`): size = 2. 9 has no children; 20 has 15, 7. _(queue = [15,7], res = [[3],[9,20]])_
4. **queue** → **current level** (`[15, 7]`): Last level. _(queue = [], res = [[3],[9,20],[15,7]])_
5. **current level** → **levels** (`3 levels`): Each node enqueued once.

## Small example

**Problem** (Medium · LeetCode 102 · Blind 75): Given `root`, return a list of levels, each a list of values left to right.

**Examples:**

- `[3,9,20,null,null,15,7]  →  [[3],[9,20],[15,7]]`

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

    static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.add(root);
        while (!q.isEmpty()) {
            int size = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                TreeNode n = q.poll();
                level.add(n.val);
                if (n.left != null) q.add(n.left);
                if (n.right != null) q.add(n.right);
            }
            res.add(level);
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(levelOrder(build(3, 9, 20, null, null, 15, 7)));
    }
}
```

**Expected output:**

```text
[[3], [9, 20], [15, 7]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DFS with a depth parameter adding to list[depth]. | O(n) | O(h) |
| Optimal | Queue; while not empty, take size = queue.size(), pop that many nodes and push their children. | O(n) | O(width) |

### Key trick

Freezing the queue size gives you level boundaries.

### Follow-ups interviewers ask

- Bottom-up order? Reverse at the end.
- Average of levels, largest value per row: same loop.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Using queue.size() inside the for loop condition (it changes as you push).
- Adding null children to the queue.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(width) extra space.
</details>

<details><summary>Why LinkedList or ArrayDeque?</summary>
Both implement Queue; ArrayDeque is faster but does not allow null.
</details>

## Quick revision

- **Problem:** Return the node values level by level.
- **Brute force:** DFS with a depth parameter adding to list[depth]. O(n).
- **Optimal:** Queue; while not empty, take size = queue.size(), pop that many nodes and push their children. O(n) time, O(width) space.
- **Key trick:** Freezing the queue size gives you level boundaries.
